---
title: ThingsBoard integration
description: Point Chetree gateway telemetry and attributes at ThingsBoard over HTTP or MQTT, and verify delivery end to end.
---

Chetree's telemetry path is designed around ThingsBoard's device API: telemetry posts for time-series values and separate attribute posts for slowly changing device metadata.

## 1. Create the device in ThingsBoard

In your ThingsBoard instance:

1. Create (or reuse) a device for each gateway.
2. Copy the device **access token**.
3. Optionally set the device's server-side attributes the formatter may reference (for example `serialNumber`).

## 2. Add a destination profile on `/gws`

Open the **Sync** page and add a destination:

| Transport | What to configure |
| --- | --- |
| **HTTP** | Base URL of your ThingsBoard instance, device token, profile name |
| **MQTT** | Broker host/port, credentials, telemetry topic, attributes topic |

The profile name is part of the ack record (`position,base-file-name,profile-name`), so use stable, descriptive names like `tb-prod-http`.

Endpoints and URLs are stored in **C profiles**, not in the Berry script. The script only shapes payloads (see [Telemetry formatting](/guides/telemetry/)).

## 3. Telemetry and attributes endpoints

For each send, the formatter produces a JSON payload that may include a top-level `attributes` member as its last key. After the telemetry request is acked, C code strips that member and publishes the flat object to the derived endpoint/topic:

| Data | HTTP | MQTT |
| --- | --- | --- |
| Telemetry | Profile telemetry endpoint | Telemetry topic |
| Attributes | Derived `…/attributes` endpoint | Attributes topic |

The split happens **after** the telemetry ack, matching ThingsBoard's client-attribute publish style.

## 4. Verify delivery

1. Use the **Test** button on `/gws` to send a captured sync row immediately.
2. Check the **Offline queue** diagnostics at the bottom of `/gws`: SD state, queued files, pending bytes, last HTTP result, drops.
3. Confirm telemetry appears under the device's **Latest telemetry** in ThingsBoard.
4. Confirm attributes appear under **Attributes** (client-side or shared, depending on your TB version/config).

## Troubleshooting

| Symptom | Likely cause / fix |
| --- | --- |
| **HTTP 403** | Bad/revoked token or device access policy. Verify with the Test button or an HTTP inspector before debugging firmware backoff. |
| Telemetry arrives but no attributes | Formatter returned no `attributes` object, is malformed, or is missing keys; check `gw_fmt.be` and reload it |
| Attributes arrive on the wrong endpoint | Confirm your ThingsBoard version expects the derived `…/attributes` path/topic; check the C profile |
| Payload has the old shape after editing | The Berry script wasn't reloaded (`Br load("gw_fmt.be")`) or upload landed on SD instead of flash (`GET /ufsd?dir=0` first) |
| Duplicate rows in ThingsBoard | Expected under at-least-once retries — deduplicate by timestamp or use a TB rule chain |
| Queue stuck after a 4xx | A deliberate **Skip** on non-2xx 4xx advances the offset; investigate the rejected rows first |

## MQTT notes

- Use the local broker or your production broker; the test suite exercises MQTT against a local `:1884` broker.
- Credentials/topics belong in the Sync profile, not in `gw_fmt.be`.
- If the broker is unreachable, batches stay queued and retry whole.

## Running through WireGuard?

If your ThingsBoard server is only reachable through a tunnel, see [WireGuard VPN](/guides/wireguard/) before debugging application-level errors — routing issues often look like timeouts.

## Next steps

- [Telemetry formatting](/guides/telemetry/) — exact payload and attribute contract.
- [Sync & offline queue](/guides/sync/) — delivery guarantees and diagnostics.
- [WireGuard VPN](/guides/wireguard/) — private-network routing.
