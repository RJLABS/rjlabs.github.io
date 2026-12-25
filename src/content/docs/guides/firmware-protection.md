---
title: Firmware protection
description: Chip-bound firmware, the embedded Chetree magic signature, tamper counting, and what safeboot deliberately does not do.
---

Chetree's firmware protection (`xdrv_99_firmware_protection.ino`, `USE_FIRMWARE_PROTECTION`) deters cloning and running non-Chetree firmware on a bound device. It is a deterrent plus detection layer, not read-out protection.

## Firmware legitimacy

Every Chetree firmware build embeds a 9-byte magic pattern at compile time:

```c
static const uint8_t kChetreeMagic[] = {
  'C', 'H', 'E', 'T', 'R', 'E', 'E', 0x01, 0xA5
};
```

It is marked `__attribute__((used))` so the linker never strips it, and it sits **outside** the `USE_FIRMWARE_PROTECTION` guard so it appears in **all** builds — including safeboot.

On boot, the protection driver scans firmware flash for the magic pattern. Finding it proves the running/available firmware is a legitimate Chetree build, and any Chetree firmware can verify the legitimacy of the other partition.

## Binding a device to a chip

Protection binds compiled firmware to a specific ESP32 or ESP8266 chip. Binding and unbinding use the JagaTerus mechanism:

- **Bind** associates the firmware with this chip's identity.
- **Unbind** is intentionally restricted: it requires the **raw chip ID**, not just a derived or displayed value.

Once bound:

- The firmware operates only on that specific chip.
- The binary can still be read out of flash, but re-flashing it on a clone chip will not produce a working device.

## Tamper counting

- `TamperCount` tracks consecutive check failures.
- If non-Chetree firmware is flashed onto a bound device, the magic check fails on boot, the tamper counter increments, and the device **halts after 3 boots**.
- This also detects offline attempts to run non-Chetree firmware.

:::warning
Once bound, a device is locked to that chip by design. Plan your bind policy (factory vs. field) before enabling it on production units.
:::

## What safeboot does and does not do

| Behavior | Normal firmware | Safeboot recovery |
| --- | --- | --- |
| Carries Chetree magic signature | ✅ | ✅ |
| Can identify other partitions as Chetree | ✅ | ✅ |
| Binding / halt protection module | ✅ (when enabled) | ❌ deliberately excluded |

Safeboot is the OTA recovery binary and **must never lock**. It never binds or halts, but it still carries the signature so it is identifiable as legitimate Chetree firmware.

## JSON fields

The protection driver reports status fields in its driver JSON, including:

- `Legitimate` — `true` if the Chetree magic pattern was found in firmware flash
- `TamperCount` — consecutive check failures

## Verification checklist

- [ ] Flash a Chetree build → magic found → device runs
- [ ] Bind a device, then reflash the same build → still runs on that chip
- [ ] Flash non-Chetree firmware to a bound device → magic fails → halt after 3 boots
- [ ] Recover through safeboot OTA → safeboot stays unlocked, upgraded image runs

## Next steps

- [Flashing & OTA](/getting-started/flashing/) — safeboot upgrade procedure.
- [Architecture](/development/architecture/) — where the protection driver and magic live in the source tree.
