---
title: Fuss found a data-loss bug in t4. The fix changed its TLA+ spec too.
date: 2026-12-14
tag: Tech
description: "Wiping a t4 leader's disk caused healthy followers to delete acknowledged writes. How fuss v1.0.0 caught t4#484 and closed a gap in its TLA+ spec."
---

I wiped a leader's disk in the middle of a workload. A few seconds later, the healthy followers deleted writes they had already acknowledged. The whole cluster rolled back.

The target was [t4](https://github.com/t4db/t4), an etcd v3-compatible key-value store that keeps its data in S3. It is well built and has a TLA+ spec for its leader election. The bug was there anyway. I filed it as [t4#484](https://github.com/t4db/t4/issues/484). The maintainer, makhov, fixed it in [PR #487](https://github.com/t4db/t4/pull/487), and the fix closed the same hole in the TLA+ model.

I found it using [fuss](https://github.com/kriyanshii/fuss), a black-box fault-injection and linearizability tester I built for Go binaries. Here's how it happened.

## How t4 picks a leader

t4 doesn't use Raft. Nodes compete for a lock object in S3. The leader streams WAL entries to followers. A write is acknowledged once a follower has it in its WAL. The upload to S3 happens later, in the background.

The lock also stores a fence: a number that marks how far the acknowledged writes go. Whoever holds the lock is supposed to hold every write up to that fence.

## What the test found

Three of five seeds came back `NONLINEARIZABLE`. Across those five runs, clients received acknowledgments for 598 writes. On seed 2, the restarted node served an empty read for a key that already had acknowledged writes.

The followers had the missing writes in their WALs. When they accepted the older state from the new leader, the cluster lost its last copies.

## The fix

`writeAtomic` now refuses any lock write that lowers the fence. Both `TryAcquire` and `TakeOver` go through it. My report found the `TryAcquire` hole. The maintainer found the same hole in `TakeOver`.

A wiped node can still rejoin, but as a follower. It waits for a node that has the missing writes to take over.

## Why the TLA+ spec didn't catch it

The spec had the same hole as the code. It checked the fence when a node took the lock from another node. It didn't check it when a node took back its own lock.

The fix closed it in the model too. `mayWrite` now requires every lock write to cover the fence, and a new invariant, `FenceNeverRegresses`, says the fence on the lock can never go down. Per the PR, the old model breaks that invariant in 216 transitions, with #484 as the counterexample.

A spec protects the rules you wrote down. "A node restarts with an empty disk under the same ID" wasn't one of them.

## Two notes on the test

1. One key hides rollbacks. With `keyspace: 1`, any new `put` after the restart overwrites the rolled-back value before a read can see it. That's why 2 of 5 seeds passed, and why replaying the failing bundle matched only 6 of 10 times. Next run uses more keys.
2. Timeouts aren't failures. When a write times out mid-fault, Fuss records it as unknown, not failed. Otherwise Porcupine would flag writes that did commit right before the kill.

Because replay matched 6/10, this one is not in the Fuss Trophy Case. The rule there is 10 out of 10 matching replays. The code trace held up line for line. The replay didn't, yet.

## Try it

[fuss on GitHub](https://github.com/kriyanshii/fuss):

```sh
go install github.com/kriyanshii/fuss@v1.0.0
```

Fuss also found:
- [IceFireDB#1082](https://github.com/IceFireDB/IceFireDB/issues/1082): acknowledged writes lost after a power cut because of a missing parent-directory fsync. 5/5 seeds, 10/10 replays.
- [netsy#12](https://github.com/netsy-dev/netsy/issues/12): follower heartbeats failed with HTTP 404 after a partition and a kill, because the election overwrote the peer address. Fixed in netsy v1.2.0.

If you maintain a Go distributed system, I'd love to point Fuss at it.
