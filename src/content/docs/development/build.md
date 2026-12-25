---
title: Building firmware
description: PlatformIO environments, build gates, memory budget, and coding constraints for Chetree OS firmware.
---

## Environment

The reference gateway target is the ESP32-S2 CDC build with gateway features enabled:

```bash
~/.platformio/penv/bin/platformio run --environment tasmota32s2cdc-gw
```

| Item | Value |
| --- | --- |
| Base | Tasmota 15.4.0.4 fork |
| Env | `tasmota32s2cdc-gw` (`USE_GATEWAY=1`) |
| Settings size | 4096 B (must not grow) |
| BSS budget | `GW_TOTAL_MAX = 3300 B` (ELF `nm` measurement) |
| Reference device | `192.168.196.176` (lab gateway) |

Standard non-gateway Tasmota envs such as `tasmota`, `tasmota32`, and `tasmota32c3` should still build; gateway code is guarded by `USE_GATEWAY` and related flags.

## Local configuration

- `tasmota/user_config_override.h` is **git-ignored** and carries local branding/credentials (`chetree_branding.h`, `chetree_credentials.h`). Never commit it.
- Keep `TASMOTA_SETTINGS_SIZE` / settings layout at 4096 bytes.
- Prefer compile-time flags (`USE_*`) over runtime toggles for new modules.

## Gate sequence

Run the static gates after any change; run the budget gate after a gateway build:

```bash
# Static + unit gates
python3 tools/test_gateway_driver.py
python3 tools/test_gateway_unit.py
python3 tools/test_webui_theme.py
python3 tools/test_gw_fmt_thingsboard.py

# After building the gateway env: BSS budget gate
python3 tools/test_gateway_budget.py --env tasmota32s2cdc-gw --require
```

The full CI smoke job runs static tests plus the build. Device jobs add OTA and validation on hardware.

## Embedded C++ constraints

These are hard-won rules — violating them has caused real device crashes:

### Format strings

- Wrap every format string in `PSTR()`.
- Inside `WSContentSend_P` format strings, write **`%%` for a literal `%`**. A single `%` is consumed as a conversion specifier and corrupts the displayed text (e.g. `%%value%%` in help text).
- **Never use `%llu` / `%lld`.** newlib-nano's varargs handling corrupts 64-bit values and triggers `LoadProhibited` exceptions. Format 64-bit values as two 32-bit halves instead.

### Memory

- `ConfigValue` is exactly 24 bytes (`static_assert` enforced); `GwCfg` stays 2204 bytes.
- No new large globals. Use heap allocations performed once (function-local `static` pointers) or bounded stack ≤ 512 B.
- Do not put `GwSyncContext` or other pointer-owning structs on the stack.

### Arduino `.ino` quirks

- The `.ino` preprocessor hoists prototypes; a type defined later in the file must not appear in an earlier signature without an explicit prototype placed after the type definition. Use `void*` + cast (the `GwDevKey` pattern) or add the prototype.

### WebUI embedding

- Large HTML/JS bodies live in headers such as `http_chetree_common.h`, `http_chetree_dash.h`, and `http_chetree_devices.h`.
- PSTR format rules apply to `WSContentSend_P` strings — test rendered pages with `tools/test_webui_theme.py` and the Selenium validator.

## Formatter regeneration

`tasmota/include/gateway_factory_fmt.h` is a generated raw-string copy of `tasmota/berry/gateway/gw_fmt_thingsboard.be`. After editing the Berry file, regenerate the header and verify parity:

```bash
python3 tools/test_gw_fmt_thingsboard.py
```

If the header is stale, the test fails.

## OTA staging

For local OTA testing, serve `.pio/build/tasmota32s2cdc-gw` and point the device's `OtaUrl` at `firmware.bin`; see [Flashing & OTA](/getting-started/flashing/). CI stages OTA binaries on the `ota-gw` endpoint (`:8012`) for device jobs.

## Workflow convention

In agent-assisted development, **do not build or OTA proactively** — run them only when explicitly requested. When you do build, follow the sequence: implement → static tests → build `-gw` → BSS budget → OTA → device validation → commit.
