---
title: Testing & CI
description: Static gates, unit tests, WebUI validators, long-running device tests, and Jenkins jobs for Chetree gateway development.
---

Chetree uses layered tests: fast static and unit gates on every change, a build + budget gate for gateway envs, browser validation of WebUI pages, and long-running hardware tests on the lab gateway.

## Static and unit gates

```bash
python3 tools/test_gateway_driver.py
python3 tools/test_gateway_unit.py
python3 tools/test_webui_theme.py
python3 tools/test_gw_fmt_thingsboard.py
```

| Test | Guards |
| --- | --- |
| `test_gateway_driver.py` | Gateway driver commands, handlers, WebUI wiring regressions |
| `test_gateway_unit.py` | Python mirror of the portable engine (`gateway_core_ref.py`) |
| `gateway_unit_tests.cpp` | C++ unit tests compiled against `gateway_core.h` |
| `test_webui_theme.py` | Embedded WebUI theme/HTML static checks |
| `test_gw_fmt_thingsboard.py` | Formatter purity (no network/endpoints), factory header byte-parity with `gw_fmt_thingsboard.be` |
| `test_gateway_budget.py` | BSS budget from the built ELF: `--env tasmota32s2cdc-gw --require` |

## Build and budget gate

```bash
~/.platformio/penv/bin/platformio run --environment tasmota32s2cdc-gw
python3 tools/test_gateway_budget.py --env tasmota32s2cdc-gw --require
```

The budget gate fails if gateway BSS exceeds **3300 B** (`GW_TOTAL_MAX`).

## Browser validation (WebUI)

Run the Selenium validator with the PlatformIO venv Python (selenium lives there):

```bash
~/.platformio/penv/bin/python tools/chrome_device_validate.py
```

Use it against `/`, `/gwt`, `/gws`, and `/csv` after WebUI changes. Static theme checks are necessary but not sufficient.

## Long-running and device tests

The Jenkins folder `gw-optimize` ports the long tests to the gateway build using shared helpers in `scripts/chetree_test_common.py` (`gw_*` functions):

| Test | What it exercises |
| --- | --- |
| `offline_sync_test.py` | Offline queue drain and ack behavior |
| `outage_test.py` | Network outage buffering and recovery |
| `offline_sync_reboot_test.py` | Queue/ack survival across reboot |
| `senddata_nosd_test.py` | Live send behavior without SD |
| `soak_test.py` | Long-duration stability / memory soak |
| `telemetry_send_test.py` | HTTP inspector test + captured sync send, MQTT to local `:1884` broker, Berry formatter check, optional WireGuard flow |

Inspector capture helpers live in `/home/hermes/jenkins/scripts` (`gw_force_http`, `gw_restore_profiles`).

### WireGuard test flow

`chetree-telemetry-send` with `WG_ENABLED=true` and `WG_CONFIG`:

1. Uploads a `wireguard.conf`.
2. Reboots and connects (Berry failsafe auto-stops on failure).
3. Re-runs sends (telemetry/attributes).
4. Restores the previous config.

`WG_LOCAL_CARVEOUT=true` (default) injects `[Tasmota] Netmask = 255.255.255.0` so LOCAL checks remain reachable. Leave it unticked for full-tunnel public checks, which require server-side NAT/forwarding.

## Jenkins jobs

Jobs are deployed by `scripts/setup_gw_optimize_jobs.py`, which transforms base jobs for:

- Gateway repo path and env `tasmota32s2cdc-gw`
- Results directory `results-gw/`
- OTA staging `ota-gw` on port `8012`
- Per-test `--out` files

Credentials come from `.env` — never print or commit them.

| Job | Scope |
| --- | --- |
| `chetree-ci` | Static tests + build smoke |
| `chetree-gw-dev` | Adds OTA and device validation on the gateway |
| `chetree-telemetry-send` | HTTP/MQTT/Berry telemetry validation, optional WireGuard |

:::warning
Folder isolation is not device isolation. Two device jobs targeting the same gateway must still be serialized manually.
:::

## Device validation workflow

1. Implement the change (behind `USE_*` where appropriate).
2. Add a regression guard to `test_gateway_driver.py`, unit tests, or the Python reference.
3. Build `tasmota32s2cdc-gw` and pass the budget gate.
4. OTA the gateway (verify served bytes first; flush with `GwSync 2`).
5. Poll `Status 2` for a new `BuildDateTime`; check `GwStatus` / `GwSync`.
6. Validate the specific feature (Chrome validator, `/gwj`, inspector capture).
7. Commit once the user confirms.

## Related pages

- [Building firmware](/development/build/) — gates and constraints.
- [Contributing](/development/contributing/) — workflow rules.
