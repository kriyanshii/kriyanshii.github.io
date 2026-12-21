---
title: I got a 200 OK, cut the power, and lost the write
date: 2026-12-21
tag: Tech
description: "How Fuss exposed missing parent directory syncs in VaultS3, Dagu, IceFireDB, and OpenBao, and where to call fsync in Go."
---

VaultS3 already had a function called `syncDir`. That’s my favourite detail about this bug.

I’ve been building [Fuss](https://github.com/kriyanshii/fuss), a tool for testing what servers remember after a crash. VaultS3 gave me a particularly good test case. Its docs said that once a PUT returned HTTP 200, the object would survive a power loss. So I uploaded some objects, simulated a power cut, and tried to read them back.

I got a `404 NoSuchKey` for an object the server had just accepted.

Here are two numbers from the run where I cut power to both the object store and its metadata database.

```text
dropped_bytes=0
dropped_dir_ops=47
```

How do you lose an object without losing a single byte?

## The missing fsync

If you’d asked me to review the code, I’d have started with `writeFileAtomic`. It writes a temporary file, syncs it, renames it into place, and calls `syncDir` on the directory containing the new file.

I’d have been happy with that last line. It’s easy to forget.

The trouble starts a little earlier, when `PutObject` calls `os.MkdirAll`. Say the bucket already exists and I’m the first person to upload a file under `dir1/dir2/`.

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

On Linux, [syncing a file](https://man7.org/linux/man-pages/man2/fsync.2.html) doesn’t guarantee that its name has made it to disk. That name lives in the parent directory. The same rule applies to the name of a directory.

VaultS3 synced the bottom two nodes of that tree. If the bucket forgets about `dir1`, good luck opening `report.csv`.

## Where did those 47 operations go?

VaultS3 keeps the objects and their metadata in separate places. That gave me a way to narrow this down. I could cut power to one and leave the other alone.

I did that with [crashfs](https://github.com/kriyanshii/fuss/blob/main/internal/crashfs/README.md), a user-space FUSE filesystem in Fuss. I point the unmodified server at a directory on that filesystem. When I trigger a `power_cut`, Fuss stops the server, rolls back unsynced changes, and starts it again. Just killing the process would leave the kernel free to finish writing everything out.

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

Here’s what happened when I ran the [three scenarios](https://github.com/kriyanshii/fuss/tree/main/examples/vaults3) with the same seed.

| Where I simulated power loss | Directory operations rolled back | What I found after restart |
| --- | ---: | --- |
| Metadata only | 2 | The index was empty. The object files were still there. |
| Object data only | 45 | The index listed 11 objects. Fetching one returned `404 NoSuchKey`. |
| Both | 47 | The keys were gone from the index and the data tree. |

Two plus 45 accounted for all 47. The metadata side had its own version of the bug. VaultS3 created a directory and opened a new `vaults3.db` inside it without syncing the directory containing that new name.

After the fix, I replayed each saved failure 10 times and ran five fresh power cuts per scenario. **All 30 replays and all 15 fresh cuts passed.** Each fresh cut dropped zero directory operations.

## Where else I found this

![GitHub activity showing closed issues for Dagu, VaultS3, t4, and IceFireDB and an open issue for OpenBao](/images/fuss-github-issues.png)

*Figure: By December 21, Dagu, VaultS3, and IceFireDB had fixed the bugs I reported. The OpenBao report was still open.*

The same mistake showed up in four Go servers. What disappeared depended on what each one had just created.

| Report | What I saw after restart | Fix |
| --- | --- | --- |
| [IceFireDB #1082](https://github.com/IceFireDB/IceFireDB/issues/1082) | New Raft storage entries vanished. Reads contradicted acknowledged writes. | [PR #1083](https://github.com/IceFireDB/IceFireDB/pull/1083) merged December 14 |
| [Dagu #5168](https://github.com/dagucloud/dagu/issues/5168) | Of 55 workflow runs Dagu had accepted, 27 were missing. | [PR #5172](https://github.com/dagucloud/dagu/pull/5172) merged December 18 |
| [VaultS3 #66](https://github.com/Kodiqa-Solutions/VaultS3/issues/66) | An object I’d uploaded successfully returned a 404. | [v5.0.18](https://github.com/Kodiqa-Solutions/VaultS3/releases/tag/v5.0.18) released December 20 |
| [OpenBao #4690](https://github.com/openbao/openbao/issues/4690) | A cluster I’d initialized with `bao operator init` came back reporting `initialized: false`. | [PR #4696](https://github.com/openbao/openbao/pull/4696) open |

Dagu is why I wouldn’t turn `dropped_dir_ops=0` into a pass condition. The fix synced the directories for runs, attempts, and queues, along with the entry for the first `status.jsonl` file. My [post-fix tests](https://github.com/kriyanshii/fuss/blob/main/docs/benchmarks.md) still dropped hundreds of directory operations per cut. This time, though, I could look up every run ID Dagu had given me.

## The fix

Here’s the Go helper I’d use on Linux. It only needs the `os` package.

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

For that first upload, I’d work down the tree from the already durable bucket.

1. Create `dir1`. Sync `bucket`.
2. Create `dir2`. Sync `dir1`.
3. Write a temporary file inside `dir2`. Call `f.Sync()`, then `f.Close()`.
4. Rename it to `report.csv`. Sync `dir2`.

Check every error before returning success. That last one is awkward. If the rename succeeds and the directory sync fails, I can open the file and read it right now. I still can’t promise you’ll be able to read it after a reboot.

## The test I’d add

Take a test that writes a file and reads it back. Give it a fresh bucket and a couple of directories that don’t exist yet. Cut power right after the first successful write.

That’s the case I’d want in my test suite. I could overwrite `report.csv` a thousand times in a directory I set up yesterday and never exercise the two lines at the top of that tree.

If you want to try it, here’s the [VaultS3 power-cut scenario](https://github.com/kriyanshii/fuss/blob/main/examples/vaults3/vaults3-powercut.yaml). If you’ve only got a minute, try this in your Go repo.

```sh
git grep -nE 'os\.(MkdirAll|Rename)\(' -- '*.go'
```

Pick one `MkdirAll` on the write path. How many directories could that one call create, and which of their parents get synced before you return 200?
