---
title: Manual Chetree-GW OS
description: Panduan pengguna Chetree-GW OS — cara menyiapkan gateway dan tur setiap menu lengkap dengan tangkapan layar.
---

**Chetree-GW OS** adalah sistem operasi berbasis web yang berjalan di gateway Chetree Anda. Manual ini ditujukan untuk pengguna akhir dan teknisi lapangan. Isinya menjelaskan cara menyiapkan gateway dan setiap menu pada WebUI perangkat.

:::note
Tangkapan layar dalam manual ini diambil dari gateway aktif bernama **c3core3** (firmware 15.4.0.4, IP `192.168.196.165`). Nama perangkat, alamat IP, nilai sensor, dan file akan berbeda di unit Anda.
:::

## 1. Sebelum memulai

| Yang Anda perlukan | Kegunaannya |
| --- | --- |
| Gateway Chetree, dalam keadaan menyala | Menjalankan Chetree-GW OS dan menyediakan WebUI |
| PC, laptop, atau ponsel dengan browser modern | Chrome, Edge, Firefox, atau Safari |
| Jaringan Wi-Fi (2.4 GHz) | Gateway terhubung ke router melalui Wi-Fi |
| Kartu microSD (opsional) | Diperlukan untuk pencatatan CSV dan antrean telemetri offline |
| Detail server (opsional) | URL HTTP atau topik MQTT dari server ThingsBoard / telemetri Anda |
| Detail sensor Modbus (opsional) | Alamat slave, function code, dan alamat register |

## 2. Penyiapan

Ikuti langkah-langkah berikut secara berurutan untuk gateway baru atau yang baru dipasang.

### Langkah 1 — Nyalakan dan hubungkan

1. Hubungkan gateway ke sumber listrik dan tunggu sekitar 30 detik hingga menyala.
2. Hubungkan PC atau ponsel Anda ke **jaringan Wi-Fi yang sama** dengan gateway.

### Langkah 2 — Buka WebUI gateway

1. Cari alamat IP gateway di daftar klien router Anda, atau gunakan hostname yang tertera di halaman **Info**.
2. Buka browser dan akses `http://<ip-gateway>/` (misalnya `http://192.168.196.165/`).
3. Halaman **Dashboard** akan terbuka. Jika Web Admin Password sudah diatur, masukkan kata sandi saat diminta.

### Langkah 3 — Atur Wi-Fi

Ada dua cara untuk mengatur parameter Wi-Fi: melalui WebUI jika gateway sudah dapat diakses, atau melalui **mode AP** menggunakan tombol tekan GPIO0.

#### Opsi A — Menggunakan mode AP (tombol GPIO0)

Gunakan cara ini untuk penyiapan pertama kali atau jika gateway belum terhubung ke jaringan Wi-Fi Anda.

1. Pastikan gateway sudah menyala.
2. Tekan **tombol tekan GPIO0 sebanyak 6 kali**.
3. Gateway akan masuk ke **mode AP** dan memancarkan jaringan Wi-Fi bernama **`chetree_xxx`** (misalnya `chetree_DA98`).
4. Di ponsel atau laptop, hubungkan ke jaringan Wi-Fi **`chetree_xxx`**.
5. Buka WebUI gateway di browser (pada mode AP alamat bawaannya biasanya `http://192.168.4.1/`).
6. Buka **Config → WiFi**, masukkan parameter Wi-Fi Anda, lalu klik **Save**.
7. Hubungkan kembali ponsel atau laptop ke jaringan Wi-Fi biasa, lalu buka gateway di alamat IP barunya.

#### Opsi B — Dari WebUI (gateway sudah terhubung ke jaringan)

Dari sidebar, buka **Config**, lalu klik **WiFi**.

[![Halaman Config WiFi](/images/manual/config-wifi.png)](/images/manual/config-wifi.png)

1. Pilih jaringan Wi-Fi Anda dari daftar hasil pemindaian, atau ketik namanya.
2. Masukkan **WiFi Password**.
3. Opsional, masukkan **WiFi Network 2** sebagai jaringan cadangan.
4. Atur **Hostname** (misalnya `chetree_%04X`) agar perangkat mudah ditemukan di jaringan.
5. Klik **Save**. Gateway akan terhubung kembali ke Wi-Fi. Jika alamat IP-nya berubah, buka alamat baru di browser.

### Langkah 4 — Atur identitas dan keamanan perangkat (opsional)

Buka **Config → Other**.

[![Halaman Config Other](/images/manual/config-other.png)](/images/manual/config-other.png)

| Pengaturan | Yang perlu dilakukan |
| --- | --- |
| **Device Name** | Beri nama gateway yang jelas, misalnya sesuai lokasi pemasangan |
| **Friendly Name 1** | Label yang ditampilkan di antarmuka |
| **Web Admin Password** | Atur kata sandi untuk melindungi WebUI |
| **HTTP API enable** | Aktifkan hanya jika sistem lain perlu mengirim perintah HTTP |
| **MQTT enable** | Aktifkan jika gateway mempublikasikan data ke broker MQTT |

Klik **Save** setelah selesai.

### Langkah 5 — Periksa Dashboard

Buka **Dashboard**. Pastikan kartu sistem menampilkan jaringan Wi-Fi yang benar, alamat IP, status telemetri, dan **Gateway: config loaded**. Lihat [Dashboard](#dashboard) untuk detailnya.

### Langkah 6 — Tambahkan perangkat dan channel

Buka **Devices** dan pastikan channel sensor Anda muncul dengan nilai **Raw** dan **Processed** yang valid. Jika menggunakan Modbus, tambahkan register terlebih dahulu, lalu atur interval polling serta opsi **CSV** / **Send**. Lihat [Devices](#devices) untuk detailnya.

### Langkah 7 — Hubungkan sinkronisasi telemetri

Buka **Sync**, aktifkan sinkronisasi, tambahkan tujuan HTTP atau MQTT Anda, lalu klik **Test** untuk memeriksa koneksi. Lihat [Sync](#sync) untuk detailnya.

### Langkah 8 — Aktifkan pencatatan CSV (opsional)

Masukkan kartu microSD, buka **CSV Storage**, aktifkan pencatatan, atur interval tulis dan retensi, lalu klik **Save CSV config**. Lihat [CSV Storage](#csv-storage) untuk detailnya.

### Langkah 9 — Simpan cadangan konfigurasi

Buka **Config → Backup** untuk mengunduh file konfigurasi saat ini. Simpan di tempat yang aman — Anda dapat memulihkannya dari **Config → Restore** setelah reset atau mengganti unit.

## 3. Panduan menu

Sidebar dibagi menjadi **NAVIGATE** dan **SYSTEM**. Tabel berikut mencantumkan setiap menu.

| Grup | Menu | Halaman | Fungsi |
| --- | --- | --- | --- |
| Navigate | Dashboard | `/` | Ringkasan langsung perangkat, sistem, telemetri, dan timer |
| Navigate | Devices | `/gwt` | Channel, register Modbus, interval polling, flag CSV/Send |
| Navigate | Sync | `/gws` | Tujuan telemetri dan status antrean offline |
| Navigate | Console | `/cs` | Log langsung dan konsol perintah |
| Navigate | Info | `/in` | Informasi firmware, jaringan, dan memori |
| Navigate | CSV Storage | `/csv` | Kartu SD, pengaturan pencatatan CSV, dan file log |
| System | Config | `/cn` | Wi-Fi, MQTT, modul, timer, cadangan, dan reset |
| System | Upgrade | `/up` | Pembaruan firmware melalui URL atau unggah file |
| System | Tools | `/mn` | Konsol, Berry, ekstensi, manajer file, penampil GPIO |
| System | Restart | — | Memulai ulang gateway |

### Dashboard

[![Dashboard](/images/manual/dashboard.png)](/images/manual/dashboard.png)

Dashboard adalah halaman pertama yang muncul setelah Anda membuka gateway. Halaman ini memiliki empat kartu:

- **Devices** — nama channel, satuan, nilai terakhir yang dikirim, dan berapa lama sejak diterima.
- **Actuator** — status relay/aktuator. Pada gateway tanpa relay, tertulis *No relays configured*.
- **System** — sinyal Wi-Fi, alamat IP, uptime, free heap, status telemetri, server dan pengiriman terakhir, status sinkronisasi, status log CSV, dan status gateway. Gunakan kartu ini untuk pemeriksaan kesehatan singkat.
- **Timer** — aturan timer yang aktif, dengan pintasan ke **Configure timers**.

### Devices

[![Devices](/images/manual/devices.png)](/images/manual/devices.png)

Gunakan **Devices** untuk mengelola apa yang diukur gateway dan bagaimana setiap nilai ditangani.

| Kontrol | Fungsinya |
| --- | --- |
| **Interval (s)** + **Set interval** | Mengatur seberapa sering semua perangkat di-polling |
| **CSV none / Send none** | Tombol cepat untuk menghapus semua flag CSV atau Send pada channel |
| **Raw** | Nilai langsung dari sensor (misalnya hitungan analog) |
| **Processed** | Nilai akhir setelah kalibrasi dan formula — inilah yang dikirim dan dicatat |
| **Kotak centang CSV / Send** | Memilih channel mana yang ditulis ke log CSV dan/atau telemetri |
| **Edit** | Membuka formulir konfigurasi channel |
| **Remove** | Menghapus channel dari daftar perangkat |
| **Read now** (register Modbus) | Membaca register Modbus secara langsung |
| **Add Modbus register** | Menambahkan register dan channel Modbus baru |

#### Mengedit channel

Klik **Edit** pada baris channel untuk membuka **Channel configuration**.

[![Konfigurasi channel](/images/manual/devices-edit-channel.png)](/images/manual/devices-edit-channel.png)

Anda dapat mengubah:

- **Device name** dan **Custom label** (nama yang dipakai di file CSV dan telemetri)
- **Unit**, **Decimals**, **Show on dashboard**, **CSV row**, dan **Send**
- **Formula** — penskalaan atau konversi opsional, misalnya `%value%*2+10`
- **Analog input mode** — *Direct voltage*, *Current 4-20 mA*, atau *Manual*; ditambah **Shunt resistor (ohm)**

Klik **Save** untuk menerapkan perubahan atau **Exit** untuk menutup formulir tanpa menyimpan.

#### Menambahkan register Modbus

Klik **Add Modbus register** untuk membuka formulir *Add Modbus register + value* di bawah tabel.

[![Tambah register Modbus](/images/manual/devices-add-modbus.png)](/images/manual/devices-add-modbus.png)

Isi task (misalnya `ANALOG` atau `Modbus`), **Slave address**, **Function code**, **Register**, **Type** (`u16`, `s16`, `u32`, `s32`, `float`, atau `bit`), **Word order**, dan opsional **Name**, **Unit**, **Decimals**, serta **Formula** channel. Klik **Add register + value** untuk menyimpan. Register baru akan muncul di tabel **Modbus registers**.

### Sync

[![Sync](/images/manual/sync.png)](/images/manual/sync.png)

Gunakan **Sync** untuk mengirim nilai hasil pemrosesan ke server telemetri (misalnya ThingsBoard) dan memantau antrean offline.

**Pengaturan sync**

| Kolom | Artinya |
| --- | --- |
| **Enabled** | Sakelar utama untuk pengosongan antrean |
| **Probe min (s)** / **Probe max (s)** | Batas interval percobaan ulang saat server tidak dapat dijangkau |
| **Send interval (s, 0 = auto)** | Periode pengiriman telemetri; `0` menggunakan waktu otomatis |
| **Save sync config** | Menyimpan pengaturan di atas |

**Destinations**

- Setiap baris menampilkan **Name** tujuan, **Transport** (`HTTP` atau `MQTT`), status aktif, **File** antrean aktif, posisi, backoff, dan mode auth.
- **Edit** mengubah tujuan, **Test** mengirim permintaan uji, dan **Remove** menghapusnya.
- **Hanya tujuan aktif pertama yang digunakan.** Nonaktifkan atau hapus tujuan sebelumnya jika Anda ingin memakai tujuan berikutnya.
- Gunakan **Add destination** untuk membuat tujuan baru: atur **Enabled**, **Name**, **Transport** (`0=MQTT`, `1=HTTP`), **MQTT topic** atau **HTTP URL**, lalu klik **Add destination**.

[![Edit tujuan](/images/manual/sync-edit-destination.png)](/images/manual/sync-edit-destination.png)

**Kontrol antrean**

| Tombol | Fungsinya |
| --- | --- |
| **Send now** | Memulai upaya pengiriman segera |
| **Reset offsets** | Mereset posisi pengiriman untuk antrean |

**Offline queue**

Bagian bawah halaman menampilkan status **SD card**, **Queued files**, **Pending data**, **Last HTTP result**, dan **Files dropped (store full)**. Hasil `200` berwarna hijau pada **Last HTTP result** berarti permintaan terakhir berhasil.

### Console

[![Console](/images/manual/console.png)](/images/manual/console.png)

Console menampilkan aktivitas gateway secara langsung, termasuk pesan telemetri yang dikirim oleh formatter serta pesan sistem. Ketik perintah di kolom **Enter command** lalu tekan Enter untuk menjalankannya. Klik **Tools** untuk membuka alat diagnostik tambahan.

### Info

[![Info](/images/manual/info.png)](/images/manual/info.png)

Halaman **Info** adalah ringkasan gateway yang hanya bisa dibaca:

- **Program Version**, **Build Date & Time**, **Core/SDK Version**, **Uptime**, **Flash Write Count**, **Boot Count**, **Restart Reason**
- **SSID** Wi-Fi, kekuatan sinyal (**RSSI**), mode, channel, dan BSSID
- **Hostname**, alamat IPv6 lokal, MAC address, alamat IP, gateway, subnet mask, DNS
- Pengaturan **MQTT** dan informasi topik
- **ESP Chip Id**, ukuran flash, ukuran program, ruang program kosong, dan memori kosong
- Penggunaan partisi untuk `safeboot`, `app0`, dan `fs`

Gunakan halaman ini saat Anda membutuhkan IP perangkat, versi firmware, atau detail diagnostik untuk dukungan teknis.

### CSV Storage

[![CSV Storage](/images/manual/csv-storage.png)](/images/manual/csv-storage.png)

Gunakan **CSV Storage** untuk mencatat nilai channel ke kartu microSD.

| Pengaturan | Deskripsi |
| --- | --- |
| **SD card** | Status kartu saat ini (`ready` jika sudah terpasang) |
| **Enable CSV logging** | Menyalakan atau mematikan pencatatan CSV |
| **Write interval (s, 0=every sample)** | Seberapa sering baris CSV ditulis |
| **Keep days (0=unlimited)** | Menghapus log yang lebih lama dari jumlah hari ini |
| **Max size KB (0=unlimited; per-file for rule 2)** | Batas ukuran penyimpanan |
| **On limit** | Tindakan saat batas tercapai: hapus yang tertua dan lanjut mencatat, berhenti mencatat, atau buat file baru |
| **Save CSV config** | Menyimpan pengaturan di atas |

Tombol:

- **Mount SD card** / **Eject SD card** — memasang atau mengeluarkan kartu dengan aman.
- **Reset sequence** — mereset penomoran urutan file.
- Tabel **CSV files** — menampilkan setiap file log beserta ukurannya, plus tautan **Download** dan **Delete**.

### Config

[![Config](/images/manual/config.png)](/images/manual/config.png)

**Config** adalah pusat pengaturan. Setiap tombol membuka halaman tersendiri:

| Menu | Yang diatur |
| --- | --- |
| **Module** | Tipe modul dan pemetaan pin GPIO |
| **WiFi** | Nama jaringan, kata sandi, Wi-Fi cadangan, dan hostname (lihat Langkah 3 di bagian Penyiapan) |
| **MQTT** | Host, port, klien, pengguna, kata sandi, dan topik broker |
| **Timer** | Aturan timer on/off terjadwal |
| **Logging** | Level log serial, web, MQTT, dan syslog; periode telemetri |
| **Other** | Nama perangkat, friendly name, kata sandi admin web, HTTP API, MQTT enable (lihat Langkah 4 di bagian Penyiapan) |
| **Template** | Definisi template perangkat kustom |
| **Reset** | Reset semua pengaturan ke bawaan pabrik — gunakan dengan hati-hati |
| **Backup** | Mengunduh file konfigurasi saat ini |
| **Restore** | Mengunggah file konfigurasi yang sudah disimpan |

### Upgrade

[![Firmware Upgrade](/images/manual/upgrade.png)](/images/manual/upgrade.png)

Gunakan **Upgrade** untuk memperbarui firmware gateway. Ada dua metode:

1. **Use web server** — masukkan alamat firmware di **OTA Url** lalu klik **Start upgrade**.
2. **Use file upload** — klik **Choose File**, pilih file firmware, lalu klik **Start upgrade**.

Gateway akan beralih ke partisi safeboot, mengunduh dan menulis firmware baru, lalu reboot. **Jangan matikan gateway selama proses upgrade.** Setelah reboot, periksa versi baru di halaman **Info**.

### Tools

[![Tools](/images/manual/tools.png)](/images/manual/tools.png)

Halaman **Tools** berisi utilitas diagnostik:

| Alat | Fungsinya |
| --- | --- |
| **Console** | Konsol perintah interaktif (sama dengan menu Console) |
| **Berry Scripting console** | Editor skrip Berry dan REPL untuk pengguna mahir |
| **Extension Manager** | Memasang dan mengelola ekstensi Berry |
| **Manage File system** | Menelusuri dan mengelola file yang tersimpan di perangkat |
| **GPIO Viewer** | Melihat penggunaan pin GPIO saat ini |

### Restart

**Restart** akan memulai ulang gateway. Dialog konfirmasi akan muncul lebih dulu (*Restart the gateway now?*). Klik **OK** untuk memulai ulang atau **Cancel** untuk tetap di sesi saat ini. Pengaturan tidak berubah, tetapi WebUI tidak dapat diakses untuk sementara — muat ulang halaman setelah sekitar 30 detik.

## 4. Pemecahan masalah

| Masalah | Yang perlu diperiksa |
| --- | --- |
| Tidak dapat membuka WebUI | Pastikan perangkat Anda berada di jaringan Wi-Fi yang sama. Konfirmasi IP gateway di router atau coba hostname dari halaman **Info** |
| Gateway belum terhubung ke Wi-Fi / perlu mengganti jaringan | Tekan **tombol tekan GPIO0 sebanyak 6 kali** untuk masuk mode AP, hubungkan ke titik akses **`chetree_xxx`**, lalu buka **Config → WiFi** dan simpan parameter Wi-Fi |
| Jaringan Wi-Fi tidak muncul di daftar | Klik **Scan for all WiFi Networks** di halaman WiFi, atau ketik nama jaringan secara manual. Gunakan jaringan 2.4 GHz |
| Tidak ada nilai di dashboard | Periksa kabel dan daya sensor. Di **Devices**, pastikan channel dan register ada, klik **Read now** untuk Modbus, dan periksa interval polling |
| Telemetri tidak terkirim | Di **Sync**, pastikan **Enabled** tercentang dan tujuan aktif. Hanya tujuan aktif pertama yang dipakai. Klik **Test** dan periksa **Last HTTP result** di **Offline queue** |
| File CSV tidak bertambah | Pastikan kotak centang **CSV** tercentang pada channel, **Enable CSV logging** aktif, dan status kartu SD `ready` |
| Lupa Web Admin Password | Reset perangkat dari **Config → Reset** (semua pengaturan akan dihapus) |
| Butuh detail perangkat untuk dukungan teknis | Buka **Info** dan bagikan Program Version, ESP Chip Id, dan alamat IP kepada kontak dukungan Chetree |

:::caution
**Config → Reset** mengembalikan pengaturan ke bawaan pabrik dan menghapus pengaturan Wi-Fi, sync, serta channel Anda. Unduh cadangan dari **Config → Backup** sebelum reset atau upgrade.
:::

## 5. Dukungan

- **Situs web:** [chetree.com](https://chetree.com/)
- **Email:** [info@chetree.com](mailto:info@chetree.com)
- **WhatsApp / Telepon:** [+62 812-2233-2260](https://wa.me/6281222332260)
- **Alamat:** Jl. Lettu Sugiarno Km. 8, Muntilan, Magelang
