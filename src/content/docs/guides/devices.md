---
title: Devices & channels
description: How Chetree binds sources to channels, how raw and processed values differ, and how to configure channels on /gwt.
---

A **channel** is one processed measurement with a label, a decimal format, flags for **Send** and **CSV**, and an optional calibration + formula chain. Channels are bound to sources that the gateway detects or can poll.

## The channel model

```text
source (Modbus register, sensor leaf, ADS1115 MUX pair, ESP32 ADC pin)
  └─▶ sourceIndex (driver-specific: leaf, MUX, PGA bits)
        └─▶ channel
              ├─ calibration  → value (e.g. counts → mV → V or mA)
              ├─ formula       → processed final
              ├─ Send flag     → live telemetry + offline queue
              └─ CSV flag      → CSV log
```

- **Raw** — the snapshot value as published by the driver before calibration and formulas.
- **Processed** — the calibrated and formula-evaluated final. This is what Send, CSV, and the dashboard carry.

Both are shown side by side on `/gwt` so you can commission a sensor without hiding its raw behavior.

## Binding sources

Binding comes from detection. The Devices page auto-adds detected sensors when it loads, and the saved config (`gw_config.json` on the device filesystem) is the source of truth for labels, source paths, and indices.

When editing a channel on `/gwt`:

- Saving **preserves the stored source** if you do not submit `src`/`si` fields.
- **Remove** suppresses the source path by writing it to `/gw_dev_disabled.txt`. This is the supported way to hide bus-scan sensors (such as `CHIRP0`) that have no Module/GPIO activation to switch off.
- Deleting the line from `/gw_dev_disabled.txt` (or re-adding via the UI, depending on build) lets the source be detected again.

:::warning
`GwValues` indices shift as auto-add and reconciliation run. Never script against a remembered numeric index — identify channels by their label or source path from `gw_config.json`.
:::

## Editing a channel

On `/gwt`, open **Edit** on the row you want to change. The card lets you set:

| Field | Purpose |
| --- | --- |
| Label | Stable human-readable name used in the UI, telemetry headers, and CSV headers |
| Send / CSV | Route the final value to telemetry/queue and/or the CSV log |
| Decimals | Render raw and processed values consistently |
| Calibration | Gain/offset or analog mode/shunt (see [Analog inputs](/guides/analog/)) |
| Formula | EasyFormula expression over `%value%` and `%pvalue%` (see [Formulas](/guides/formulas/)) |
| Analog options | PGA and MUX selection for ADS1115 channels (see [Analog inputs](/guides/analog/)) |

The Edit card intentionally has **no Source or Source-index controls** and no two-point calibration rows: the binding is derived from detection, and analog calibration is expressed through the mode/shunt model.

## Column mapping for sends and CSV

Telemetry and CSV both map values **by header name**, not by position:

- Files written by the gateway start with a header line listing channel labels.
- The sync engine consumes the header at offset 0 and never sends it as telemetry.
- Rows whose columns cannot be mapped to the destination profile are consumed/skipped, never sent under the wrong key.

This means renaming a label changes the header written for future rows. Keep labels stable for long-lived queues, or flush the queue (`GwSync 2`) before renaming.

## Verifying a channel

Use the console to exercise a single channel without waiting for the next sample:

```text
GwValues
GwEval <idx>,<raw>
```

`GwEval` runs the channel's calibration and formula with the supplied raw value and the channel's previous processed value. Confirm the result matches what `/gwt` shows as Processed, then re-check the index mapping before automating anything.

## Next steps

- [Analog inputs](/guides/analog/) — ADS1115 and ESP32 ADC modes and pitfalls.
- [Formulas](/guides/formulas/) — transform calibrated values.
- [Sync & offline queue](/guides/sync/) — how Send-flagged rows are delivered.
