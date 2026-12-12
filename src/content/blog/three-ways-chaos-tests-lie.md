---
title: Three Ways Your Chaos Tests Lie to You in CI (And How to Catch Them)
date: 2026-12-12
tag: Tech
description: Building fuss to catch distributed-systems bugs in CI, and the three ways the harness itself faked green and red results on etcd, rqlite, hraftd, and nats-server.
---

I am building [fuss](https://github.com/kriyanshii/fuss), a fault injection and [Porcupine](https://github.com/anishathalye/porcupine) linearizability tool to debug distributed systems in Go. We have also tested it against etcd, rqlite, hraftd, and nats-server.

I built it to run in CI and catch bugs in a distributed system before a new feature or version ships. While testing these four on fuss, we kept hitting three ways the harness itself faked green or red results.

## 1. HTTP 200 with an error body looks like a successful write

We hit this first on [rqlite](https://rqlite.io/). rqlite is a lightweight, fault-tolerant database built on SQLite. The name is Raft + SQLite. Running fuss against `rqlited` v10.7.4 at `level=strong`, it returns **HTTP 200 OK** even when writes fail, with the error in two JSON paths:

* **SQLite error** at `results.0.error` (for example, `no such table: missing`)
* **Raft / node error** at top-level `error` (for example, `leadership lost while committing log`)

Our first config only checked `results.0.error`, which is the failure of the first SQL statement in a batch. When a put lost leadership mid-commit, rqlite returned HTTP 200 with a top-level `error`. The harness missed it and recorded the write as `ok`, even though it did not commit. The next get returned the old value (`v1-29`), and Porcupine flagged 4 of 10 seeds as `NONLINEARIZABLE`. On another seed, a restarting node returned HTTP 200 with an empty `results` array, which got logged as an `ok` read of a missing key.

```mermaid
sequenceDiagram
    participant W as Worker (http_kv)
    participant N0 as rqlite Leader (isolated)
    participant N1 as rqlite New Quorum
    participant P as Porcupine

    W->>N0: POST /db/execute (put k0 = v3-31)
    Note over N0: Loses Raft quorum mid-commit
    N0-->>W: HTTP 200 {"results":[],"error":"leadership lost..."}
    Note over W: Only checked results.0.error -> logged as "ok"!
    W->>N1: GET /db/query?level=strong (get k0)
    N1-->>W: HTTP 200 (v1-29, actual latest value)
    W->>P: Verify history
    P-->>W: NONLINEARIZABLE (false positive)
```

To fix it, we check both paths and map `"leadership lost"` to `info` instead of `ok` or `fail`. In Raft that entry might still commit under the next leader, so the client cannot call it either. Any other error at those paths, like `"not ready"`, is a `fail`.

```yaml
put:
  error_from: [error, results.0.error]
  info_on_error_contains: ["leadership lost"]
get:
  error_from: [error, results.0.error]
```

| `rqlited` v10.7.4 (`level=strong`) Run | Result | Porcupine | Acknowledged Ops |
| :--- | :--- | :--- | :--- |
| 10 seeds (`error_from: results.0.error`) | 6 `PASS`, 4 `NONLINEARIZABLE` | passed 6/10 | 3,613 |
| 10 seeds (`error_from: [error, results.0.error]` + `info`) | 10 `PASS` | passed 10/10 | 3,650 |
| 50-seed soak (same config) | 49 `PASS`, 1 `UNAVAILABLE` (seed 9) | passed 50/50 | 18,531 |

On the 50-seed soak, seed 9 missed post-recovery liveness (`eventually_available`). Linearizability held on all 50 seeds.

## 2. A passing checker can mean the fault missed the traffic

A 30-second schedule can kill a process or cut a network link, Porcupine can pass every seed, and CI goes green because the fault happened between requests. It can also fire on a no-op (`isolate_client` when there is no client proxy, or `partition_halves` on a single node), or only overlap traffic during `heal_all`. `heal_all` always runs while workers are still in flight, so counting it would make every run look covered.

```mermaid
%%{init: {"flowchart": {"wrappingWidth": 220, "htmlLabels": true, "padding": 6, "nodeSpacing": 24, "rankSpacing": 22, "diagramPadding": 4}}}%%
flowchart TD
    A[Trial runs under nemesis] --> B{Porcupine linearizable?}
    B -- No --> F1["FAIL:<br/>NONLINEARIZABLE"]
    B -- Yes --> C{Real fault overlapped<br/>an in-flight op?}
    C -- "No (0 hits / no-ops only)" --> F2["FAIL: UNMET_SOMETIMES<br/>Catches vacuous CI"]
    C -- "Yes (>= min_hits)" --> P[PASS]
```

We hit the empty-window version of this in fuss's own `repkv` HTTP test. `quiet_period` was `450ms` while the client timeout was `500ms`. Under `go test` load, the recovery window logged zero `ok` calls, so healthy seeds came back `UNAVAILABLE`. Raising `quiet_period` to `2s`, past the timeout, gave in-flight workers time to finish and record `ok` calls before the liveness check ran.

To catch it, we track coverage as `SOMETIMES` properties across `-n` runs: `fault_during_inflight` (ignoring `heal_all` and no-ops), `info_ops_observed`, and `fault_action_fired` for specific actions like `isolate_node`. If any declared `SOMETIMES` property finishes with 0 hits across `-n` runs, fuss prints `UNMET_SOMETIMES` and exits 1. Porcupine checks whether the recorded history was linearizable. `SOMETIMES` checks that the fault actually hit real traffic.

## 3. A blackhole that resumes the same socket is a different network

A clean connection reset (`ModeReset`) gives the target an immediate `EOF` / `ECONNRESET`, and most distributed systems recover from that pretty fast. `ModeBlackhole` is different. It keeps the TCP socket open, drops the payload bytes, and makes the peer hang until its read deadline. The sender's `Write` still returns, because the proxy already read the chunk.

Our first `Heal` left that open socket alive and started forwarding bytes again. Real TCP does not do that. TCP retransmits dropped segments. It never silently deletes bytes 1 to 10,000 and then delivers byte 10,001 on the same stream. Resuming a blackholed socket cut the middle out of a length-prefixed Raft or HTTP/2 frame, so the receiver tried to parse mid-frame garbage as the next message.

```mermaid
sequenceDiagram
    participant A as etcd Node 0
    participant P as fuss Proxy (ModeBlackhole)
    participant B as etcd Node 2

    rect rgb(255, 240, 240)
    Note over A,B: Broken Heal: Resuming a dirty socket
    A->>P: Frame 1 + Frame 2 (TCP stream)
    Note over P: Blackhole discards Frame 1 & half of Frame 2
    Note over P: Heal() resumes forwarding on SAME socket
    P->>B: Second half of Frame 2 + Frame 3 (spliced!)
    B-->>B: panic: raft.(*raftLog).maybeAppend index out of range
    end

    rect rgb(235, 250, 240)
    Note over A,B: Fixed Heal: Closing dirty sockets
    A->>P: Frame 1 (discarded during blackhole#59; socket marked dirty)
    Note over P: Heal() closes dirty socket
    P--xA: Close
    P--xB: Close
    A->>P: Dial fresh TCP connection
    P->>B: Clean Raft stream resumes
    end
```

On `etcd` v3.7.4 (seed 1), both `etcd-serializable.yaml` and `etcd-linearizable.yaml` came back `UNKNOWN` (`nodes_not_ready`). Node 2 exited with status 2, and `target.log` had this crash:

```text
panic: index, 54, is out of range [1] in raft.(*raftLog).maybeAppend (from handleAppendEntries)
```

The fix tracks whether an active connection dropped any bytes while in `ModeBlackhole`. When `Heal` leaves `ModeBlackhole`, we close every dirty connection so recovery has to open a fresh TCP stream. Idle sockets that never dropped bytes stay open. `TestBlackholeHealClosesDirtyConn` enforces this.

After that fix, seed 1 ran with zero panics. `etcd-serializable.yaml` came back `NONLINEARIZABLE` (etcd's documented stale serializable range) and `etcd-linearizable.yaml` came back `PASS`.

## Try it

Full setup is in [docs/quickstart.md](https://github.com/kriyanshii/fuss/blob/v0.2.2/docs/quickstart.md) ([`v0.2.2` release](https://github.com/kriyanshii/fuss/releases/tag/v0.2.2)):

```bash
go install github.com/kriyanshii/fuss@v0.2.2
```

From a clone of the repo, with the example binaries built, run a scenario and check `summary.txt` and `porcupine.html` inside the saved failure bundle:

```bash
fuss -target-config=examples/rqlite/rqlite-stress.yaml -n=10 -seed=1 -save-failed-bundle ./
```
