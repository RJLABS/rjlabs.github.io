---
title: Telemetry formatting
description: Shape ThingsBoard payloads with the pure Berry formatter, emit system attributes separately, and upload scripts safely.
---

Telemetry payloads are shaped by a **Berry formatter** on the device. The C layer owns endpoints and transport; the Berry script owns payload structure.

## The contract

```berry
gw_format(row, profile, header) -> payload string
```

| Argument | Meaning |
| --- | --- |
| `row` | Current channel values for the sample/queue row |
| `profile` | Destination profile name/metadata from the gateway config |
| `header` | Column labels for the row |

Return value is the payload **string** to send. If it returns a non-JSON payload, single-row send semantics are preserved; JSON-object payloads can batch into arrays of up to 8 rows / 2048 bytes.

### Pure shaping only

The script must not perform network I/O or embed endpoints. Endpoints and URLs live in C profiles. This separation is enforced by `tools/test_gw_fmt_thingsboard.py`.

### Files and OTA behavior

- Source of truth: `tasmota/berry/gateway/gw_fmt_thingsboard.be`
- Generated raw-string copy: `tasmota/include/gateway_factory_fmt.h` — must stay **byte-identical** to the source, enforced by the test above.
- The factory formatter is installed to `/gw_fmt.be` on flash **only when missing**. Operator-uploaded formatters therefore survive OTA.
- After uploading a new formatter, reload it on the console:

```text
Br load("gw_fmt.be")
```

## System info attributes

At the top of `gw_fmt.be` is a system-info settings block:

```berry
GW_SYSINFO_RSSI = true
GW_SYSINFO_UPTIME = true
GW_SYSINFO_HEAP = true
```

When enabled, the formatter reads:

| Value | Source |
| --- | --- |
| RSSI | `tasmota.wifi()['rssi']` |
| Uptime | `tasmota.millis() / 1000` |
| Free heap | `tasmota.get_free_heap()` |

Readings are cached for **60 seconds**. System info is emitted as a **top-level `attributes` object** and must be the **last member** of the JSON payload.

### Transport split in C

After a telemetry ack, `GwSplitAttributes` strips the `attributes` member from the telemetry payload and posts the flat object separately:

- **HTTP:** derived `…/attributes` endpoint
- **MQTT:** derived attributes topic

This mirrors how ThingsBoard client attributes like `serialNumber` are published. If the attributes member is absent or malformed, the payload is sent unchanged.

## Example payload

Telemetry body (batch of one shown):

```json
{
  "ts": 1735120800,
  "temperature": 27.4,
  "voltage": 12.08,
  "rssi": -61
}
```

Attributes object, sent separately after the telemetry ack:

```json
{
  "rssi": -61,
  "uptime": 18423,
  "heap": 128400
}
```

## Uploading a formatter safely

The `/ufsu` upload handler writes to **whichever filesystem `/ufsd` last selected**. A silent upload to SD leaves the old flash formatter active.

1. Select flash first: `GET /ufsd?dir=0`
2. Upload with form field name `ufsu`
3. Reload: `Br load("gw_fmt.be")`
4. Send a test telemetry batch from `/gws` and verify the payload with your HTTP inspector or MQTT subscriber.

## Next steps

- [ThingsBoard integration](/guides/thingsboard/) — endpoints, topics, and verification.
- [Sync & offline queue](/guides/sync/) — batching and ack behavior.
- [Testing & CI](/development/testing/) — formatter parity and telemetry tests.
