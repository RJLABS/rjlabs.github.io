---
title: Console commands
description: Gateway (Gw*) console commands and related Tasmota commands used to operate and debug Chetree OS.
---

Gateway commands are handled by `xdrv_89_gateway.ino`. Send them from the Tasmota console, over MQTT (`cmnd/<topic>/...`), or via `/cm` with a valid `Referer` header (or `SetOption128 1`).

## Gateway commands

| Command | Purpose | Notes |
| --- | --- | --- |
| `GwStatus` | Gateway health summary | Start here when debugging a device |
| `GwEnable <0\|1>` | Enable or disable the gateway driver | |
| `GwConfig` | Read/write gateway configuration | Used by the WebUI; config persists in `gw_config.json` |
| `GwValues` | List current channel values | Indices shift with auto-add/reconcile — identify by label |
| `GwEval <idx>,<raw>` | Run calibration + formula for channel `idx` with test raw value | Uses the channel's stored previous processed value for `%pvalue%` |
| `GwSync` | Sync diagnostics/control | `GwSync 2` flushes pending offsets before maintenance/reboot |
| `GwSample` | Trigger a sampling pass | Useful when commissioning |
| `GwCsv` | CSV storage control/status | Backs the `/csv` page |

### Examples

```text
GwStatus
GwEnable 1
GwSample
GwValues
GwEval 2,24000
GwSync 2
```

## Analog driver command

```text
ADS1115 S<range>
```

Sets the ADS1115 PGA range globally (all channels on the chip). The same hardware setting is applied when you save a PGA choice in the WebUI.

## WebUI upload/reload commands

| Command / action | Purpose |
| --- | --- |
| `GET /ufsd?dir=0` | Select **flash** as the upload target before uploading `gw_fmt.be` |
| `POST /ufsu` (field `ufsu`) | Upload the file to the selected filesystem |
| `Br load("gw_fmt.be")` | Reload the Berry formatter after uploading |

Always select the filesystem first — `/ufsu` writes to whichever target `/ufsd` last used, and a silent upload to SD leaves a stale formatter active.

## Related Tasmota commands

| Command | Purpose |
| --- | --- |
| `Status 2` | Firmware info including `BuildDateTime` (verify OTA) |
| `OtaUrl <url>` | Set the OTA binary URL |
| `Upgrade 1` | Start the OTA upgrade (hands off to safeboot) |
| `SetOption128 1` | Relax the `/cm` `Referer` requirement (use with care) |
| `Br load("<file>")` | Load a Berry script from flash |

## Calling `/cm` from scripts

Privileged pages and `/cm` require a `Referer` matching the device host unless `SetOption128` is enabled. Otherwise the device closes the connection with an empty reply:

```bash
curl -H 'Referer: http://192.168.196.176/' \
  'http://192.168.196.176/cm?cmnd=GwStatus'
```

URL-encode spaces in command arguments, e.g. `OtaUrl%20http://192.168.196.100:18000/firmware.bin`.

## Related pages

- [HTTP endpoints](/reference/endpoints/)
- [Quick start](/getting-started/quickstart/)
- [Formulas](/guides/formulas/)
