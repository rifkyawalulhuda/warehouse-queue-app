# Export Excel

Empat modul punya tombol Export: Antrian Truk, Picking Progress, Schedule Pengiriman, dan Report Schedule vs Aktual. Semuanya memakai mekanisme yang sama.

## Jenis export

| Jenis | Isi |
|---|---|
| Antrian Truk | Data antrian sesuai filter |
| Picking Progress | Data picking per DO |
| Schedule Pengiriman | Baris jadwal sesuai filter |
| Report Schedule vs Aktual | Dua tabel plus ringkasan |

## Dua jalur: langsung atau latar belakang

Saat menekan Export, sistem menghitung jumlah baris lebih dulu.

**Sampai 5.000 baris** — file dibuat langsung dan unduhan mulai dalam beberapa detik.

**Lebih dari 5.000 baris** — export masuk antrean dan dikerjakan di latar belakang. Anda bisa menutup dialog dan melanjutkan pekerjaan. Notifikasi muncul saat file siap.

Ambang 5.000 baris dipilih agar permintaan besar tidak menahan browser. Membuat file 100.000 baris bisa memakan puluhan detik, dan menunggu tanpa umpan balik terasa seperti aplikasi macet.

## Status export

| Status | Arti |
|---|---|
| MENUNGGU | Dalam antrean |
| PROSES | Sedang dibuat |
| SELESAI | File siap diunduh |
| GAGAL | Pembuatan gagal |

Kalau status GAGAL, coba lagi dengan rentang lebih kecil. Kalau tetap gagal, catat periode dan jenis export, lalu laporkan ke tim IT.

## Masa berlaku file

File export disimpan **24 jam**, lalu dihapus otomatis. Unduh sebelum kedaluwarsa.

Kalau file sudah hilang, buat export baru. Tidak ada arsip permanen di server; arsip sebaiknya disimpan di komputer atau drive bersama.

## Memilih kolom

Dialog export memungkinkan memilih kolom yang ingin dimasukkan. Berguna ketika file akan dibuka di Excel untuk diolah lebih lanjut.

Untuk keperluan arsip, pilih semua kolom. Untuk keperluan presentasi, pilih yang penting saja agar file mudah dibaca.

## Format file

File berformat `.xlsx` dengan:

- baris judul berisi nama laporan dan periode;
- header kolom berwarna;
- lebar kolom yang disesuaikan;
- angka sebagai angka, bukan teks;
- tanggal dalam format lokal.

File bisa langsung dibuka di Excel, LibreOffice, atau Google Sheets tanpa penyesuaian.

## Kenapa angka export berbeda dari layar

**Filter.** Export memakai filter yang aktif saat tombol ditekan. Kalau filter diubah setelahnya, export tidak ikut berubah.

**Waktu.** Export menangkap data pada saat file dibuat. Antrian yang berubah setelah itu tidak tercermin.

**Baris otomatis.** Antrian auto-complete dan walk-in tetap disertakan dengan penandanya.

**Pembulatan.** Layar menampilkan persentase bulat; file menyimpan nilai penuh.

## Praktik yang disarankan

- Beri nama file dengan tanggal, misalnya `antrian_2026-12-08.xlsx`. Nama bawaan sudah memuat tanggal, tetapi menambahkan keterangan periode memudahkan pencarian.
- Simpan di folder bersama, bukan hanya di Downloads.
- Untuk laporan bulanan, ekspor sekali di awal bulan berikutnya setelah semua koreksi selesai.
- Jangan mengekspor ulang berkali-kali untuk data yang sama; setiap file memakai ruang disk server.

## Kalau unduhan tidak mulai

1. Periksa apakah browser memblokir unduhan otomatis.
2. Buka halaman riwayat export dan unduh dari sana.
3. Periksa apakah file sudah lewat 24 jam.
4. Coba lagi dengan rentang tanggal lebih pendek.

## Batasan

- Tidak ada penjadwalan export otomatis.
- Tidak ada pengiriman file lewat email.
- File disimpan di server, bukan di cloud.
- Satu export berjalan pada satu waktu; permintaan berikutnya menunggu.

Kalau kebutuhan sudah berkembang ke arah itu, bicarakan dengan tim IT sebelum menambah integrasi.
