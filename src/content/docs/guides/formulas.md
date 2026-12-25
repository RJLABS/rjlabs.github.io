---
title: Formulas
description: The EasyFormula-compatible expression language for per-channel post-processing in Chetree OS.
---

Each channel can carry a formula that transforms its calibrated value before it becomes the **processed final**. The grammar aligns with ESPEasy's `Rules_calculate` expression evaluator.

## Inputs

| Variable | Meaning |
| --- | --- |
| `%value%` | The calibrated input for this sample |
| `%pvalue%` | The previous processed final for this channel (0 on the first sample) |

System variables such as `%c_c2f%` are **not** supported. Write the conversion explicitly instead, e.g. `%value% * 9 / 5 + 32`.

## Operators

| Operator | Notes |
| --- | --- |
| `+` `-` `*` `/` | Standard arithmetic |
| `%` | Integer modulo of the **rounded** operands |
| `^` | Power — **left-associative** (`2^3^2` = `(2^3)^2` = 64) |
| `!` | Factorial |
| `(...)` | Grouping |

## Functions

| Group | Functions |
| --- | --- |
| Basic | `abs`, `sq`, `sqrt`, `exp`, `round`, `floor`, `ceil` |
| Logarithms | `log` (base 10), `ln` (natural) |
| Trigonometry | `sin`, `cos`, `tan`, plus degree variants `sin_d`, `cos_d`, `tan_d` |
| Inverse trig | `asin`, `acos`, `atan`, plus `asin_d`, `acos_d`, `atan_d` |
| Two-argument | `atan2`, `atan2_d`, `fmod` |
| Mapping | `map`, `mapc` (clamped) |

`floor` and `ceil` are kept as Chetree extensions beyond the ESPEasy function set.

## Evaluation rules

- The stored formula string is compiled **per finalize** — there is no cached AST to invalidate, and edits take effect on the next sample.
- **Invalid expressions, domain errors, and non-finite results reject the sample.** A NaN or infinity is never propagated to a channel, CSV row, or telemetry payload.
- Division by zero and similar domain violations behave as rejections, not as silent zeros.
- Integer modulo (`%`) and `^` follow the rounding/associativity rules above; test formulas with `GwEval` before deploying.

## Examples

| Goal | Formula |
| --- | --- |
| 4–20 mA → 0–100 % | `(%value% - 4) / 16 * 100` |
| Celsius → Fahrenheit | `%value% * 9 / 5 + 32` |
| Linear scale with offset | `%value% * 1.25 + 0.5` (or use channel calibration) |
| Modulo on a rounded count | `%value% % 10` |
| Clamp a range | `mapc(%value%, 0, 100, 0, 50)` |
| Square root for a flow differential | `sqrt(abs(%value%))` |

## Testing formulas

Use `GwEval` on the console to run calibration + formula for a raw input using the channel's stored previous value:

```text
GwEval <idx>,<raw>
```

For example, if channel 2 is in 4–20 mA mode and `GwEval 2,24000` yields `-37.5` when you expect `0`, check the mode, shunt, and whether `%value%` is already in mA rather than volts.

:::tip
Identify channels by label from `gw_config.json` before calling `GwEval` — numeric indices shift as devices are auto-added or reconciled.
:::

## Next steps

- [Devices & channels](/guides/devices/) — where formulas attach and how raw/processed are displayed.
- [Analog inputs](/guides/analog/) — the calibrated input that feeds `%value%`.
- [Telemetry formatting](/guides/telemetry/) — how finals are shaped for delivery.
