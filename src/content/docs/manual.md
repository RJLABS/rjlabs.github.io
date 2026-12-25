---
title: Chetree-GW OS Manual
description: End-user manual for Chetree-GW OS — how to set up the gateway and a guided tour of every menu with screenshots.
---

**Chetree-GW OS** is the web-based operating system that runs on your Chetree gateway. This manual is written for end users and field technicians. It shows how to set up the gateway and explains every menu on the device WebUI.

:::note
Screenshots in this manual were taken from a live gateway named **c3core3** (firmware 15.4.0.4, IP `192.168.196.165`). Device names, IP addresses, sensor values, and files will be different on your unit.
:::

## 1. Before you begin

| You need | Why |
| --- | --- |
| Chetree gateway, powered on | Runs Chetree-GW OS and hosts the WebUI |
| PC, laptop, or phone with a modern browser | Chrome, Edge, Firefox, or Safari |
| Wi-Fi network (2.4 GHz) | The gateway connects to your router over Wi-Fi |
| microSD card (optional) | Required for CSV logging and the offline telemetry queue |
| Server details (optional) | HTTP URL or MQTT topic from your ThingsBoard / telemetry server |
| Modbus sensor details (optional) | Slave address, function code, and register address |

## 2. Setup

Follow these steps in order for a new or newly installed gateway.

### Step 1 — Power and connect

1. Connect the gateway to its power source and wait about 30 seconds for it to start.
2. Connect your PC or phone to the **same Wi-Fi network** as the gateway.

### Step 2 — Open the gateway WebUI

1. Find the gateway's IP address from your router's client list, or use the hostname shown on the **Info** page.
2. Open a browser and go to `http://<gateway-ip>/` (for example `http://192.168.196.165/`).
3. The **Dashboard** opens. If a Web Admin Password has been set, enter it when prompted.

### Step 3 — Configure Wi-Fi

You can set the Wi-Fi parameters in two ways: from the WebUI when the gateway is already reachable, or in **AP mode** using the GPIO0 push button.

#### Option A — Using AP mode (GPIO0 button)

Use this method for first-time setup or when the gateway is not connected to your Wi-Fi network yet.

1. Make sure the gateway is powered on.
2. Press the **GPIO0 push button 6 times**.
3. The gateway enters **AP mode** and broadcasts a Wi-Fi access point named **`chetree_xxx`** (for example `chetree_DA98`).
4. On your phone or laptop, connect to the **`chetree_xxx`** Wi-Fi network.
5. Open the gateway WebUI in your browser (in AP mode the default address is usually `http://192.168.4.1/`).
6. Open **Config → WiFi**, enter your Wi-Fi parameters, and click **Save**.
7. Reconnect your phone or laptop to your normal Wi-Fi network, then open the gateway at its new IP address.

#### Option B — From the WebUI (gateway already on the network)

From the sidebar, open **Config**, then click **WiFi**.

[![Config WiFi page](/images/manual/config-wifi.png)](/images/manual/config-wifi.png)

1. Pick your Wi-Fi network from the scanned list, or type its name.
2. Enter the **WiFi Password**.
3. Optionally enter a **WiFi Network 2** as a backup network.
4. Set a **Hostname** (for example `chetree_%04X`) so the device is easy to find on the network.
5. Click **Save**. The gateway reconnects to Wi-Fi. If its IP address changes, open the new address in your browser.

### Step 4 — Set device identity and security (optional)

Open **Config → Other**.

[![Config Other page](/images/manual/config-other.png)](/images/manual/config-other.png)

| Setting | What to do |
| --- | --- |
| **Device Name** | Give the gateway a clear name, for example its installation site |
| **Friendly Name 1** | Friendly label shown in the interface |
| **Web Admin Password** | Set a password to protect the WebUI |
| **HTTP API enable** | Turn on only if another system needs to send HTTP commands |
| **MQTT enable** | Turn on if the gateway publishes to an MQTT broker |

Click **Save** when finished.

### Step 5 — Check the Dashboard

Open **Dashboard**. Make sure the system card shows the expected Wi-Fi network, IP address, telemetry status, and **Gateway: config loaded**. See [Dashboard](#dashboard) for details.

### Step 6 — Add devices and channels

Open **Devices** and confirm your sensor channels are listed with valid **Raw** and **Processed** values. If you use Modbus, add the register first, then set the polling interval and the **CSV** / **Send** options. See [Devices](#devices) for details.

### Step 7 — Connect telemetry sync

Open **Sync**, enable sync, add your HTTP or MQTT destination, and click **Test** to check the connection. See [Sync](#sync) for details.

### Step 8 — Enable CSV logging (optional)

Insert a microSD card, open **CSV Storage**, enable logging, set the write interval and retention, and click **Save CSV config**. See [CSV Storage](#csv-storage) for details.

### Step 9 — Save a configuration backup

Open **Config → Backup** to download the current configuration file. Keep it in a safe place — you can restore it from **Config → Restore** after a reset or replacement unit.

## 3. Menu guide

The sidebar is divided into **NAVIGATE** and **SYSTEM**. The table below lists every menu.

| Group | Menu | Page | Purpose |
| --- | --- | --- | --- |
| Navigate | Dashboard | `/` | Live overview of devices, system, telemetry, and timers |
| Navigate | Devices | `/gwt` | Channels, Modbus registers, polling interval, CSV/Send flags |
| Navigate | Sync | `/gws` | Telemetry destinations and offline queue status |
| Navigate | Console | `/cs` | Live log and command console |
| Navigate | Info | `/in` | Firmware, network, and memory information |
| Navigate | CSV Storage | `/csv` | SD card, CSV logging settings, and log files |
| System | Config | `/cn` | Wi-Fi, MQTT, module, timers, backup, and reset |
| System | Upgrade | `/up` | Firmware update by URL or file upload |
| System | Tools | `/mn` | Console, Berry, extensions, file manager, GPIO viewer |
| System | Restart | — | Reboot the gateway |

### Dashboard

[![Dashboard](/images/manual/dashboard.png)](/images/manual/dashboard.png)

The Dashboard is the first page you see after opening the gateway. It has four cards:

- **Devices** — channel names, unit, last sent value, and how long ago it was received.
- **Actuator** — relay/actuator status. On a gateway without relays it shows *No relays configured*.
- **System** — Wi-Fi signal, IP address, uptime, free heap, telemetry status, server and last send, sync state, CSV log status, and gateway status. Use this card for a quick health check.
- **Timer** — active timer rules, with a shortcut to **Configure timers**.

### Devices

[![Devices](/images/manual/devices.png)](/images/manual/devices.png)

Use **Devices** to manage what the gateway measures and how each value is handled.

| Control | What it does |
| --- | --- |
| **Interval (s)** + **Set interval** | Sets how often all devices are polled |
| **CSV none / Send none** | Quick toggles to clear CSV or Send flags for all channels |
| **Raw** | Value straight from the sensor (for example analog counts) |
| **Processed** | Final value after calibration and formula — this is what gets sent and logged |
| **CSV / Send** checkboxes | Choose which channels are written to the CSV log and/or telemetry |
| **Edit** | Opens the channel configuration form |
| **Remove** | Removes the channel from the device list |
| **Read now** (Modbus register) | Reads a Modbus register immediately |
| **Add Modbus register** | Adds a new Modbus register and channel |

#### Editing a channel

Click **Edit** on a channel row to open **Channel configuration**.

[![Channel configuration](/images/manual/devices-edit-channel.png)](/images/manual/devices-edit-channel.png)

You can change:

- **Device name** and **Custom label** (the name used in CSV files and telemetry)
- **Unit**, **Decimals**, **Show on dashboard**, **CSV row**, and **Send**
- **Formula** — optional scaling or conversion, for example `%value%*2+10`
- **Analog input mode** — *Direct voltage*, *Current 4-20 mA*, or *Manual*; plus the **Shunt resistor (ohm)**

Click **Save** to apply the changes or **Exit** to close the form without saving.

#### Adding a Modbus register

Click **Add Modbus register** to open the *Add Modbus register + value* form below the table.

[![Add Modbus register](/images/manual/devices-add-modbus.png)](/images/manual/devices-add-modbus.png)

Fill in the task (for example `ANALOG` or `Modbus`), **Slave address**, **Function code**, **Register**, **Type** (`u16`, `s16`, `u32`, `s32`, `float`, or `bit`), **Word order**, and optionally the channel **Name**, **Unit**, **Decimals**, and **Formula**. Click **Add register + value** to save. The new register then appears in the **Modbus registers** table.

### Sync

[![Sync](/images/manual/sync.png)](/images/manual/sync.png)

Use **Sync** to send processed values to your telemetry server (for example ThingsBoard) and to monitor the offline queue.

**Sync settings**

| Field | What it means |
| --- | --- |
| **Enabled** | Master switch for queue draining |
| **Probe min (s)** / **Probe max (s)** | Retry interval bounds when the server is unreachable |
| **Send interval (s, 0 = auto)** | Telemetry send period; `0` uses automatic timing |
| **Save sync config** | Save the settings above |

**Destinations**

- Each row shows the destination **Name**, **Transport** (`HTTP` or `MQTT`), enabled state, active queue **File**, position, backoff, and auth mode.
- **Edit** changes a destination, **Test** sends a test request, and **Remove** deletes it.
- **Only the first enabled destination is active.** Disable or remove earlier destinations if you want a later one to be used.
- Use **Add destination** to create a new one: set **Enabled**, **Name**, **Transport** (`0=MQTT`, `1=HTTP`), **MQTT topic** or **HTTP URL**, then click **Add destination**.

[![Edit destination](/images/manual/sync-edit-destination.png)](/images/manual/sync-edit-destination.png)

**Queue controls**

| Button | What it does |
| --- | --- |
| **Send now** | Starts a send attempt immediately |
| **Reset offsets** | Resets the delivery position for the queue |

**Offline queue**

The bottom of the page shows **SD card** state, **Queued files**, **Pending data**, **Last HTTP result**, and **Files dropped (store full)**. A green `200` last HTTP result means the last request succeeded.

### Console

[![Console](/images/manual/console.png)](/images/manual/console.png)

The Console shows live gateway activity, including telemetry messages sent by the formatter and system messages. Type a command in the **Enter command** field and press Enter to run it. Click **Tools** to open the additional diagnostic tools.

### Info

[![Info](/images/manual/info.png)](/images/manual/info.png)

The **Info** page is a read-only summary of the gateway:

- **Program Version**, **Build Date & Time**, **Core/SDK Version**, **Uptime**, **Flash Write Count**, **Boot Count**, **Restart Reason**
- Wi-Fi **SSID**, signal strength (**RSSI**), mode, channel, and BSSID
- **Hostname**, IPv6 local address, MAC address, IP address, gateway, subnet mask, DNS
- **MQTT** settings and topic information
- **ESP Chip Id**, flash size, program size, free program space, and free memory
- Partition usage for `safeboot`, `app0`, and `fs`

Use this page when you need the device IP, firmware version, or diagnostic details for support.

### CSV Storage

[![CSV Storage](/images/manual/csv-storage.png)](/images/manual/csv-storage.png)

Use **CSV Storage** to record channel values to a microSD card.

| Setting | Description |
| --- | --- |
| **SD card** | Current card status (`ready` when mounted) |
| **Enable CSV logging** | Turns CSV recording on or off |
| **Write interval (s, 0=every sample)** | How often a CSV row is written |
| **Keep days (0=unlimited)** | Deletes logs older than this many days |
| **Max size KB (0=unlimited; per-file for rule 2)** | Storage size limit |
| **On limit** | What happens when the limit is reached: delete oldest and keep logging, stop logging, or create a new file |
| **Save CSV config** | Saves the settings above |

Buttons:

- **Mount SD card** / **Eject SD card** — mount or safely eject the card.
- **Reset sequence** — resets the file sequence numbering.
- **CSV files** table — lists each log file with its size, plus **Download** and **Delete** links.

### Config

[![Config](/images/manual/config.png)](/images/manual/config.png)

**Config** is the settings hub. Each button opens a dedicated page:

| Menu | What it configures |
| --- | --- |
| **Module** | Module type and GPIO pin mapping |
| **WiFi** | Network name, password, backup Wi-Fi, and hostname (see [Step 3](#step-3--configure-wifi)) |
| **MQTT** | Broker host, port, client, user, password, and topic |
| **Timer** | Scheduled on/off timer rules |
| **Logging** | Serial, web, MQTT, and syslog log levels; telemetry period |
| **Other** | Device name, friendly name, web admin password, HTTP API, MQTT enable (see [Step 4](#step-4--set-device-identity-and-security-optional)) |
| **Template** | Custom device template definition |
| **Reset** | Reset all settings to factory defaults — use with care |
| **Backup** | Download the current configuration file |
| **Restore** | Upload a saved configuration file |

### Upgrade

[![Firmware Upgrade](/images/manual/upgrade.png)](/images/manual/upgrade.png)

Use **Upgrade** to update the gateway firmware. There are two methods:

1. **Use web server** — enter the firmware address in **OTA Url** and click **Start upgrade**.
2. **Use file upload** — click **Choose File**, select the firmware file, and click **Start upgrade**.

The gateway switches to the safeboot partition, downloads and writes the new firmware, then reboots. **Do not power off the gateway during an upgrade.** After the reboot, confirm the new version on the **Info** page.

### Tools

[![Tools](/images/manual/tools.png)](/images/manual/tools.png)

The **Tools** page contains diagnostic utilities:

| Tool | Purpose |
| --- | --- |
| **Console** | Interactive command console (same as the Console menu) |
| **Berry Scripting console** | Berry script editor and REPL for advanced users |
| **Extension Manager** | Install and manage Berry extensions |
| **Manage File system** | Browse and manage files stored on the device |
| **GPIO Viewer** | Inspect current GPIO pin usage |

### Restart

**Restart** reboots the gateway. A confirmation dialog appears first (*Restart the gateway now?*). Click **OK** to restart or **Cancel** to keep the current session. Settings are preserved, but the WebUI is unavailable for a short time — refresh the page after about 30 seconds.

## 4. Troubleshooting

| Problem | What to check |
| --- | --- |
| Cannot open the WebUI | Make sure your device is on the same Wi-Fi network. Confirm the gateway IP on your router or try the hostname from the **Info** page |
| Gateway is not on Wi-Fi / need to change network | Press the **GPIO0 push button 6 times** to enter AP mode, connect to the **`chetree_xxx`** access point, then open **Config → WiFi** and save your Wi-Fi parameters |
| Wi-Fi network not listed | Click **Scan for all WiFi Networks** on the WiFi page, or type the network name manually. Use a 2.4 GHz network |
| No values on the dashboard | Check sensor wiring and power. On **Devices**, confirm the channel and register exist, click **Read now** for Modbus, and check the polling interval |
| Telemetry is not sent | On **Sync**, confirm **Enabled** is checked and the destination is enabled. Only the first enabled destination is used. Click **Test** and check **Last HTTP result** in **Offline queue** |
| CSV file is not growing | Confirm the **CSV** checkbox is checked on the channel, **Enable CSV logging** is on, and the SD card status is `ready` |
| Forgot the Web Admin Password | Reset the device from **Config → Reset** (this erases all settings) |
| Need the device details for support | Open **Info** and share the Program Version, ESP Chip Id, and IP address with your Chetree support contact |

:::caution
**Config → Reset** restores factory defaults and removes your Wi-Fi, sync, and channel settings. Download a backup from **Config → Backup** before resetting or upgrading.
:::

## 5. Support

- **Website:** [chetree.com](https://chetree.com/)
- **Email:** [info@chetree.com](mailto:info@chetree.com)
- **WhatsApp / Phone:** [+62 812-2233-2260](https://wa.me/6281222332260)
- **Address:** Jl. Lettu Sugiarno Km. 8, Muntilan, Magelang
