---
title: WireGuard VPN
description: Reach private ThingsBoard servers from a Chetree gateway over WireGuard — including split-tunnel routing caveats.
---

Chetree gateway builds can run a WireGuard client managed by a Berry script so field devices can reach a private ThingsBoard server or MQTT broker.

## How it works

- A `wireguard.conf` is uploaded to the device, the device reboots (or reconnects), and the Berry script brings the tunnel up.
- If the tunnel fails or the configuration is invalid, the Berry failsafe **automatically stops** the WireGuard script so the device stays reachable on the local network.
- In CI, the `chetree-telemetry-send` job can run with `WG_ENABLED=true` and `WG_CONFIG` to upload a test config, reboot, verify the tunnel, re-run telemetry sends, and restore the previous config.

## The routing trap: full tunnel vs. split tunnel

The firmware default for the peer is `Netmask = 0.0.0.0`. That installs a default route that sends **every non-Wi-Fi destination** into the tunnel.

Consequences:

- `AllowedIPs` carve-outs **cannot** keep LAN endpoints reachable — traffic is matched by the route, and misses are dropped inside the tunnel with no fallback.
- After the tunnel comes up, the local device IP, local ThingsBoard test endpoints, and LAN inspectors may become unreachable.

### Split tunnel (recommended for local telemetry)

Set:

```ini
[Peer]
AllowedIPs = 10.8.0.0/24        # your remote ThingsBoard/MQTT subnet
```

and in the `[Interface]`/route settings used by the Berry script:

```ini
Netmask = 255.255.255.0         # keep LAN destinations out of the tunnel
```

This keeps local endpoints reachable while remote traffic flows through WireGuard. The CI job's `WG_LOCAL_CARVEOUT=true` (the default) injects this `[Tasmota] Netmask = 255.255.255.0` setting so LOCAL checks keep working.

### Full tunnel

If you untick the CI carve-out or intentionally run a full tunnel:

- Remote public checks require **server-side NAT/forwarding** so replies can return through the tunnel.
- Expect local LAN access to the device to break unless routed around on the server.

## Configuration checklist

1. Confirm the tunnel endpoint hostname/IP is reachable from the device's Wi-Fi network.
2. Verify keys and peer public key.
3. Choose split tunnel unless you have server-side NAT for a full tunnel.
4. After reboot, re-test telemetry with the **Test** button on `/gws`.
5. If the tunnel is up but telemetry fails, check that ThingsBoard's host resolves to an address inside `AllowedIPs`.

:::caution
Treat `wireguard.conf` as a secret. Use CI credentials or environment variables; never commit configs or keys to the documentation or firmware repository.
:::

## Next steps

- [ThingsBoard integration](/guides/thingsboard/) — endpoint configuration and troubleshooting.
- [Testing & CI](/development/testing/) — how the telemetry job exercises WireGuard.
