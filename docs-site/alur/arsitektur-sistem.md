# Arsitektur Sistem

Halaman ini melihat sistem dari sisi komponen: apa saja yang berjalan, bagaimana mereka berbicara, dan di mana data disimpan.

<DiagramFigure
  src="/diagrams/05-arsitektur-sistem.svg"
  drawio="/diagrams/05-arsitektur-sistem.drawio"
  alt="Diagram arsitektur sistem warehouse queue"
  caption="Gambar 5. Browser, frontend, API, database, dan job latar belakang dalam satu proses backend."
/>

## Komponen

### Frontend

Aplikasi Vue 3 yang dibangun dengan Vite. Semua halaman berada di satu aplikasi: dashboard, antrian, schedule, picking, transaksi, laporan, master data, dan pengaturan.

Halaman display antrian berada di rute terpisah dan tidak memerlukan login, karena tujuannya ditampilkan di layar TV area tunggu.

### Backend

Satu proses Node.js dengan Express. Isinya:

- route — daftar endpoint;
- controller — menerima request dan mengirim respons;
- service — aturan bisnis dan perhitungan;
- middleware — autentikasi, otorisasi role, validasi payload;
- job — tugas berkala yang berjalan di proses yang sama.

Tidak ada pemisahan service menjadi beberapa aplikasi. Untuk skala satu gudang, satu proses lebih mudah dirawat dan di-backup.

### Database

PostgreSQL menyimpan semua data. Prisma menjadi satu-satunya jalur akses, sehingga perubahan skema tercatat sebagai migrasi dan tidak ada query liar yang lolos.

### Penyimpanan file

File Excel hasil export disimpan di folder `backend/exports/`. Tidak ada object storage. File otomatis dihapus setelah 24 jam oleh job pembersihan.

## Aliran satu permintaan

```text
1. Browser membuka halaman
2. Halaman mengirim request + token JWT
3. authMiddleware memeriksa tanda tangan dan masa berlaku token
4. roleMiddleware memeriksa apakah role boleh mengakses endpoint
5. validateMiddleware memeriksa bentuk payload
6. Controller memanggil service
7. Service membaca/menulis lewat Prisma
8. Respons JSON kembali ke halaman
```

Kalau salah satu langkah 3–5 gagal, request berhenti di situ dan tidak pernah mencapai database.

## Tiga job yang berjalan sendiri

| Job | Kapan | Dampak |
|---|---|---|
| Auto-complete antrian | Setiap jam | Menutup antrian berumur > 3 hari |
| No-show jadwal | Setiap jam | Menandai slot yang truknya tidak datang |
| Pembersihan export | Setiap jam | Menghapus file lebih dari 24 jam |

Ketiganya berjalan di proses backend. Kalau backend dimatikan, job berhenti; saat dinyalakan lagi, job langsung dijalankan sekali di awal sebelum masuk interval.

## Yang sengaja tidak ada

**Tanpa cache.** Semua halaman membaca database. Untuk volume satu gudang, ini cukup, dan tidak ada data basi yang harus dijelaskan.

**Tanpa antrian pesan.** Export besar dikerjakan di latar belakang dengan status di database, bukan dengan broker.

**Tanpa microservice.** Tidak ada keuntungan memisahkan modul yang semuanya memakai database yang sama dan dirawat oleh tim kecil.

**Tanpa penyimpanan file terpusat.** Kalau nanti aplikasi dijalankan di lebih dari satu server, folder `exports/` harus dibagi atau diganti object storage.

## Titik yang perlu diperhatikan saat berkembang

1. **Folder export lokal.** Multi-server akan membuat file tidak ditemukan bila request berikutnya mendarat di server lain.
2. **Job di dalam proses.** Menjalankan dua instance backend berarti job berjalan dua kali. Saat ini aman karena operasinya idempoten, tetapi tetap perlu kesadaran.
3. **Backup database.** Satu-satunya sumber kebenaran. Tanpa backup, tidak ada yang bisa dipulihkan.
4. **Zona waktu server.** Laporan dan job memakai jam server. Jam yang meleset akan menggeser tanggal.

Detail operasional ada di [Arsitektur Sistem (IT)](/it/arsitektur-sistem.html) dan [Job Terjadwal](/it/job-terjadwal.html).
