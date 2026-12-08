# Arsitektur Sistem (IT)

Dokumen ini menjelaskan susunan runtime: proses apa yang hidup, bagaimana request mengalir, dan di mana batas-batas tanggung jawabnya. Untuk gambar komponennya, lihat [Arsitektur Sistem](/alur/arsitektur-sistem.html).

## Proses runtime

Saat produksi lokal, ada tiga proses:

| Proses | Port | Dijalankan oleh |
|---|---|---|
| Nginx | 82 | `start-local-server.bat` |
| Node backend | 3000 | `start-local-server.bat` |
| PostgreSQL | 5433 | Docker atau service Windows |

Nginx melayani dua hal: file statis frontend dari `dist/`, dan proxy `/api` ke backend. Tidak ada proses frontend terpisah di produksi.

## Lapisan backend

```text
routes/         definisi URL dan role yang boleh
controllers/    terima request, panggil service, kirim respons
services/       aturan bisnis, transaksi database, perhitungan
middlewares/    auth, role, validasi
utils/          prisma client, helper respons, tanggal
```

Aturan arah dependensi: route tidak boleh berisi logika bisnis, controller tidak boleh memanggil Prisma langsung, dan service tidak boleh menyentuh `req`/`res`.

Pemisahan ini bukan formalitas. Semua perhitungan laporan dan validasi status ada di service, sehingga bisa dipakai ulang oleh job, export, dan controller tanpa duplikasi.

## Middleware berurutan

```text
request
  → express.json()
  → cors()
  → router
      → authMiddleware        (401 bila token tidak ada/kedaluwarsa)
      → requireRole(...)      (403 bila role tidak cocok)
      → validateXxx           (400 bila payload tidak sah)
      → controller
  → errorMiddleware           (format error seragam)
```

`authMiddleware` memverifikasi JWT dengan `JWT_SECRET` dan menaruh payload di `req.user`. `requireRole` hanya membaca `req.user.role`. Validasi payload memakai middleware per endpoint, bukan di dalam controller, supaya bentuk request yang salah ditolak sebelum menyentuh database.

## Format respons

Sukses:

```json
{ "ok": true, "data": { } }
```

Sukses berhalaman:

```json
{ "ok": true, "data": [ ], "meta": { "page": 1, "limit": 20, "total": 120 } }
```

Gagal:

```json
{ "ok": false, "message": "Alasan", "details": { } }
```

Semua konsumen frontend memeriksa `ok`, bukan status HTTP saja. Status HTTP tetap benar (400/401/403/404/409/422/500), tetapi bentuk body selalu sama.

## Otorisasi

Tiga role: `ADMIN`, `CS`, `WAREHOUSE`.

Aturan umum:

- semua endpoint butuh login, kecuali `POST /api/auth/login` dan `GET /api/queue/display`;
- daftar dan detail biasanya terbuka untuk ketiga role;
- penulisan master data hanya ADMIN;
- catatan gudang hanya WAREHOUSE;
- keputusan no-show dan reopen hanya ADMIN.

Role disimpan di JWT, jadi perubahan role berlaku pada login berikutnya, bukan seketika. Kalau role seseorang diturunkan, sesi lamanya masih membawa role lama sampai token kedaluwarsa. Untuk kasus mendesak, minta pengguna logout atau hapus akunnya.

## Penanganan waktu

Backend memakai objek `Date` JavaScript dan kolom `timestamp` PostgreSQL. Tanggal laporan dibulatkan ke awal hari di zona waktu server.

Konsekuensi:

- jam server harus benar;
- mengubah zona waktu server akan menggeser batas hari;
- `@db.Date` dipakai untuk tanggal kalender (jadwal, transaksi, picking) agar tidak terpengaruh jam.

## Transaksi database

Operasi yang menyentuh lebih dari satu tabel dibungkus `prisma.$transaction`, misalnya:

- membuat antrian dari jadwal (insert antrian + ubah status slot);
- membatalkan antrian (ubah status + kosongkan slot + tulis log);
- menyimpan transaksi pekerjaan (insert + log).

Tanpa transaksi, kegagalan di tengah jalan akan meninggalkan slot LINKED tanpa antrian, atau antrian tanpa log.

## Konkurensi

Dua sumber konkurensi ditangani secara berbeda:

**Double-booking slot jadwal.** Diselesaikan di database dengan partial unique index pada `scheduleItemId` untuk antrian non-BATAL. Dua request bersamaan akan membuat salah satunya gagal, bukan dua-duanya lolos.

**Job berkala vs aksi pengguna.** Job memakai `updateMany` dengan kondisi status, sehingga antrian yang baru saja diubah pengguna tidak ikut tertimpa.

## Skala dan batas

Satu instance backend diasumsikan. Kalau nanti dijalankan lebih dari satu:

1. Job akan berjalan di setiap instance. Operasinya idempoten, tetapi beban berlipat.
2. Folder `exports/` harus dibagi atau diganti object storage.
3. `JWT_SECRET` harus sama di semua instance.

Tidak ada mekanisme leader election. Kalau kebutuhan itu muncul, lebih murah memisahkan job ke proses terpisah daripada menambah koordinasi di dalam aplikasi.

## Log

Backend menulis `runtime.log` di folder `backend/`. Isinya error tak tertangkap, sinyal terminasi, dan kegagalan job.

Log ini bukan log akses. Tidak ada pencatatan setiap request. Untuk audit perubahan data, gunakan tabel log aplikasi (`QueueLog`, `PickingProgressLog`, `JobTransactionLog`, `DailyJobActivityLog`).
