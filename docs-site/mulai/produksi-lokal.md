# Produksi Lokal

Menjalankan aplikasi sebagai layanan di satu komputer gudang, diakses lewat jaringan lokal.

## Bentuk akhirnya

```text
Pengguna (LAN) → Nginx :82 → file statis dist/
                            → /api → Node :3000 → PostgreSQL :5433
```

Nginx melayani frontend dan mem-proxy API. Tidak ada proses Vite di produksi.

## 1. Siapkan aplikasi

Kalau belum, ikuti [Instalasi Development](/mulai/instalasi-development.html) sampai database berjalan dan migrasi diterapkan.

## 2. Build frontend

```bash
cd material-dashboard-shadcn-vue-1.0.0
npm install
npm run build
```

Hasilnya di `material-dashboard-shadcn-vue-1.0.0/dist/`.

::: warning Perhatikan base path
Konfigurasi Vite memakai `base: "/material-dashboard-shadcn-vue/"`. Artinya build ini mengasumsikan aplikasi dilayani di sub-path tersebut. Kalau ingin di root, ubah `base` menjadi `/` sebelum build.
:::

## 3. Siapkan `.env` produksi

```ini
DATABASE_URL="postgresql://sankyu:sankyu39@localhost:5433/queue_db"
PORT=3000
NODE_ENV=production
JWT_SECRET=<string acak panjang>
JWT_EXPIRES_IN=12h
```

Buat `JWT_SECRET` acak:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

Jangan memakai nilai contoh. Jangan menyimpan `.env` di repositori.

## 4. Jalankan

```bat
cd deploy\windows
start-local-server.bat
```

Skrip:

1. Memeriksa Docker dan menyalakan container database bila perlu.
2. Menjalankan `prisma migrate deploy`.
3. Menjalankan backend.
4. Menjalankan Nginx dengan konfigurasi proyek.

Hentikan dengan:

```bat
stop-local-server.bat
```

## 5. Akses dari komputer lain

Cari alamat IP komputer server:

```powershell
ipconfig
```

Lalu buka dari komputer lain:

```text
http://192.168.x.x:82/material-dashboard-shadcn-vue/
```

Kalau tidak bisa dibuka:

1. Periksa Windows Firewall mengizinkan port 82.
2. Pastikan kedua komputer di jaringan yang sama.
3. Pastikan Nginx benar-benar berjalan.

## 6. Display antrian

Buka di komputer yang tersambung ke TV:

```text
http://192.168.x.x:82/material-dashboard-shadcn-vue/display/antrian-truk
```

Klik sekali di halaman untuk mengaktifkan suara, lalu F11.

## Menjalankan otomatis saat boot

Windows Task Scheduler:

```text
Program : C:\Windows\System32\cmd.exe
Argument: /c "cd /d D:\Github\warehouse-queue-app\deploy\windows && start-local-server.bat"
Trigger : At startup
Run as  : akun yang punya akses Docker
```

Pastikan Docker Desktop diatur untuk start otomatis, atau ganti ke PostgreSQL sebagai service Windows.

## Update aplikasi

```bash
git pull
```

Lalu:

```bash
cd backend && npm install && npm run migrate:deploy
cd material-dashboard-shadcn-vue-1.0.0 && npm install && npm run build
```

Restart dengan `stop-local-server.bat` lalu `start-local-server.bat`.

Lakukan di luar jam sibuk. Restart memicu job berjalan sekali, sehingga antrian lama bisa langsung ditutup.

## Batasan mode lokal

**Satu komputer.** Kalau komputer ini mati, aplikasi mati.

**Tanpa HTTPS.** Token dikirim dalam teks polos di jaringan lokal.

**File export lokal.** Tidak dibagi ke komputer lain selain lewat unduhan.

**Backup manual.** Tidak ada backup otomatis kecuali Task Scheduler dipasang.

Untuk skala satu gudang dengan pengguna terbatas, batasan ini wajar. Untuk kebutuhan lebih besar, lihat [Migrasi Server](/it/migrasi-server.html).

## Pemeriksaan setelah deploy

- [ ] Login berhasil
- [ ] Dashboard menampilkan data
- [ ] Antrian bisa dibuat dan dipindah status
- [ ] Display tampil dan suara berbunyi
- [ ] Export kecil bisa diunduh
- [ ] Backup berjalan
- [ ] Jam server benar

## Port yang dipakai

| Port | Layanan | Terbuka untuk |
|---|---|---|
| 82 | Nginx | Jaringan lokal |
| 3000 | Node backend | Hanya lokal |
| 5433 | PostgreSQL | Hanya lokal |
| 5555 | Prisma Studio | Hanya saat pengembangan |

Jangan membuka 3000 dan 5433 ke jaringan. Semua akses pengguna lewat Nginx.
