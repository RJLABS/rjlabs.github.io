---
title: HTTP endpoints
description: Gateway WebUI pages, JSON endpoints, device files, and access rules for Chetree OS.
---

All endpoints are served by the device's Tasmota web server on the local network (default port 80). Gateway builds add the Chetree dashboard, device pages, and JSON summary.

## WebUI pages

| Path | Page | Notes |
| --- | --- | --- |
| `/` | Chetree dashboard | Root intercept when `USE_GATEWAY && USE_CHETREE_DASH`; alias `/gw` |
| `/gwt` | Devices | Bind/edit channels, raw vs. processed values |
| `/gws` | Sync | Destinations + offline queue diagnostics |
| `/csv` | CSV Storage | Logging settings and downloads; alias `/cs` |
| `/stock` | Stock Tasmota root | Deliberately unlinked; legacy `/m` also reaches it |
| `/bc` | Berry console | Tasmota Berry scripting console |

## JSON endpoints

| Endpoint | Content |
| --- | --- |
| `GET /gwj` | Gateway summary JSON, including queued bytes (`N B queued`), status, and values |

Console commands can also be issued over HTTP via `/cm?cmnd=<command>` (see [Console commands](/reference/commands/)).

## Device files

| File | Location | Purpose |
| --- | --- | --- |
| `gw_config.json` | Device filesystem | Gateway config: channels, labels, sources, profiles |
| `gw_fmt.be` | Flash (`/`) | Active Berry telemetry formatter |
| `gw_dev_disabled.txt` | Device filesystem | Suppressed source paths (from **Remove** on `/gwt`) |
| `/ack.json` | Flash | Queue ack records, v2 format |
| `/offline_data/csv/c3_log_*.csv` | SD | CSV logs |
| `/offline_data/queue/c3_q_*.csv` | SD | Send queue |
| `/offline_data/queue/c3_cutover.txt` | SD | Legacy-adoption marker |

## Access rules and uploads

- **`/cm` and privileged pages require `Referer: http://<device-ip>/`** (or `SetOption128 1`). Without it the connection returns an empty reply.
- **`/ufsu` upload** writes to the filesystem last selected by `/ufsd`. Select flash first with `GET /ufsd?dir=0`, upload using field name `ufsu`, then reload the Berry script (`Br load("gw_fmt.be")`).

## Security notes

- The device WebUI has no internet-grade authentication. Keep gateways on a trusted LAN or reach them through WireGuard rather than exposing port 80 to the internet.
- WireGuard configuration and ThingsBoard tokens are secrets; store them only on the device and in CI credentials, never in this repository.

## Related pages

- [Console commands](/reference/commands/)
- [Dashboard tour](/getting-started/dashboard/)
- [Telemetry formatting](/guides/telemetry/)
