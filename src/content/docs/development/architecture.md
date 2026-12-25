---
title: Architecture
description: Repository map and runtime architecture of Chetree OS — gateway driver, portable core, Berry formatter, WebUI, and protection modules.
---

Chetree OS is a fork of **Tasmota 15.4.x** under active development on the `feat/optimize_modbus` branch. Gateway functionality is layered so that most logic stays portable and testable outside Arduino.

## Repository map

| Area | Location | Responsibility |
| --- | --- | --- |
| Gateway driver | `tasmota/tasmota_xdrv_driver/xdrv_89_gateway.ino` | Commands (`GwStatus`, `GwEnable`, `GwConfig`, `GwValues`, `GwEval`, `GwSync`, `GwSample`, `GwCsv`), JSON `/gwj`, WebUI pages `/gw`, `/gwt`, `/gws`, `/csv`, `/cs` |
| Portable engine | `tasmota/include/gateway_core.h` | Pure C++ channel pipeline, formulas, calibration, sync batching — **no Arduino dependencies** |
| Engine reference + tests | `tools/gateway_core_ref.py`, `tools/test_gateway_unit.py`, `tools/gateway_unit_tests.cpp` | Python mirror of the engine plus unit tests on both implementations |
| Berry formatter | `tasmota/berry/gateway/gw_fmt_thingsboard.be` | Factory `gw_format(row, profile, header)` payload shaper |
| Formatter factory copy | `tasmota/include/gateway_factory_fmt.h` | Raw-string copy of the Berry file — byte-identical, installed to flash only when `/gw_fmt.be` is missing |
| WebUI shell | `tasmota/tasmota_xdrv_driver/xdrv_01_9_webserver.ino` | Sidebar links and root-page interception for the gateway dashboard |
| Dashboard pages | `tasmota/http_chetree_dash.h`, `http_chetree_devices.h`, `http_chetree_common.h` | Embedded HTML/JS for `/` and `/dv`-style pages |
| Firmware protection | `tasmota/tasmota_xdrv_driver/xdrv_99_firmware_protection.ino` | Chetree magic signature, chip binding, tamper counting |
| Telemetry driver | `tasmota/tasmota_xdrv_driver/xdrv_98_thingsboard.ino` | Validated ThingsBoard telemetry transport path |
| Modbus bridge | `tasmota/tasmota_xdrv_driver/xdrv_63_modbus_bridge.ino` | Modbus RTU/TCP bridge and `ModbusLast` |
| Analog driver | `xsns_12` ADS1115 driver | Publishes raw int16 counts and chip-wide PGA range |
| WebUI validators | `tools/test_webui_theme.py`, `tools/test_gateway_driver.py`, `tools/test_gw_fmt_thingsboard.py` | Static regression guards for UI, driver, and formatter |
| Browser validator | `tools/chrome_device_validate.py` | Selenium-based device page validation (run with PlatformIO venv Python) |

## Layering

```text
┌──────────────────────────────────────────────────────────────────────┐
│  WebUI (/gwt /gws /csv)      Console (Gw*)      HTTP JSON (/gwj)     │
├──────────────────────────────────────────────────────────────────────┤
│  xdrv_89_gateway.ino   — acquisition loop, channel reconcile,       │
│                           WebUI handlers, sync step orchestration    │
├───────────────────────────────┬──────────────────────────────────────┤
│  gateway_core.h (portable)    │  Berry runtime                       │
│  bind → calibrate → formula   │  gw_fmt.be (payload shaping)         │
│  batch builder, sync step     │  attributes split in C               │
├───────────────────────────────┴──────────────────────────────────────┤
│  Storage: SD CSV log · SD queue · flash /ack.json · gw_config.json  │
├──────────────────────────────────────────────────────────────────────┤
│  Tasmota core: drivers, sensors, Wi-Fi, MQTT, WebServer, OTA         │
└──────────────────────────────────────────────────────────────────────┘
```

### Why a portable core?

`gateway_core.h` deliberately avoids Arduino headers so the channel pipeline and sync decisions can be compiled and tested on a host machine. **Every change to `gateway_core.h` must be mirrored in `tools/gateway_core_ref.py` and covered in both `tools/test_gateway_unit.py` and `tools/gateway_unit_tests.cpp`.** Keep the C++ header and the Python reference behaviorally identical.

## Module registration

Modules register at compile time only via `#define XDRV_XX` / `XSNS_XX`:

| Type | Directory | Prefix | Max |
| --- | --- | --- | --- |
| Drivers | `tasmota/tasmota_xdrv_driver/` | `xdrv_XX` | 128 |
| Sensors | `tasmota/tasmota_xsns_sensor/` | `xsns_XX` | 128 |
| Energy | `tasmota/tasmota_xnrg_energy/` | `xnrg_XX` | 32 |

A driver implements `bool XdrvNN(uint32_t function)` switching on `FUNC_*` callbacks such as `FUNC_INIT`, `FUNC_ACTIVE`, `FUNC_LOOP`, `FUNC_COMMAND`, `FUNC_JSON_APPEND`, `FUNC_SAVE_SETTINGS`, and the fork's `FUNC_MQTT_TELE_PUBLISH`.

## Compile-time feature flags

| Flag | Effect |
| --- | --- |
| `USE_GATEWAY` | Enables the gateway driver and pages |
| `USE_CHETREE_DASH` | Enables the Chetree dashboard at `/` (root intercept) |
| `USE_FIRMWARE_PROTECTION` | Enables binding/tamper handling in `xdrv_99` (the magic signature is always built) |

Feature work should sit behind a `USE_*` guard so stock Tasmota builds keep compiling and behaving normally. `tasmota/user_config_override.h` holds local branding/credentials, is **git-ignored**, and must never be committed.

## Memory discipline

The gateway runs on an ESP32-S2 with tight BSS headroom, so the codebase enforces hard limits:

- **BSS budget gate:** `python3 tools/test_gateway_budget.py --env tasmota32s2cdc-gw --require` — total ≤ **3300 B**, measured from the ELF via `nm`.
- `GwCfg` stays at **2204 B**; `ConfigValue` must remain **24 B** (enforced with `static_assert`).
- **No new globals for large buffers.** Allocate large scratch (headers, row tables, file tables, sync context, cutover state) on the heap once via `malloc`/`calloc` or function-local `static` pointers.
- **Bounded stack:** keep stack buffers ≤ 512 B. A stack-allocated `GwSyncContext` that hands heap pointers to the engine is a bug — make it a function-local `static`.
- `.ino` prototype hoisting: types defined later in a file must not appear in earlier function signatures without an explicit prototype after the type definition. Prefer `void*` + cast (see `GwDevKey`) or add explicit prototypes.

## Related pages

- [Gateway engine](/development/gateway-engine/) — channel pipeline and formula engine internals.
- [Sync engine](/development/sync-engine/) — queue, acks, batching, and retention.
- [Building firmware](/development/build/) — PlatformIO environments and static gates.
- [Testing & CI](/development/testing/) — test suites and Jenkins jobs.
