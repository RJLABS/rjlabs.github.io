---
title: Dashboard tour
description: Tour the Chetree gateway WebUI — dashboard, devices, sync, CSV storage, and the stock Tasmota fallback.
---

In gateway builds (`USE_GATEWAY` + `USE_CHETREE_DASH`), the WebUI has four purpose-built pages. Each is also reachable by its path:

| Page | Path | What it is for |
| --- | --- | --- |
| **Dashboard** | `/` (alias `/gw`) | At-a-glance health, live values, quick actions |
| **Devices** | `/gwt` | Bind sources, inspect raw vs. processed values, edit channels |
| **Sync** | `/gws` | Manage destinations and diagnose the offline queue |
| **CSV Storage** | `/csv` (and `/cs`) | Control CSV logging and download logs |
| **Stock Tasmota** | `/stock` (legacy `/m`) | Unlinked comparison page; manual access only |

## Dashboard `/`

The landing page intercepts Tasmota's stock root. It summarizes gateway status and links into the other pages. The stock Tasmota root stays available at `/stock` for side-by-side debugging, but it is deliberately not linked from the navigation.

## Devices `/gwt`

- **One aligned table for all devices.** Group rows, CSV/Send columns, and channel rows are pixel-aligned across devices.
- **Raw beside Processed.** Both values are centered under their titles and rendered at each channel's configured decimal places. Raw is the pre-processing snapshot; Processed is the final value carried by Send, CSV, and the dashboard.
- **Auto-add.** Detected sensors are added automatically when the page loads.
- **Remove suppresses the source path.** A removed source is recorded in `/gw_dev_disabled.txt`. This is required for bus-scan sensors such as CHIRP0 that have no Module/GPIO activation to turn off.
- **Edit.** Change the label, flags, calibration, formula, and analog settings. Binding comes from detection; saving without `src`/`si` fields preserves the stored source.

## Sync `/gws`

1. **Destinations table** — configure HTTP and MQTT profiles, enable/disable draining, and run Test sends.
2. **Offline queue** — diagnostics at the end of the page: SD state, queued files, pending bytes, last HTTP result, and drops, plus guidance text for operators.

CSV storage summary was intentionally removed from `/gws`; it lives on `/csv`.

## CSV Storage `/csv`

- Enable or disable CSV logging, set the log interval, retention days, and size cap, and choose the CSV rule.
- Download any stored CSV. The downloaded filename matches the basename shown in the UI (`Content-Disposition: filename=<basename>`).

## Theme and busy-device guidance

- Web pages require the usual Tasmota session/CORS behavior. Fetch `/cm` from scripts with `Referer: http://<device-ip>/` or enable `SetOption128`.
- If the UI feels stale after an upload or config change, hard-refresh to bypass the browser cache.

Next: learn how to bind and tune channels on [Devices & channels](/guides/devices/).
