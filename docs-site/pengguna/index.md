# Panduan Pengguna

Bagian ini ditulis untuk orang yang memakai aplikasi setiap hari: staf CS, petugas gudang, dan admin. Tidak ada istilah teknis yang tidak perlu.

## Mulai dari mana

Kalau baru pertama kali, baca berurutan:

1. [Login & Role](/pengguna/login-dan-role.html) — cara masuk dan apa yang boleh dilakukan tiap role.
2. [Dashboard](/pengguna/dashboard.html) — membaca angka ringkasan.
3. [Antrian Truk](/pengguna/antrian-truk.html) — pekerjaan utama harian.
4. [SOP Harian](/pengguna/sop-harian.html) — urutan kerja dari pagi sampai tutup.

Selanjutnya tinggal membuka halaman sesuai kebutuhan.

## Peta modul

| Halaman | Dipakai untuk | Role |
|---|---|---|
| [Dashboard](/pengguna/dashboard.html) | Melihat ringkasan hari ini dan bulan ini | Semua |
| [Antrian Truk](/pengguna/antrian-truk.html) | Mencatat truk, memanggil, memindahkan status | Semua |
| [Display Antrian](/pengguna/display-antrian.html) | Layar TV untuk sopir | Tanpa login |
| [Schedule Pengiriman](/pengguna/schedule-pengiriman.html) | Rencana truk per tanggal, import Excel | Semua |
| [Picking Progress](/pengguna/picking-progress.html) | Progres pengambilan barang per DO | Semua |
| [Transaksi Pekerjaan](/pengguna/transaksi-pekerjaan.html) | Catatan kerja per karyawan | Semua |
| [Daily Job Activity](/pengguna/daily-job-activity.html) | Rekap harian siap cetak | Semua |
| [Report Schedule vs Aktual](/pengguna/report-schedule-vs-aktual.html) | Ketepatan jadwal | Semua |
| [Master Data](/pengguna/master-data.html) | Customer, gate, karyawan, transporter, admin | ADMIN (gate: semua) |
| [Pengaturan Sistem](/pengguna/pengaturan-sistem.html) | Toleransi dan batas waktu | ADMIN |
| [Export Excel](/pengguna/export-excel.html) | Mengunduh data ke Excel | Semua |

## Tiga role

| Role | Fokus utama | Boleh mengelola master? |
|---|---|---|
| **ADMIN** | Semua modul, pengaturan, keputusan no-show | Ya, semua |
| **CS** | Jadwal, antrian, laporan | Tidak |
| **WAREHOUSE** | Antrian lapangan, picking, catatan gudang | Tidak |

Perbedaan yang paling terasa di lapangan:

- **Warehouse** bisa mengisi *Catatan Gudang*, role lain tidak.
- **CS dan Admin** bisa membuat dan mengubah jadwal.
- **Hanya Admin** bisa menutup no-show dan mengubah pengaturan.

## Singkatan yang sering muncul

| Singkatan | Arti |
|---|---|
| DO | Delivery Order |
| WH | Warehouse (gudang) |
| IN_WH | Status truk sudah masuk gudang |
| SLA | Batas waktu wajar untuk suatu tahap |
| No-show | Truk yang dijadwalkan tetapi tidak datang |
| Picking | Pengambilan barang dari rak |
| Stuffing | Memasukkan barang ke container |

Daftar lengkap ada di [Glosarium](/referensi/glosarium.html).

## Kebiasaan yang membuat data tetap sehat

- Catat kedatangan saat truk benar-benar tiba, bukan di akhir shift.
- Jangan menutup antrian yang belum selesai hanya agar tampilan bersih.
- Kalau salah klik, mundurkan satu langkah; jangan membuat antrian baru.
- Kalau membatalkan, tulis alasan yang bisa dipahami orang lain enam bulan kemudian.
- Periksa halaman display setelah mengubah antrian, terutama di jam sibuk.

Kalau ada yang tidak sesuai, lihat [FAQ Pengguna](/pengguna/faq.html) sebelum menghubungi tim IT.
