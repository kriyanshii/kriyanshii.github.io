---
title: Your Go server called fsync, returned 200 OK, and still lost the write
date: 2026-12-21
tag: Tech
description: "How Fuss exposed missing parent directory syncs in VaultS3, Dagu, IceFireDB, and OpenBao, and where to call fsync in Go."
---

I got a `200 OK` back from VaultS3, simulated a power cut, then asked for the same object. I got a `404`. The number that made me stop was `dropped_bytes=0`. The server had done the things I’d look for in a Go code review, including calling `f.Sync()` and syncing the directory after a rename. It had also called `os.MkdirAll` a few lines earlier. That’s where the trail led. I found the same gap in four Go servers using [Fuss](https://github.com/kriyanshii/fuss). As of December 21, three have upstream fixes.

## What did the server actually sync?

Think of a notebook with a table of contents. You can finish writing a page and still forget to put it in the index. On Linux, a directory is an index that maps names to files and other directories. Syncing a file flushes its contents and metadata, but the [Linux fsync manual](https://man7.org/linux/man-pages/man2/fsync.2.html) gives the entry in its parent directory a separate guarantee. To make that entry durable, sync the parent.

Now suppose a customer uploads the first object under a new prefix. The bucket already exists. Your server calls `os.MkdirAll` to create two folders.

```mermaid
%%{init: {"flowchart": {"rankSpacing": 30, "padding": 12}}}%%
flowchart TD
    bucket["bucket/<br/>Missing sync for the dir1 entry"]:::missing
    first["dir1/<br/>Missing sync for the dir2 entry"]:::missing
    second["dir2/<br/>Synced the report.csv entry"]:::synced
    file["report.csv<br/>Synced the file contents"]:::synced
    bucket -.-> first -.-> second --> file
    classDef missing fill:#fff1f2,stroke:#be123c,color:#881337
    classDef synced fill:#ecfdf5,stroke:#047857,color:#065f46
```

*Figure: If the bucket loses the name `dir1`, the entire path below it becomes unreachable.*

VaultS3 synced only the file and its immediate parent. That also explains why a test that overwrites the same file in an old directory can pass for years.

A hard VM reset or a power failure can expose this gap. If a Kubernetes node dies, you might first notice it when a StatefulSet pod mounts the volume on another node. An orderly reschedule alone doesn’t simulate power loss.

## How I cut the power without rebooting anything

Killing a server with `SIGKILL` leaves the kernel alive. It can happily flush the server’s pending writes after the process is gone.

Fuss is a single Go binary that runs the unmodified server with its data directory on [crashfs](https://github.com/kriyanshii/fuss/blob/main/internal/crashfs/README.md), a user-space FUSE filesystem. On Linux with access to `/dev/fuse` and `fusermount3`, I can run it without root or a VM.

By default, crashfs tracks pending file changes and directory operations separately. On `power_cut`, Fuss stops the server, rolls back changes that haven’t been made durable, then restarts it. The counters `dropped_files` and `dropped_dir_ops` tell me what rolled back. Reading back the acknowledged writes tells me what the customer lost.

```mermaid
sequenceDiagram
    participant C as Client
    participant V as VaultS3
    participant F as Fuss
    C->>V: PUT report.csv
    V-->>C: 200 OK
    F->>V: Stop server
    Note over V,F: crashfs rolls back unsynced<br/>directory entries
    F->>V: Restart server
    C->>V: GET report.csv
    V-->>C: 404 NoSuchKey
```

*Figure: Fuss simulates a power cut between the successful upload and the read.*

I ran [three VaultS3 scenarios](https://github.com/kriyanshii/fuss/tree/main/examples/vaults3) to isolate the failure.

| What I put on crashfs | Directory operations dropped | What survived the cut |
| --- | ---: | --- |
| Metadata only | 2 | The object files survived. The index was empty. |
| Object data only | 45 | The index still listed 11 objects. A GET returned `404 NoSuchKey`. |
| Both | 47 | The pre-cut keys were gone from both places. |

> **0 bytes dropped. 47 directory operations rolled back.** With both metadata and object data on crashfs, the acknowledged objects were gone.

All three runs dropped zero bytes. After the VaultS3 fix, I replayed each scenario’s saved failure 10 times, then ran five fresh power cuts per scenario. Across the three scenarios, **all 30 replays and all 15 fresh cuts passed**. Every fresh cut recorded `dropped_dir_ops=0`.

Dagu shows why I also check what came back. Its fix synced the directories for runs, attempts, and queues, plus the entry for the initial `status.jsonl`. Even though crashfs still rolled back hundreds of directory operations per cut, I could look up every acknowledged run ID after restart.

For servers that don’t speak key-value, `check.kind: invariants` lets me say what must *always* hold and what I need to see *sometimes*. If I require a fault to land during a write and it never does, Fuss reports `UNMET_SOMETIMES`. I can also model different node types with `topology.roles`, opt into `torn_writes`, and inspect a failure bundle through `triage.json` or the human-readable `fuss explain` report.

## Four servers, four ways to lose a name

![GitHub activity showing closed issues for Dagu, VaultS3, t4, and IceFireDB and an open issue for OpenBao](/images/fuss-github-issues.png)

*Figure: Of the four reports in this article, Dagu, VaultS3, and IceFireDB had upstream fixes by December 21. OpenBao’s issue was still open.*

Here’s what each server did after restart. The [test results](https://github.com/kriyanshii/fuss/blob/main/docs/benchmarks.md) include the versions and scenarios.

| Server and report | What went missing | Upstream status on December 21 |
| --- | --- | --- |
| [IceFireDB #1082](https://github.com/IceFireDB/IceFireDB/issues/1082) | New Raft storage entries disappeared. Reads contradicted acknowledged writes. | [PR #1083](https://github.com/IceFireDB/IceFireDB/pull/1083) merged December 14. All 10 replays passed. |
| [Dagu #5168](https://github.com/dagucloud/dagu/issues/5168) | In one run, Dagu accepted 55 workflow runs and lost 27. | [PR #5172](https://github.com/dagucloud/dagu/pull/5172) merged December 18. No acknowledged runs went missing in the warm or cold replays. |
| [VaultS3 #66](https://github.com/Kodiqa-Solutions/VaultS3/issues/66) | New entries for `vaults3.db` and nested object directories disappeared. | Fixed in [v5.0.18](https://github.com/Kodiqa-Solutions/VaultS3/releases/tag/v5.0.18) on December 20. All three scenarios passed 10 replays and five fresh cuts each. |
| [OpenBao #4690](https://github.com/openbao/openbao/issues/4690) | After a successful `bao operator init`, the cluster came back reporting `initialized: false`. | [PR #4696](https://github.com/openbao/openbao/pull/4696) open. My local patch passed the power-cut matrix. |

OpenBao lost five directory operations per node and zero files according to crashfs. Missing parent syncs during Raft bootstrap and snapshot directory creation were enough to make an initialized cluster look brand new.

## The ten-line Go helper and where to call it

Here’s the Linux helper. It uses only the standard library’s `os` package.

```go
func syncDir(path string) error {
    d, err := os.Open(path)
    if err != nil {
        return err
    }
    if err := d.Sync(); err != nil {
        _ = d.Close()
        return err
    }
    return d.Close()
}
```

The part I’d spend time on in review is where it gets called. For the upload above, start from a bucket that’s already durable.

1. Create `dir1`, then call `syncDir(bucket)`. Create `dir2`, then call `syncDir(dir1)`. If you use `os.MkdirAll`, account for every new component it might have created.
2. Create a temporary file **inside `dir2`**. Write the contents, call `f.Sync()`, then `f.Close()`.
3. Call `os.Rename(tmp, dst)`, then `syncDir(dir2)`. Only now return `200 OK`.

Check every error. If the last sync fails, the file may already be visible. You still can’t promise it will survive a crash. If you support Windows, give directory syncing a platform-specific implementation and test the guarantee there.

## One thing to check on Monday

Run `git grep -nE 'os\.(MkdirAll|Rename)\(' -- '*.go'` and pick a storage path that ends in a success response.

Follow the **first write into an empty directory tree**. For every new name, find the line that syncs its parent before the client hears back.

To try it with [Fuss](https://github.com/kriyanshii/fuss), start with the [VaultS3 setup instructions](https://github.com/kriyanshii/fuss/tree/main/examples/vaults3) and [power-cut YAML](https://github.com/kriyanshii/fuss/blob/main/examples/vaults3/vaults3-powercut.yaml). Swap in your server’s startup command, write operation, and recovery check. Then ask for the very first object back.
