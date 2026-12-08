# Antrian Truk

Halaman ini adalah tempat kerja utama. Semua truk yang datang dicatat di sini, dan semua perpindahan status dilakukan dari sini.

## Tampilan

Halaman berisi:

- **Kartu ringkasan status** di atas — klik salah satu untuk memfilter tabel.
- **Filter** tanggal, kategori, status, dan pencarian bebas.
- **Tabel antrian** dengan kolom waktu, customer, sopir, truk, gate, dan status.
- **Tombol aksi** per baris.
- **Drawer detail** yang terbuka dari sisi kanan.

Di layar kecil, tabel berubah menjadi daftar kartu agar tetap terbaca di ponsel.

## Mencatat truk yang datang

1. Tekan **Tambah Antrian**.
2. Pilih sumber data:
   - **Dari jadwal** — cari dan pilih baris jadwal yang belum terpakai. Data truk terisi otomatis.
   - **Manual** — isi sendiri semua data truk.
3. Periksa kategori: **RECEIVING** atau **DELIVERY**.
4. Isi nama sopir dan nomor polisi. Nomor telepon, transporter, dan container opsional.
5. Atur **waktu registrasi** bila truk sebenarnya datang lebih awal. Batas mundurnya mengikuti pengaturan backdate.
6. Simpan.

Setelah tersimpan, antrian berstatus **MENUNGGU** dan langsung tampil di layar display.

::: tip Pilih jadwal bila ada
Membuat antrian dari jadwal membuat laporan ketepatan waktu bisa dihitung. Antrian manual tetap sah, tetapi tidak punya pembanding rencana.
:::

## Memanggil truk ke gate

1. Cari antrian berstatus MENUNGGU.
2. Buka aksi, pilih **Panggil**.
3. Pilih gate: **WH1**, **WH2**, atau **DG**.
4. Konfirmasi.

Gate yang dipilih tampil di kolom Gate dan di layar display, sehingga sopir tahu harus ke mana.

## Mencatat masuk gudang

Saat truk benar-benar masuk area gudang, ubah status ke **IN_WH**. Waktu masuk tercatat otomatis dan tidak bisa diedit manual; yang bisa dikoreksi hanyalah statusnya.

## Memulai pekerjaan

Ubah status ke **PROSES**. Pada tahap ini Anda bisa menunjuk **picker** (karyawan yang mengerjakan). Waktu mulai tercatat.

## Menyelesaikan pekerjaan

1. Ubah status ke **SELESAI**.
2. Pilih **jenis pekerjaan** (loading type). Wajib diisi.
3. Simpan.

Waktu selesai tercatat. Setelah ini antrian bersifat final.

## Membatalkan antrian

Pembatalan hanya tersedia untuk status MENUNGGU dan IN_WH.

1. Buka aksi, pilih **Batal**.
2. Tulis alasan yang jelas.
3. Konfirmasi.

Alasan wajib diisi. Kalau antrian terhubung ke jadwal, slot jadwalnya otomatis bebas lagi dan bisa dipakai truk lain.

Contoh alasan yang berguna: *"Salah input, truk B 1234 XY yang datang, bukan B 5678 ZZ."*

Contoh alasan yang tidak berguna: *"batal"*.

## Mengoreksi salah klik

Kalau status terlanjur maju, mundurkan satu langkah lewat aksi status. Urutannya:

```text
SELESAI → PROSES → IN_WH → MENUNGGU
```

Timestamp lama tetap tersimpan di log. Setelah dikoreksi, jalankan lagi langkah yang benar.

## Melihat detail dan riwayat

Klik baris untuk membuka drawer. Isinya:

- data truk, customer, gate, dan picker;
- empat waktu: registrasi, masuk gudang, mulai, selesai;
- total waktu dari registrasi sampai selesai;
- perbandingan rencana vs aktual, bila terhubung jadwal;
- SLA menunggu dan SLA proses;
- catatan CS dan catatan gudang;
- keterangan batal;
- **Timeline Status** dan log perubahan lengkap.

Bagian **Rencana vs Aktual** menampilkan selisih dalam menit. Nilai positif berarti lebih lambat dari rencana.

## Catatan gudang

Role WAREHOUSE punya kolom catatan terpisah dari catatan CS. Isinya untuk hal operasional, misalnya:

- *"Barang di rak 12 belum siap, menunggu forklift."*
- *"Container 40ft, butuh dua kali stuffing."*

Catatan gudang tidak bisa diubah setelah antrian SELESAI atau BATAL. Tujuannya agar catatan yang menempel pada pekerjaan selesai tidak berubah belakangan.

## Mencari dan memfilter

- **Pencarian** mencocokkan nomor polisi, nama sopir, customer, dan nomor container.
- **Filter tanggal** memakai rentang, bukan hanya satu hari.
- **Filter status** bisa digabung dengan kategori.
- **Kartu status** di atas tabel berfungsi sebagai filter cepat; klik lagi untuk melepas.

Filter tersimpan di URL. Artinya, tautan hasil filter bisa dikirim ke rekan kerja dan membuka tampilan yang sama.

## Tampilan ponsel

Rute `/antrian-truk/mobile` menyediakan tampilan khusus ponsel untuk petugas lapangan. Tampilannya lebih ringkas: kartu per antrian dengan tombol aksi besar, cocok dipakai sambil berjalan di area gudang.

## Ekspor

Tombol **Export** membuka dialog pilihan kolom dan rentang. File Excel dibuat di latar belakang; unduh dari notifikasi atau dari halaman riwayat export. Detail di [Export Excel](/pengguna/export-excel.html).

## Kesalahan yang sering terjadi

| Gejala | Penyebab | Solusi |
|---|---|---|
| Tombol Batal tidak muncul | Status sudah PROSES | Koreksi status dulu, baru batalkan |
| Gate tidak bisa diubah | Sudah IN_WH | Hanya bisa diubah sebelum masuk gudang |
| Tidak bisa memilih jadwal | Slot sudah LINKED | Pilih baris lain atau buat antrian manual |
| Waktu registrasi ditolak | Melewati batas backdate | Periksa pengaturan, atau catat tanpa backdate |
| Data tidak muncul di display | Filter status atau tanggal di layar display | Muat ulang halaman display |

Kalau masalahnya bukan di tabel ini, lanjut ke [Troubleshooting](/it/troubleshooting.html).
