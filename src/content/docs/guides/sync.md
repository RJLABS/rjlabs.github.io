---
title: Sync & offline queue
description: How Chetree buffers Send-flagged rows on SD, batches them, tracks acks, and stays correct across outages and reboots.
---

Chetree's delivery model is **offline-first**. Channels flagged **Send** are written to a queue file on SD when the card is available, then drained in batches. Live sends continue while the queue is backlogged, and the queue survives reboots, card remounts, and long network outages.

## Two separate stores

| Store | Path | Enabled by | Purpose |
| --- | --- | --- | --- |
| CSV log | `/offline_data/csv/c3_log_*.csv` | CSV flag + CSV Storage settings | Long-term local history |
| Sync queue | `/offline_data/queue/c3_q_*.csv` | Send flag | Store-and-forward telemetry delivery |

Both directories are created on mount. Rows are appended with `println()`, which produces **CRLF** on disk; every reader strips `\r`.

## How a queued row is delivered

1. **Column mapping by header name.** The queue file's header line is consumed at offset 0 and is **never sent** as telemetry. `GwFilterSendRow` maps values by label. Rows with columns that cannot be mapped are consumed/skipped — they are never sent under a wrong key.
2. **Batch sync.** `gw::SyncStep` accumulates JSON-object payloads into a single array request of **at most 8 rows or 2048 bytes**.
3. **Ack-gated offset.** The queue offset advances past a batch **only on ack**:
   - HTTP `2xx`
   - MQTT publish success
   - A deliberate **Skip** on another `4xx`
4. **Retry semantics.** A failed batch is retried whole. Delivery is **at-least-once**, so consumers should tolerate duplicates (for example by timestamp/key in ThingsBoard).
5. **Non-JSON payloads** keep single-row semantics instead of batching.

## Ack storage

- Acks live in `/ack.json` on flash, version 2 format:
  `position,base-file-name,profile-name`
- Keys use **base file names** (fit in 40 bytes) rather than full paths. Legacy full paths were truncated and broke resolution historically.
- Legacy `/gw_offset.json` is read as a fallback and cleaned up on save.
- Offsets survive ejection and remount: the `found` check is guarded by storage-ready state.

## File ordering and retention

- **Listing window.** File listing uses a bounded heap window (24 entries) ordered by **(mtime, name)**. Name-only sorting scrambled same-date multi-tag files and orphaned the newer file.
- **True newest is kept.** Window mode keeps the oldest `max − 1` entries plus the true newest.
- **Bounded queue.** Retention bounds the queue even when offsets refuse deletes: it force-drops the oldest file, logs `ERROR`, and increments `Drops`. Fully-acked files are removed eagerly.
- **Full card.** Retention also runs when writes fail on a full card.

## Live vs. queued sends

- **Live path.** Without an SD card (or while the drain cannot run), telemetry live-sends current finals regardless of the Sync page's **Enabled** toggle. When a backlog drains, drain bypasses the normal send interval (`sint`); live sends stay cadence-paced.
- **Enabled gates queue drain only.** It does not disable live telemetry.

## Legacy cutover

Rows written before the CSV/queue split are adopted into the queue **once** by `GwLegacyAdopt`. Completion is marked in `/offline_data/queue/c3_cutover.txt`. Rows written before the marker advances are retried, preserving at-least-once semantics.

## Diagnostics

The **Sync** page (`/gws`) ends with an **Offline queue** block showing:

- SD state
- Queued files
- Pending bytes
- Last HTTP result
- Drops

The same fields appear in `GwSync` JSON (`Sd`, `QueueFiles`, `Pending`, `Http`, `Drops`) and `/gwj` reports a summary such as `N B queued`.

## Operator checklist

| Symptom | What to check |
| --- | --- |
| Queue not draining, header offset stuck | Ack file resolution and file names; run `GwSync 2` before maintenance |
| Newest queue file ignored | Confirm firmware has the (mtime, name) ordering fix |
| Whole queue re-sent after reboot | Card remount cleared offset names; check storage-ready guard |
| `Drops` incrementing | Card full or retention pressure — free space and review retention limits |
| HTTP 403 from ThingsBoard | Verify credentials/device access with the Test button before suspecting sync backoff |

## Next steps

- [Telemetry formatting](/guides/telemetry/) — payload shape and attributes.
- [ThingsBoard integration](/guides/thingsboard/) — endpoint and topic layout.
- [Sync engine internals](/development/sync-engine/) — implementation-level details for developers.
