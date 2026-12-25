---
title: Gateway engine
description: Internals of the channel pipeline — binding, calibration, formulas, analog modes, and source indexing.
---

The portable engine in `tasmota/include/gateway_core.h` owns the per-channel pipeline. The Arduino driver in `xdrv_89_gateway.ino` feeds it snapshots and drives it from the main loop and WebUI commands.

## Channel pipeline

```text
driver snapshot (raw counts / sensor value)
   │
   ├─▶ raw snapshot  (shown as "Raw" on /gwt)
   │
   ├─▶ bind source   (src path + sourceIndex from detection)
   │
   ├─▶ calibration   (AnalogModeCalMv for analog; linear cal otherwise)
   │        └─▶ %value%
   │
   ├─▶ formula       (%value%, %pvalue% → final)
   │        └─▶ processed final (shown as "Processed" on /gwt)
   │
   └─▶ flags: Send → live/queue · CSV → CSV log
```

Raw is preserved so integrators can debug a sensor without disabling processing. Processed is the only value that leaves the device via Send, CSV, or the dashboard's final columns.

## Configuration model

- **`GwCfg` (2204 B)** holds gateway-wide config and channels.
- **`ConfigValue` (24 B, `static_assert`)** holds one channel's config/value slot.
- The persisted JSON lives at `gw_config.json`. Identify channels by label/source path, **not** by array index — indices shift as devices are auto-added or reconciled.
- `/gw_dev_disabled.txt` stores suppressed source paths (used by **Remove** on `/gwt`).

## Source binding and `sourceIndex`

Sources come from detection; the Edit card does not expose source or source-index controls. On save, if `src` / `si` are absent, the stored source is preserved.

`sourceIndex` is driver-specific bit-packed data. For ADS1115:

- Bits **0–1** hold the leaf/channel index.
- Bits **4–6** hold the PGA gain code.

Saving a PGA choice applies it chip-wide and updates the xsns_12 driver's `ads1115_range = ads1115_ranges[pga]` on save and on every sample tick. This is why raw counts and processed values must be checked together when analog values look wrong.

## Analog modes

`AnalogModeCalMv` folds UI modes into gain/offset expressed in millivolts:

- **Direct voltage:** counts · mV/count → V
- **Current 4–20 mA:** counts · mV/count / shunt → mA (shunt default 200 Ω, JSON key `sh`)

Per-driver count scaling:

- ADS1115: LSB per PGA range from `Ads1115MvPerCount`
- ESP32 ADC: `3300 / 4095` mV per count

The ESP32 ADC saturates near 3.3 V, so 20 mA through 200 Ω (4.0 V) clips; the UI warns and recommends 120 Ω.

## Formula engine

The formula engine aligns with ESPEasy `Rules_calculate`:

- Operators: `+ - * / % ^ !`; `%` is integer modulo of rounded operands; `^` is left-associative.
- Functions: `abs sq sqrt exp round sin cos tan` (+ `_d` degree variants), `asin acos atan` (+ `_d`), `atan2 atan2_d`, `fmod`, `map mapc` (clamped), plus `floor ceil` extensions.
- `log` is base 10; `ln` is natural.
- Variables: `%value%` (calibrated input), `%pvalue%` (previous processed final, 0 initially). System variables like `%c_c2f%` are not supported.
- **Invalid, domain-error, or non-finite results reject the sample** — NaN is never propagated.
- Compilation happens per finalize from the stored string.

`GwEval <idx>,<raw>` exercises calibration + formula with the channel's stored previous value.

## Mirror-and-test rule

The C++ header and `tools/gateway_core_ref.py` are dual implementations. Any engine change must be made in **both**, and tests added to **both**:

- `tools/gateway_unit_tests.cpp` (compiled C++ tests)
- `tools/test_gateway_unit.py` (Python reference tests)

Divergence between the two is treated as a bug even if the firmware compiles.

## Reconciliation

On page load and periodically, the driver reconciles detected sources with stored channels:

- Newly detected sensors are auto-added.
- Suppressed paths in `/gw_dev_disabled.txt` are not re-added (important for bus-scan sources like CHIRP0 that lack a Module/GPIO toggle).
- Because indices can shift during reconciliation, scripts must resolve channels by label or source path from `gw_config.json`.

## Related pages

- [Sync engine](/development/sync-engine/) — what happens to final values after the pipeline.
- [Formulas](/guides/formulas/) — user-facing reference.
- [Analog inputs](/guides/analog/) — user-facing analog guide.
