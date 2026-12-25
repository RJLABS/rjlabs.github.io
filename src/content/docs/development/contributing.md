---
title: Contributing
description: Development workflow, coding conventions, and review checklist for the Chetree OS firmware fork.
---

This page describes how changes are made to the Chetree firmware fork (`c3coreThree`). It complements Tasmota's upstream `CONTRIBUTING.md`.

## Golden rules

1. **Implement → test → build → budget → OTA → validate → commit.** Small fixes still get a regression guard in `tools/test_gateway_driver.py` or the unit tests.
2. **Do not build or OTA proactively** in agent-assisted sessions — build only on explicit request.
3. **Mirror engine changes.** Every change to `tasmota/include/gateway_core.h` must be mirrored in `tools/gateway_core_ref.py` and covered by tests in both `tools/test_gateway_unit.py` and `tools/gateway_unit_tests.cpp`.
4. **Keep the Berry formatter byte-identical to its generated header.** After editing `tasmota/berry/gateway/gw_fmt_thingsboard.be`, update `tasmota/include/gateway_factory_fmt.h` and run `python3 tools/test_gw_fmt_thingsboard.py`.
5. **Never commit `tasmota/user_config_override.h`** — it is local-only and git-ignored (branding and credentials).
6. **Settings stay 4096 B.** Do not grow the settings structure.

## Coding conventions

- Functions `PascalCase`, commands `CmndName()`, drivers `XdrvNN()`, sensors `XsnsNN()`.
- Globals `camelCase`, constants `UPPER_CASE`, files `snake_case`.
- PROGMEM: `const char kName[] PROGMEM = "...";`
- Logging: `AddLog(LOG_LEVEL_INFO, PSTR("Tag: %d"), val);`
- Console responses: `Response_P()`, `ResponseAppend_P()`, `ResponseCmndNumber()`.
- Use `snprintf_P`, never `sprintf`; always wrap format strings in `PSTR()`.

### Format-string and memory pitfalls

- In `WSContentSend_P` strings, use **`%%`** for a literal `%`.
- **No `%llu` / `%lld`** — newlib-nano corrupts 64-bit varargs and crashes (`LoadProhibited`); split into two 32-bit halves.
- Large buffers are heap-allocated once (function-local `static` pointers) or bounded stack ≤ 512 B. No new large globals — the BSS gate is 3300 B and `GwCfg` is 2204 B.
- `ConfigValue` must stay 24 B (`static_assert`).
- Do not put `GwSyncContext` on the stack.

### Arduino `.ino` structure

- The converter hoists function prototypes. Types declared later in the file cannot appear in earlier signatures without an explicit prototype **after** the type definition. Use `void*` + cast (the `GwDevKey` pattern) or add explicit prototypes.

## Feature flags

- Register drivers/sensors via compile-time `#define XDRV_XX` / `XSNS_XX` only; driver and sensor slots max at 128.
- Put new features behind `USE_*` guards (e.g. `USE_GATEWAY`, `USE_CHETREE_DASH`, `USE_FIRMWARE_PROTECTION`).
- New drivers implement `XdrvNN(uint32_t function)` handling at least `FUNC_INIT`, `FUNC_COMMAND`, and `FUNC_JSON_APPEND`.

## WebUI changes

- Update the embedded HTML/JS headers and keep styling consistent with the theme test.
- Validate on device with `~/.platformio/penv/bin/python tools/chrome_device_validate.py` and `python3 tools/test_webui_theme.py`.
- Remember the root `/` is the Chetree dashboard; `/stock` stays unlinked. Keep `/gw` as an alias for `/`.
- CSV download filename must equal the displayed basename (`Content-Disposition: filename=<basename>`).

## Sync changes

- Readers strip `\r` from CRLF files.
- Map CSV/queue columns by header name; never send the header row.
- Advance offsets only after ack; batches are ≤ 8 rows / 2048 B.
- Verify the [sync regression checklist](/development/sync-engine/#regression-checklist-for-sync-changes).

## Commit and PR checklist

- [ ] Change is behind an appropriate `USE_*` guard where needed
- [ ] Regression test added or updated
- [ ] `gateway_core.h` ↔ `gateway_core_ref.py` parity kept
- [ ] Formatter header regenerated and parity test passes
- [ ] Static tests pass
- [ ] Gateway build passes and BSS budget gate passes
- [ ] Device validation performed (OTA + feature check)
- [ ] No credentials, `user_config_override.h`, or `.env` files in the diff

## Related pages

- [Architecture](/development/architecture/)
- [Building firmware](/development/build/)
- [Testing & CI](/development/testing/)
