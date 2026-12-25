---
title: CSV storage
description: Configure CSV logging on SD, understand file layout and retention, and download logs from /csv.
---

CSV logging gives you a durable, human-readable history on the SD card, independent of telemetry delivery. CSV storage and the sync queue are **separate stores** with separate flags and directories.

## Where files live

| Store | Directory | Flag | Pattern |
| --- | --- | --- | --- |
| CSV log | `/offline_data/csv/` | CSV | `c3_log_*.csv` |
| Sync queue | `/offline_data/queue/` | Send | `c3_q_*.csv` |

Both directories are created automatically when the SD card mounts (`GwEnsureStoreDirs`). Writers use `println()`, so files on disk have **CRLF** line endings; every reader strips `\r`.

## Configuring CSV storage on `/csv`

The **CSV Storage** page (alias `/cs`) owns these settings:

| Setting | What it controls |
| --- | --- |
| Enable | Turn CSV logging on or off |
| Interval | How often a CSV row is appended |
| Days | Retention window in days |
| KB | Size cap for stored CSV data |
| Rule | The CSV collection rule for the build |

Actions on the page:

- **Download** any stored log. The download filename must match the basename shown on the page (`Content-Disposition: filename=<basename>`).
- **Clear/delete** logs you no longer need, subject to the same safety rules as rotation.

The CSV summary was intentionally moved off `/gws` — if you remember it being on the Sync page, it now lives here.

## File format

Each file starts with a header line containing the labels of channels whose **CSV** flag is set. Subsequent rows carry values aligned to that header. Consumers should:

1. Skip the first (header) line.
2. Strip trailing `\r`.
3. Map columns **by header name**, never by position.

Renaming a channel label changes headers for rows written afterward. Flush or archive old files before relabeling channels if downstream tools expect a stable schema.

## Retention and failure behavior

- Retention runs on schedule and also when writes fail on a **full card**, so CSV growth cannot lock up the logger.
- CSV retention is independent of queue retention; a full card is still reclaimed for the queue according to its own bounds (see [Sync & offline queue](/guides/sync/)).

## Downloading log files directly

The WebUI download is the normal path. If you script downloads, keep the same filename as the basename shown in the UI so operators can correlate files with the page. Logs are served from the device over your local network — do not expose the device directly to the internet.

## Next steps

- [Sync & offline queue](/guides/sync/) — how Send-flagged rows are delivered reliably.
- [Telemetry formatting](/guides/telemetry/) — shaping live/queued payloads with Berry.
