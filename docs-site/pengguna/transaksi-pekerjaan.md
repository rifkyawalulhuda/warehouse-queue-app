# Transaksi Pekerjaan

Halaman ini mencatat pekerjaan per orang: siapa mengerjakan apa, pada truk apa, kapan mulai dan selesainya. Data di sini menjadi bahan [Daily Job Activity](/pengguna/daily-job-activity.html).

## Satu transaksi = satu pekerjaan satu orang

Contoh: Budi sebagai tallyman menerima truk CDD selama 45 menit. Itu satu transaksi.

Kalau truk yang sama juga ditangani Andi sebagai operator forklift, itu transaksi kedua. Keduanya akan dipasangkan di lembar harian karena waktunya beririsan.

## Field penting

| Field | Arti |
|---|---|
| Tanggal | Tanggal pekerjaan |
| Jenis pekerjaan | RECEIVING, DELIVERY, PICKING, STUFFING |
| Peran | TALLYMAN atau OPR_FORKLIFT |
| Karyawan | Nama pekerja |
| Tipe truk | CDD, CDE, FUSO, WB, FT20, FT40, OTHER |
| Qty | Jumlah unit |
| Total DO / Total Member | Untuk picking dan stuffing |
| Jam mulai, jam selesai | Waktu kerja |
| Status | DRAFT, PROSES, SELESAI, BATAL |

## Membuat transaksi

1. Tekan **Tambah Transaksi**.
2. Pilih tanggal.
3. Pilih jenis pekerjaan.
4. Pilih karyawan dan perannya.
5. Pilih tipe truk dan isi qty.
6. Simpan sebagai DRAFT, lalu konfirmasi saat pekerjaan benar-benar dimulai.

Transaksi DRAFT belum punya jam mulai dan tidak muncul di lembar harian.

## Empat status

```text
DRAFT ──Konfirmasi──▶ PROSES ──Selesai──▶ SELESAI
   │                     │
   └────Batalkan─────────┴──────────────▶ BATAL
```

| Status | Arti |
|---|---|
| DRAFT | Disiapkan, belum berjalan |
| PROSES | Berjalan, `startAt` sudah terisi |
| SELESAI | Selesai, `finishAt` sudah terisi |
| BATAL | Tidak jadi dikerjakan |

Hanya transaksi yang bukan BATAL yang masuk perhitungan laporan.

## Konfirmasi mulai

Menekan **Konfirmasi** mengisi `startAt` dengan waktu saat ini dan memindahkan status ke PROSES.

Kalau pekerjaan sebenarnya mulai lebih awal, waktu mulai bisa disesuaikan lewat edit sebelum konfirmasi berikutnya.

## Menyelesaikan

1. Buka transaksi berstatus PROSES.
2. Tekan **Finish**.
3. Periksa jam selesai.
4. Konfirmasi.

Status menjadi SELESAI dan masuk lembar harian.

## Membatalkan

Pembatalan wajib disertai alasan. Data tetap ada, hanya tidak dihitung.

Gunakan untuk pekerjaan yang benar-benar tidak jadi. Kalau hanya salah input angka, edit transaksinya.

## Aturan satu orang satu waktu

Satu karyawan tidak boleh punya dua transaksi PROSES yang jamnya bertabrakan. Kalau terjadi, sistem menolak dengan pesan **EMPLOYEE_OVERLAP**.

Pesan ini muncul ketika:

- nama yang sama dipilih untuk dua pekerjaan pada jam yang sama;
- jam selesai satu transaksi lebih lambat dari jam mulai transaksi berikutnya.

Perbaikannya: koreksi jam, atau ganti nama karyawan bila memang orang berbeda.

## Reopen (khusus ADMIN)

Transaksi SELESAI bisa dibuka kembali oleh ADMIN. Statusnya kembali PROSES dan jam selesainya dihapus.

Dipakai ketika transaksi ditutup terlalu cepat atau jam selesainya salah. Setelah dikoreksi, selesaikan lagi.

Reopen tidak menghapus log. Siapa membuka dan kapan tetap tercatat.

## Melihat detail

Klik baris untuk membuka drawer berisi:

- data lengkap transaksi;
- riwayat status;
- siapa yang membuat dan mengubah;
- catatan konfirmasi dan alasan batal.

## Ekspor

Tombol **Export** mengunduh daftar transaksi ke Excel sesuai filter yang aktif. Berguna untuk mencocokkan data sebelum rapat.

## Hubungan dengan antrian

Transaksi pekerjaan **tidak** otomatis dibuat dari antrian. Keduanya dicatat terpisah:

- antrian mencatat truk dan waktunya;
- transaksi mencatat tenaga kerja yang menanganinya.

Pemisahan ini disengaja. Satu truk bisa ditangani beberapa orang, dan satu orang bisa menangani beberapa truk dalam satu jam. Menggabungkannya akan memaksa satu model yang tidak cocok untuk keduanya.

## Kesalahan yang sering terjadi

| Gejala | Penyebab | Solusi |
|---|---|---|
| Tidak muncul di lembar harian | Masih DRAFT | Konfirmasi dulu |
| Tidak bisa finish | Status masih DRAFT | Konfirmasi, lalu finish |
| Ditolak EMPLOYEE_OVERLAP | Jam bertabrakan dengan transaksi lain | Koreksi jam atau ganti karyawan |
| Angka unit berbeda dari hitungan | Tipe truk salah | Perbaiki tipe truk |
| Tombol reopen tidak ada | Role bukan ADMIN | Minta admin membuka |
