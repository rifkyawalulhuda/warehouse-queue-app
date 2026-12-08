# Peta Panduan IT

Bagian ini untuk orang yang memasang, merawat, dan memperbaiki sistem. Isinya asumsi teknis yang tidak perlu dibaca pengguna harian.

## Urutan membaca

Baru pertama kali memegang sistem ini:

1. [Arsitektur Sistem](/it/arsitektur-sistem.html) — bagaimana komponen tersusun.
2. [Struktur Kode](/it/struktur-kode.html) — di mana kode untuk setiap fitur.
3. [Database & Model](/it/database.html) — tabel dan relasinya.
4. [Referensi API](/it/backend-api.html) — endpoint dan izinnya.
5. [Autentikasi & Otorisasi](/it/autentikasi-dan-role.html) — bagaimana akses dijaga.

Saat sudah berjalan:

- [Job Terjadwal](/it/job-terjadwal.html) — tiga job yang mengubah data sendiri.
- [Engine Export](/it/engine-export.html) — pembuatan file Excel.
- [Backup & Restore](/it/backup-restore.html) — satu-satunya jaring pengaman.
- [Migrasi Server](/it/migrasi-server.html) — pindah mesin tanpa kehilangan data.
- [Troubleshooting](/it/troubleshooting.html) — gejala dan penyebab.
- [Keamanan & Operasional](/it/keamanan.html) — kebiasaan yang mencegah insiden.

## Ringkasan teknis

| Aspek | Nilai |
|---|---|
| Bahasa backend | Node.js (CommonJS) |
| Framework | Express 4 |
| ORM | Prisma 6 |
| Database | PostgreSQL 18 |
| Frontend | Vue 3 + Vite + Tailwind + shadcn-vue |
| Autentikasi | JWT, header `Authorization: Bearer` |
| Masa sesi | 12 jam (dapat diubah lewat env) |
| Port backend | 3000 |
| Port frontend dev | 5000 |
| Port PostgreSQL (Docker) | 5433 |
| Folder export | `backend/exports/` |
| Retensi export | 24 jam |

## Yang perlu dipegang

**Jangan mengedit database langsung.** Semua aturan bisnis ada di service. Update manual akan melewati validasi, merusak snapshot, dan membuat laporan tidak bisa dipertanggungjawabkan.

**Jangan mengubah schema tanpa migrasi.** Perubahan langsung di database akan hilang saat deploy berikutnya.

**Jangan mematikan backend saat export berjalan.** File bisa tertinggal dalam status PROSES. Sistem menandainya GAGAL saat startup, tetapi file sementaranya perlu dibersihkan.

**Cadangkan sebelum migrasi.** Tidak ada jalan pintas yang lebih murah daripada satu file backup.

## Istilah teknis di dokumentasi ini

| Istilah | Arti di proyek ini |
|---|---|
| Snapshot | Salinan nilai rencana yang dibekukan pada antrian |
| Partial unique index | Indeks unik yang hanya berlaku untuk baris dengan kondisi tertentu |
| Auto-complete | Penutupan antrian oleh job, bukan oleh orang |
| Grace period | Jeda tambahan sebelum no-show dianggap final |
| Walk-in | Antrian tanpa jadwal |
| Sync export | Export yang dibuat langsung karena datanya kecil |
