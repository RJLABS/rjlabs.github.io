---
title: Quick start
description: Build or flash the Chetree gateway firmware, connect to Wi-Fi, and send your first telemetry batch.
---

This guide takes you from a fresh checkout to a gateway that is collecting a reading, logging it to SD, and sending it to a ThingsBoard-compatible endpoint.

## Prerequisites

- An **ESP32-S2** board supported by the `tasmota32s2cdc-gw` build (with SD card slot for offline storage)
- A microSD card (FAT) if you want CSV logging and offline queueing
- [PlatformIO](https://platformio.org/) (or the PlatformIO VS Code extension) for building firmware
- Wi-Fi network with a route to your ThingsBoard server (directly or via WireGuard)

## 1. Get the source

```bash
git clone git@github.com:RJLABS/c3coreThree.git
cd c3coreThree
git switch feat/optimize_modbus
```

The active gateway development branch is `feat/optimize_modbus`. Use the branch your team designates for release builds.

## 2. Build and flash

```bash
# Build the ESP32-S2 gateway firmware
platformio run --environment tasmota32s2cdc-gw

# Flash over USB (first install or recovery)
platformio run --environment tasmota32s2cdc-gw --target upload
```

For OTA updates from an already-running device, see [Flashing & OTA](/getting-started/flashing/).

:::caution
`tasmota/user_config_override.h` is local-only and git-ignored (it carries branding and credentials). Never commit it or share its contents.
:::

## 3. Connect to Wi-Fi

On first boot, Tasmota raises a fallback access point (typically `tasmota-XXXX`). Connect to it, open `192.168.4.1`, and enter your SSID and password. The device reboots onto your network.

Find the device IP from your router or serial monitor (115200 baud), then open:

```text
http://<device-ip>/
```

With `USE_CHETREE_DASH` enabled, `/` serves the **Chetree dashboard**. The stock Tasmota page is still available at `/stock` (and legacy `/m`) for manual comparison.

## 4. Add your first channel

1. Open **Devices** on `/gwt`. Detected sensors are auto-added when the page loads.
2. Check the **Raw** and **Processed** columns. Raw is the pre-processing snapshot; Processed is the final value that sends, CSV, and the dashboard carry.
3. Use **Edit** to give the channel a label, enable the send/CSV flags, and add a formula if needed.
4. To stop a source from appearing, use **Remove** — this adds it to `/gw_dev_disabled.txt` and suppresses auto-add.

## 5. Configure telemetry

1. Open **Sync** on `/gws`.
2. Add a destination profile (HTTP or MQTT) and point it at your ThingsBoard endpoint/topic.
3. Use the **Test** button to check reachability before enabling scheduled sync.
4. Telemetry formatting is controlled by the Berry script `gw_fmt.be` — see [Telemetry formatting](/guides/telemetry/).

## 6. Watch it work

The `GwStatus` console command gives a quick health summary:

```text
GwStatus
```

For JSON details, query:

```text
http://<device-ip>/gwj
```

When an SD card is present, queued rows are listed on `/gws` under **Offline queue**, together with SD state, queued files, pending bytes, last HTTP result, and drop count.

## Useful console commands

| Command | Purpose |
| --- | --- |
| `GwStatus` | Gateway health summary |
| `GwEnable 1` | Enable/disable the gateway driver |
| `GwSync 2` | Flush pending sync offsets before maintenance or reboot |
| `GwValues` | List current channel values |
| `GwEval <idx>,<raw>` | Exercise calibration + formula with a test raw value |
| `GwSample` | Trigger a sampling pass |

See [Console commands](/reference/commands/) for the full list.

## Next steps

- [Dashboard tour](/getting-started/dashboard/) — understand every page.
- [Devices & channels](/guides/devices/) — binding, raw vs. processed, suppression.
- [Sync & offline queue](/guides/sync/) — delivery guarantees and diagnostics.
- [ThingsBoard integration](/guides/thingsboard/) — endpoints, payloads, and attributes.
