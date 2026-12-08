# Picking Progress

Halaman ini memantau pengambilan barang per nomor DO. Fokusnya satu pertanyaan: dari seluruh barcode yang seharusnya diambil, berapa yang sudah selesai, dan berapa sisa waktunya.

## Satu baris = satu DO

Setiap baris berisi:

| Kolom | Arti |
|---|---|
| Tanggal | Tanggal pekerjaan picking |
| Nama Customer | Pemilik DO |
| DO Number | Nomor Delivery Order |
| Destination | Tujuan pengiriman |
| Volume | Volume dalam CBM |
| PL Time Release | Waktu release dari planning |
| Pick Qty | Target barcode yang harus diambil |
| Picked | Barcode yang sudah diambil |
| Remain | Sisa barcode |
| Progress | Persentase picked terhadap target |
| Nama Karyawan | Picker yang ditugaskan |
| Time Remaining | Sisa waktu berdasarkan SLA |
| Status | MENUNGGU, ON_PROCESS, SELESAI, BATAL |

## SLA per barcode

Batas waktu dihitung dari jumlah barcode, bukan dari jumlah DO. Nilai awalnya **2,5 menit per barcode**.

Contoh: DO dengan 40 barcode punya target waktu 100 menit. Kalau baru 30 barcode yang diambil dalam 60 menit, sisa waktunya masih 40 menit.

Cara ini dipakai karena satu DO bisa berisi 5 barcode atau 200 barcode. Menyamakan target untuk keduanya akan membuat angka tidak berarti.

## Membuat data picking

### Manual

1. Tekan **Tambah Transaksi**.
2. Isi tanggal, customer, nomor DO, destination, volume, PL time release, dan pick qty.
3. Simpan.

### Import Excel

1. Unduh template dari tombol **Template**.
2. Isi sesuai kolom.
3. Unggah lewat **Upload File Excel (.xlsx)**.
4. Periksa hasil per baris.

## Memulai picking

1. Pilih baris berstatus MENUNGGU.
2. Tekan **Start Picking**.
3. Pilih picker bila sudah ada.
4. Konfirmasi.

Status berubah menjadi **ON_PROCESS** dan waktu mulai tercatat.

Kalau picker belum ditentukan, pekerjaan tetap bisa dimulai; picker bisa diisi kemudian.

## Memperbarui jumlah yang sudah diambil

1. Buka baris yang sedang berjalan.
2. Pilih **Input Picked Qty**.
3. Masukkan jumlah kumulatif barcode yang sudah diambil.
4. Simpan.

Angka yang dimasukkan adalah **total sejauh ini**, bukan tambahan sejak input terakhir. Kalau tadi 30 lalu mengambil 5 lagi, isi 35.

Progress dan sisa waktu langsung dihitung ulang.

::: tip Kenapa kumulatif
Input tambahan rawan salah ketika dua orang mengisi bergantian. Dengan angka kumulatif, hasil akhirnya selalu bisa dicocokkan dengan hitungan fisik.
:::

## Menyelesaikan picking

1. Pastikan picked qty sudah sesuai.
2. Tekan **Finish**.
3. Konfirmasi.

Status menjadi **SELESAI** dan waktu selesai tercatat. Setelah itu picked qty tidak bisa diubah lagi.

## Membatalkan picking

Pembatalan wajib disertai alasan. Data tetap tersimpan dan tidak dihitung sebagai pekerjaan selesai.

Gunakan pembatalan ketika DO benar-benar tidak jadi dikerjakan, bukan ketika ada salah input jumlah. Untuk salah input, perbaiki angkanya.

## Catatan gudang

Role WAREHOUSE bisa menambahkan catatan pada baris picking, misalnya:

- *"Barcode 12–15 rusak, menunggu barang pengganti."*
- *"Sebagian barang di rak atas, butuh tangga."*

Catatan ini tidak mengubah angka, hanya menjelaskan keadaan.

## Cetak dan ekspor

**Print Picking Progress** menghasilkan lembar ringkasan berisi:

- total DO picking;
- total target barcode;
- total picked;
- persentase progress;
- daftar DO dengan status dan sisa waktu.

Lembar ini bisa dicetak per periode, misalnya satu shift atau satu hari.

**Export Excel** menghasilkan data mentah dengan pilihan kolom untuk diolah lebih lanjut.

## Time Remaining

Kolom ini menunjukkan sisa waktu terhadap SLA:

- Angka positif berarti masih ada waktu.
- Angka negatif berarti sudah melewati target.

Nilai dihitung dari waktu mulai dan jumlah barcode, bukan dari jam saat halaman dibuka. Jadi dua orang yang membuka halaman pada jam berbeda akan melihat sisa yang konsisten.

## Kalau progress tidak bergerak

1. Pastikan picked qty benar-benar bertambah. Angka kumulatif yang lebih kecil dari sebelumnya tidak akan menurunkan nilai.
2. Pastikan status ON_PROCESS. Baris MENUNGGU tidak punya hitungan waktu berjalan.
3. Muat ulang halaman.

Kalau angkanya masih tidak masuk akal, catat nomor DO dan laporkan ke tim IT.
