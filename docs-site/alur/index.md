# Galeri Diagram

Semua diagram dibuat dari skrip, bukan digambar manual. Setiap diagram menyediakan gambar SVG untuk dibaca dan file `.drawio` untuk diedit.

## Daftar diagram

| # | Diagram | Halaman | Isi |
|---|---|---|---|
| 1 | Alur Bisnis End-to-End | [Bisnis End-to-End](/alur/bisnis-end-to-end.html) | Jadwal pagi sampai laporan bulanan |
| 2 | Siklus Status Antrian | [Siklus Antrian](/alur/siklus-antrian.html) | Lima status dan transisinya |
| 3 | Integrasi Schedule ↔ Antrian | [Integrasi Schedule](/alur/integrasi-schedule.html) | Snapshot, slot, no-show |
| 4 | Transaksi ke Laporan Harian | [Transaksi ke Laporan](/alur/transaksi-ke-laporan.html) | Pipeline perakitan lembar |
| 5 | Arsitektur Sistem | [Arsitektur](/alur/arsitektur-sistem.html) | Komponen runtime |

## Cara membaca warna

Diagram memakai warna untuk makna, bukan hiasan:

| Warna | Arti |
|---|---|
| Biru | Proses atau langkah normal |
| Hijau | Status atau hasil akhir yang baik |
| Oranye | Titik keputusan |
| Merah | Pembatalan atau kegagalan |
| Abu-abu | Catatan, batasan, atau penjelasan |

Garis putus-putus berarti hubungan tidak langsung: koreksi, pembatalan, atau hal yang terjadi belakangan.

## Mengedit diagram

1. Unduh file `.drawio` dari tautan di bawah gambar.
2. Buka di [app.diagrams.net](https://app.diagrams.net) atau aplikasi draw.io.
3. Edit, lalu ekspor.
4. Untuk perubahan permanen, ubah `docs-site/scripts/build-diagrams.mjs` agar bisa diregenerasi.

Mengedit SVG langsung tidak disarankan karena akan tertimpa saat diagram dibangun ulang.

## Regenerasi

```bash
cd docs-site
npm run docs:diagrams
```

Perintah ini menulis ulang semua SVG dan `.drawio` ke `docs-site/public/diagrams/`.

## Ringkasan alur dalam teks

Kalau gambar tidak bisa dibuka:

1. **Jadwal** dibuat pagi hari, satu baris per truk.
2. **Truk datang**, antrian dibuat; rencana disalin sebagai snapshot.
3. **Status** bergerak satu langkah: MENUNGGU → IN_WH → PROSES → SELESAI.
4. **Pekerjaan** dicatat per orang, terpisah dari antrian.
5. **Lembar harian** dirakit dari transaksi.
6. **Laporan** membandingkan rencana dan kenyataan.

Versi lengkapnya ada di [Bisnis End-to-End](/alur/bisnis-end-to-end.html).
