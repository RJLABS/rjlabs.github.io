---
title: Flashing & OTA
description: Flash Chetree OS over USB for the first time, then use safeboot-assisted OTA upgrades safely.
---

## First install (USB)

Use PlatformIO with the gateway environment:

```bash
platformio run --environment tasmota32s2cdc-gw --target upload
```

Then open the serial monitor at 115200 baud if you need to watch the boot log:

```bash
platformio device monitor --baud 115200
```

## OTA upgrades

Chetree keeps Tasmota's **safeboot** recovery flow: the running firmware hands off to the safeboot partition, which downloads the new binary, writes `app0`, and reboots into it.

### 1. Serve the build output

```bash
cd .pio/build/tasmota32s2cdc-gw
python3 -m http.server 18000 --bind 0.0.0.0
```

Verify the served `firmware.bin` matches what you built (for example, compare SHA-256 hashes) before upgrading a device in the field.

### 2. Flush pending offsets (recommended)

Before an upgrade, let the queue flush so acked progress is durable:

```text
GwSync 2
```

### 3. Point the device at the server and start the upgrade

Tasmota console commands over HTTP require a `Referer` header matching the device host (or `SetOption128 1`):

```bash
curl -H 'Referer: http://<device-ip>/' \
  'http://<device-ip>/cm?cmnd=OtaUrl%20http://<host-ip>:18000/firmware.bin'

curl -H 'Referer: http://<device-ip>/' \
  'http://<device-ip>/cm?cmnd=Upgrade%201'
```

### 4. Verify

Poll `Status 2` until `BuildDateTime` changes, then confirm the gateway is healthy:

```text
GwStatus
GwSync
```

## Important notes

- **Safeboot never binds or halts.** It is the recovery binary and deliberately excludes the firmware-protection module. It still carries the Chetree magic signature so it can be identified as legitimate.
- **Formatter survives OTA.** The factory `gw_fmt.be` is only installed on flash when missing, so an operator-uploaded formatter is preserved across upgrades.
- **Uploading a formatter manually?** `/ufsu` writes to whichever filesystem `/ufsd` last selected. Always call `GET /ufsd?dir=0` first to target flash (or pin `dir=0` on download), then reload with `Br load("gw_fmt.be")`.
- **WireGuard failsafe.** Berry scripts that manage WireGuard stop automatically on failure; see [WireGuard VPN](/guides/wireguard/).
- **Legacy Tasmota migration paths still apply.** Do not downgrade across settings-layout changes; see the upstream Tasmota release notes if you are coming from an older build.
