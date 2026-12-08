# Arsitektur Ringkas

Versi satu halaman untuk orang yang baru bergabung.

## Tiga bagian

```text
Browser  ⇄  Frontend (Vue)  ⇄  Backend (Express)  ⇄  PostgreSQL
                                    │
                                    └─ Job berkala + export
```

Tidak ada komponen lain. Tidak ada message broker, tidak ada cache terpisah, tidak ada object storage.

## Frontend

Vue 3 + Vite + Tailwind + shadcn-vue. Satu aplikasi dengan banyak halaman. Di produksi, file statisnya dilayani Nginx.

Halaman display antrian terbuka tanpa login dan dimuat ulang otomatis tiap 12 detik.

## Backend

Node.js dengan Express. Satu proses menjalankan tiga hal:

1. API untuk frontend.
2. Job berkala (auto-complete, no-show, cleanup export).
3. Worker export Excel.

## Database

PostgreSQL dengan 18 model. Yang paling penting: `QueueEntry` (antrian), `ShipmentScheduleItem` (slot jadwal), `JobTransaction` (kerja per orang).

Relasi paling kritis dijelaskan di [Database & Model](/it/database.html).

## Alur data utama

```text
Jadwal dibuat
   → Truk datang, antrian dibuat (snapshot rencana)
   → Status dipindah: MENUNGGU → IN_WH → PROSES → SELESAI
   → Transaksi pekerjaan mencatat tenaga kerjanya
   → Lembar harian dirakit dari transaksi
   → Report membandingkan rencana vs aktual
```

## Aturan yang paling sering ditanyakan

**Kenapa rencana tidak ikut berubah saat jadwal diedit?** Karena antrian menyimpan snapshot. Laporan historis harus stabil.

**Kenapa satu slot hanya untuk satu antrian?** Karena dijaga partial unique index di database, bukan hanya di tampilan.

**Kenapa status tidak bisa dilompati?** Karena tiap tahap punya waktu yang dibutuhkan laporan.

**Kenapa antrian ditutup otomatis setelah 3 hari?** Agar daftar tidak menumpuk. Antrian seperti itu ditandai dan dikeluarkan dari penilaian on-time.

## Di mana membaca lebih lanjut

| Topik | Halaman |
|---|---|
| Gambar arsitektur | [Alur: Arsitektur Sistem](/alur/arsitektur-sistem.html) |
| Detail runtime | [IT: Arsitektur Sistem](/it/arsitektur-sistem.html) |
| Peta kode | [Struktur Kode](/it/struktur-kode.html) |
| Endpoint | [Referensi API](/it/backend-api.html) |
| Alur bisnis | [Bisnis End-to-End](/alur/bisnis-end-to-end.html) |
