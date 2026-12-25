---
title: What is Chetree?
description: Meet Chetree OS — a Tasmota-based industrial gateway firmware for ESP32 with edge processing, offline-first sync, and ThingsBoard telemetry.
---

**Chetree OS** is an industrial IoT gateway firmware built on a Tasmota fork (currently based on Tasmota 15.4.x) and targeting the **ESP32-S2** reference gateway (`tasmota32s2cdc-gw`). It turns a small, low-cost board into a field gateway that can talk to Modbus devices, sensors, and analog transducers, process readings locally, buffer them through network outages, and publish clean telemetry to [ThingsBoard](https://thingsboard.io/).

## What it does

| Capability | What you get |
| --- | --- |
| **Multi-source acquisition** | Modbus RTU/TCP registers, auto-detected sensors, and analog inputs (ADS1115 / internal ESP32 ADC) |
| **Edge processing** | Per-channel binding, calibration, and an ESPEasy-style formula engine |
| **Local dashboard** | Purpose-built WebUI pages at `/`, `/gwt`, `/gws`, and `/csv` |
| **Offline-first storage** | CSV logs and a send queue on SD card, with ack tracking that survives reboots |
| **Telemetry delivery** | Batched JSON payloads over HTTP or MQTT, shaped by a Berry formatter |
| **ThingsBoard integration** | Telemetry plus system attributes (RSSI, uptime, free heap) on separate endpoints/topics |
| **Secure connectivity** | WireGuard client support for private networks, with split-tunnel guidance |
| **Firmware protection** | Compile-time Chetree signature and optional chip binding to deter cloning |
| **Safe OTA updates** | Safeboot recovery binary and OTA upgrade flow |

## How a reading flows

```text
 sources                 gateway (Chetree OS)                         destination
 ───────                 ─────────────────────                         ───────────
 Modbus registers  ─┐
 sensors           ─┼─▶  bind ▶ calibrate ▶ formula ▶ final ─┬─▶ CSV log (SD)
 analog channels   ─┘        (raw → processed)              ├─▶ send queue (SD) ─▶ HTTP / MQTT ▶ ThingsBoard
                                                            └─▶ live send (when not backlogged)
```

1. **Acquire** — The gateway driver polls sources on its schedule and stores raw counts.
2. **Process** — Each enabled channel is bound to a source, calibrated, and evaluated through its formula. Both the raw snapshot and the processed final are available for inspection.
3. **Buffer** — Final values flagged for CSV go to the CSV log; values flagged for send go to the queue on SD. When the card is full or unavailable, retention rules keep the queue bounded.
4. **Deliver** — The sync engine batches queued rows into JSON-array requests (up to 8 rows / 2048 bytes) and advances only on ack. Live telemetry continues while the queue drains.

## Who this documentation is for

- **Integrators and field engineers** — start with the [Quick start](/getting-started/quickstart/), then learn the [dashboard](/getting-started/dashboard/), [devices](/guides/devices/), and [sync](/guides/sync/).
- **Firmware developers** — jump to [Architecture](/development/architecture/), [Building firmware](/development/build/), and [Testing & CI](/development/testing/).

## Project status

Chetree OS is under active development. The gateway driver, sync engine, analog channel handling, Berry telemetry formatter, and firmware protection modules live in the private/forked `c3coreThree` repository on GitHub. Features are guarded by compile-time flags (`USE_GATEWAY`, `USE_CHETREE_DASH`, `USE_FIRMWARE_PROTECTION`, …) so non-gateway Tasmota builds keep working.

:::note
This documentation site is a living draft. If a page disagrees with your firmware build, trust the firmware and the source in `tasmota/tasmota_xdrv_driver/xdrv_89_gateway.ino`.
:::

## Next steps

- [Quick start](/getting-started/quickstart/) — build, flash, and open the dashboard.
- [Dashboard tour](/getting-started/dashboard/) — learn what each WebUI page does.
- [Glossary](/reference/glossary/) — terms like channel, profile, ack, and final value.
