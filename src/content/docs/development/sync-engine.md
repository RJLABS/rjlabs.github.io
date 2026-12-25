---
title: Sync engine
description: Implementation notes for the offline SD queue — ack storage, batching, ordering, retention, live sends, and legacy cutover.
---

The sync engine lives in `xdrv_89_gateway.ino` around the portable `gw::SyncStep` in `gateway_core.h`. It delivers Send-flagged rows written to SD while keeping memory bounded.

## Storage layout

| Item | Path / format |
| --- | --- |
| CSV log | `/offline_data/csv/c3_log_*.csv` |
| Sync queue | `/offline_data/queue/c3_q_*.csv` |
| Ack store | `/ack.json` on flash, v2 lines: `<position>,<base-file-name>,<profile-name>` |
| Legacy ack fallback | `/gw_offset.json` (read as fallback, cleaned up on save) |
| Cutover marker | `/offline_data/queue/c3_cutover.txt` |
| Config | `gw_config.json` |

Store directories are created on mount by `GwEnsureStoreDirs`. Writers use `println()`, producing CRLF files; **every reader strips `\r`**.

## File naming and ordering

- Files are listed through a **bounded heap window (24 entries)** to avoid large allocations.
- Order is **(mtime, name)**, not name alone. Name-only sorting scrambled same-date multi-tag files and orphaned the newer file.
- Window mode keeps the oldest `max − 1` files plus the **true newest** file, even if readdir returns entries in ascending order.

## Batch delivery (`gw::SyncStep`)

1. Read the file header at offset 0 and never send it as telemetry.
2. Map columns **by header name** with `GwFilterSendRow`.
3. Accumulate JSON-object payloads into one array request: **≤ 8 rows / 2048 bytes**.
4. Send and wait for ack:
   - HTTP 2xx, MQTT ok, or deliberate Skip on other 4xx → advance offset past the batch.
   - Otherwise retry the whole batch (at-least-once).
5. Non-JSON payloads keep single-row semantics.

Unmappable rows are consumed/skipped — never sent under a wrong key.

## Ack persistence

- Offsets are keyed by **base file name** so names fit the 40-byte budget; full paths truncated historically and broke resolution.
- Offsets survive SD eject/remount. The `found` check is guarded by storage-ready state so a remount does not clear names and re-send everything.
- `/ack.json` v2 is the only current format; legacy `/gw_offset.json` is read once as fallback.

## Retention

- Retention bounds the queue even when offsets refuse deletes: force-drop the oldest file, log at `ERROR`, and increment `Drops`.
- Fully-acked files are removed eagerly.
- Retention also runs when writes fail on a full card.
- Note a historical bug class: `strncmp(buf, "# gw ack v2", 12)` compared 12 bytes against an 11-character literal, corrupting ack loading. Be precise with lengths.

## Live path vs. queue drain

- **Live sends** happen whether or not SD is present, and regardless of the Sync page **Enabled** toggle.
- **Enabled gates queue drain only.**
- While a backlog drains, drain bypasses the normal send interval (`sint`); live sends remain cadence-paced.

## Diagnostics

Exposed consistently in three places:

- `/gws` Offline queue card: SD state, queued files, pending bytes, last HTTP result, drops, and operator guidance.
- `GwSync` JSON: `Sd`, `QueueFiles`, `Pending`, `Http`, `Drops`.
- `/gwj`: summary including `N B queued`.

## Legacy cutover

`GwLegacyAdopt` adopts pre-split rows into the queue once and writes the marker `/offline_data/queue/c3_cutover.txt`. Rows written into the old store before the marker advances are retried, preserving at-least-once semantics.

## Regression checklist for sync changes

When touching sync code, confirm:

- [ ] CRLF stripped on every read path
- [ ] Header never sent; mapping is by name
- [ ] Offset advances only on ack; failed batch retries whole
- [ ] Batch limits enforced (8 rows / 2048 B)
- [ ] Same-date multi-file ordering picks the true newest
- [ ] Eject/remount does not reset ack names
- [ ] Retention bounds queue after delete failures and on full card
- [ ] Live path unaffected by Enabled toggle
- [ ] Long tests pass: `offline_sync_test.py`, `outage_test.py`, `offline_sync_reboot_test.py`, `senddata_nosd_test.py`, `soak_test.py`

See [Testing & CI](/development/testing/) for commands and job definitions.
