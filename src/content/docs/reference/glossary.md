---
title: Glossary
description: Definitions of Chetree gateway, queue, analog, and telemetry terms used throughout the documentation.
---

## Gateway and channels

**Channel** — One processed measurement with a label, decimals, flags (Send/CSV), and optional calibration + formula. Bound to a detected source.

**Raw** — The pre-processing value published by a driver (for analog inputs, raw integer counts). Shown on `/gwt`.

**Processed / Final** — The calibrated and formula-evaluated value. This is what Send, CSV, and the dashboard's final columns carry.

**Source / Source path** — The detected origin of a value (Modbus register, sensor location, analog input).

**Source index (`si`)** — Driver-specific bit-packed source selector. For ADS1115, bits 0–1 hold the leaf and bits 4–6 hold the PGA code.

**Leaf** — A single measurement published by a sensor or driver snapshot (e.g. A0–A3 on an ADC).

**Suppression** — Hiding a detected source by writing its path to `/gw_dev_disabled.txt` via **Remove** on `/gwt`. Required for bus-scan sources without a GPIO/Module toggle.

**PGA** — Programmable gain amplifier. On the ADS1115 it is a chip-wide hardware setting encoded in `sourceIndex` bits 4–6.

**MUX** — ADS1115 input multiplexer. Chetree binds single-ended A0–A3 and differential pairs 0-1 (leaf A0) and 2-3 (leaf A1); cross pairs are disabled.

**Shunt** — Resistor used to convert 4–20 mA loop current to voltage. Default 200 Ω; 120 Ω recommended for 20 mA on the 3.3 V ESP32 ADC.

**EasyFormula** — The per-channel expression language aligned with ESPEasy `Rules_calculate`. Inputs: `%value%`, `%pvalue%`.

## Sync and storage

**Profile** — A named destination configuration (HTTP or MQTT) managed on `/gws`. Profile names are part of ack records.

**Queue** — The SD store `/offline_data/queue/c3_q_*.csv` holding Send-flagged rows awaiting delivery.

**CSV log** — The separate SD store `/offline_data/csv/c3_log_*.csv` for local history, driven by CSV-flagged channels and `/csv` settings.

**Ack** — Confirmation that a batch was accepted (HTTP 2xx, MQTT ok, or deliberate Skip on non-2xx 4xx). Stored in `/ack.json` v2.

**Offset** — The position within a queue file up to which rows have been acked. Advances only on ack; survives remounts.

**Batch** — Up to 8 JSON-object rows or 2048 bytes sent in a single array request.

**Drop** — A file force-removed by retention when the queue or card is under pressure; counted in diagnostics.

**At-least-once** — Delivery guarantee: a failed batch retries whole, so consumers may see duplicates.

**Cutover marker** — `/offline_data/queue/c3_cutover.txt`, written when legacy rows are adopted into the queue once.

## Telemetry and integration

**Formatter / `gw_format`** — The pure Berry function `gw_format(row, profile, header) -> payload string` in `gw_fmt.be`.

**Attributes** — A top-level JSON member emitted last by the formatter (RSSI, uptime, free heap by default, cached 60 s). Stripped by C after telemetry ack and posted to the derived `…/attributes` endpoint/topic.

**Split tunnel** — WireGuard routing that keeps LAN destinations out of the tunnel (`Netmask = 255.255.255.0`), recommended for local telemetry.

**Safeboot** — Recovery firmware used for OTA. Carries the Chetree magic signature but never binds or halts.

**Chetree magic** — 9-byte compile-time signature `CHETREE\x01\xA5` embedded in every Chetree build for firmware legitimacy checks.

**BSS budget** — The 3300 B limit on gateway BSS measured from the ELF by `tools/test_gateway_budget.py`.
