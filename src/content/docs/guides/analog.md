---
title: Analog inputs
description: Configure ADS1115 and internal ESP32 ADC channels in direct-voltage or 4–20 mA current mode, including PGA and MUX rules.
---

Chetree supports analog channels from two kinds of sources:

- **ADS1115** external I²C ADC (single-ended and select differential pairs)
- **Internal ESP32 ADC** pins

Both drivers publish **raw integer counts**. All conversion to engineering units happens in the gateway channel pipeline, so raw values stay visible on `/gwt`.

## Channel modes

The UI offers two analog modes. They are folded into gain/offset by `AnalogModeCalMv` (counts → mV):

| Mode | Conversion | Example |
| --- | --- | --- |
| **Direct voltage** | `counts · mV_per_count → V` | 0–5 V sensor output |
| **Current 4–20 mA** | `counts · mV_per_count / shunt → mA` | 4–20 mA transmitter with a shunt resistor |

The channel's calibration is dynamic: changing the **shunt** value on the Edit card updates the submitted calibration immediately. The shunt is stored in JSON as `sh` and defaults to **200 Ω**.

### Choosing a shunt

The ESP32 ADC saturates at about **3.3 V**. At 200 Ω, a full-scale 20 mA loop produces `0.020 A × 200 Ω = 4.0 V`, which **clips**. For a 20 mA loop on the internal ADC, use a **120 Ω** shunt (`0.020 × 120 = 2.4 V`) or switch to an ADS1115 with a suitable PGA range. The UI warns when the selected shunt/mode combination exceeds the ADC range.

## ADS1115 specifics

### PGA is a hardware setting

The ADS1115 programmable gain amplifier is a **chip-wide hardware register**, not a per-channel software multiplier.

- The PGA dropdown (ADS1115 channels only) encodes the gain code in **`sourceIndex` bits 4–6**, while leaf/channel bits live in bits 0–1.
- Saving a PGA choice **applies it to every channel on that chip** (each channel keeps its own mode, shunt, MUX, and formula) **and sets the xsns_12 driver range** (`ads1115_range = ads1115_ranges[pga]`).
- The range is re-applied on every save and every sample tick.

Without the hardware write, raw counts would stay put while processed values drifted — that was a real bug, now covered by tests. You can also set the range from the console:

```text
ADS1115 S<range>
```

### MUX selection

The MUX dropdown binds snapshot leaves:

| MUX option | Bound leaf |
| --- | --- |
| Single-ended A0, A1, A2, A3 | A0, A1, A2, A3 |
| Differential pair 0-1 | A0 |
| Differential pair 2-3 | A1 |

Cross pairs (0-3 and 1-3) are rendered **disabled** in the UI and are rejected on save. They are a phase-2 direct-read feature and not built yet — do not attempt to configure them by editing JSON.

## Voltage per count

- **ADS1115** — LSB size depends on the selected PGA range. The gateway core exposes the per-range conversion via `Ads1115MvPerCount`.
- **ESP32 ADC** — publishes counts normalized to `3300 / 4095` mV per count.

## Worked example: 4–20 mA pressure transmitter

1. Wire the transmitter across a **120 Ω** shunt to an ADS1115 input (A0/A1) or ESP32 ADC pin.
2. On `/gwt`, edit the channel and choose **Current 4–20 mA**.
3. Set the shunt to **120** Ω.
4. Confirm the Raw value rises with loop current and stays below full scale at 20 mA.
5. Add a formula to map mA to engineering units, for example:
   `(%value% - 4) / 16 * 100` → 0–100 % of range.

## Next steps

- [Formulas](/guides/formulas/) — scale mA or volts into engineering units.
- [Devices & channels](/guides/devices/) — labels, flags, and raw vs. processed values.
