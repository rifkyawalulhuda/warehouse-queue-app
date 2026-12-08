# Schedule Pengiriman

Halaman ini menyimpan rencana truk. Satu baris jadwal = satu truk yang direncanakan datang pada tanggal tertentu.

## Struktur jadwal

```text
Shipment Schedule (tanggal + customer + tipe toko)
   └── Item 1  → satu truk
   └── Item 2  → satu truk
   └── Item 3  → satu truk
```

**Tipe toko** menentukan arah barang:

- **STORE_IN** — barang masuk.
- **STORE_OUT** — barang keluar.

Satu customer bisa punya dua jadwal pada tanggal yang sama, satu untuk masing-masing tipe toko.

## Membuat jadwal manual

1. Tekan **Tambah Schedule**.
2. Pilih tanggal, customer, dan tipe toko.
3. Tambahkan baris truk:
   - tipe truk (CDD, CDE, FUSO, WB, FT20, FT40, OTHER);
   - plat nomor;
   - transporter;
   - nama sopir;
   - nomor container (bisa lebih dari satu);
   - estimasi jam mulai dan selesai.
4. Simpan.

Baris tanpa plat nomor diperbolehkan, karena rencana sering dibuat sebelum truk ditentukan. Yang wajib adalah tipe truk.

## Import dari Excel

Untuk jadwal harian yang panjang, import lebih cepat daripada mengetik.

1. Unduh **Template Import** dari halaman schedule.
2. Isi template. Jangan mengubah nama kolom.
3. Tekan **Import**, pilih file.
4. Periksa hasil validasi per baris.

Sistem menolak baris yang tidak lengkap dan menampilkan alasannya. Baris yang lolos tetap masuk; Anda tidak perlu mengulang seluruh file.

Setiap import dicatat di **log import**: siapa, kapan, berapa baris berhasil, berapa gagal.

::: warning Satu file, satu customer dan tanggal
Template mengikuti satu jadwal (tanggal + customer + tipe toko). Untuk beberapa customer, buat beberapa file atau beberapa jadwal.
:::

## Mengubah jadwal

Jadwal bisa diubah selama barisnya belum dipakai antrian aktif.

Kalau baris sudah LINKED:

- perubahan jam rencana tidak memengaruhi antrian yang sudah berjalan;
- plat dan customer pada antrian tidak berubah, karena sudah disalin sebagai snapshot;
- perubahan tetap berguna untuk baris lain dalam jadwal yang sama.

## Menghapus jadwal

Hapus ditolak bila masih ada antrian yang menautkan barisnya. Urutannya:

1. Batalkan atau selesaikan antriannya.
2. Baru hapus jadwalnya.

Aturan ini mencegah laporan kehilangan jejak rencana yang pernah dipakai.

## Status baris jadwal

| Status | Arti |
|---|---|
| PLANNED | Belum ada truk |
| LINKED | Sudah dipakai antrian |
| NO_SHOW | Truk tidak datang |
| NO_SHOW_CLOSED | Ditutup admin |

Baris berstatus **NO_SHOW** muncul setelah lewat estimasi selesai ditambah grace period. Admin memutuskan apakah menutupnya menjadi NO_SHOW_CLOSED atau membiarkannya untuk truk yang datang terlambat.

## Melihat ringkasan

Halaman menyediakan:

- **Print Summary** — ringkasan jadwal siap cetak;
- **Export** — unduh ke Excel dengan pilihan kolom.

Ringkasan cetak dipakai saat briefing pagi: berapa truk hari ini, customer mana, jam berapa.

## Jam rencana dan jam aktual

Jam rencana di halaman ini adalah **target**, bukan janji. Yang dinilai di laporan adalah selisih antara target dan kenyataan, dihitung dari snapshot pada antrian.

Kalau rencana berubah setelah truk datang, laporan tetap memakai rencana yang tercatat saat antrian dibuat. Ini disengaja agar angka historis tidak bergeser.

## Tips menyusun jadwal

- Isi estimasi jam selesai, bukan hanya jam mulai. Tanpa jam selesai, no-show tidak bisa dihitung.
- Kelompokkan truk dengan gate yang sama berdekatan agar tidak menumpuk.
- Sisakan jeda antar truk; jadwal yang terlalu rapat akan selalu terlihat terlambat.
- Periksa status baris besok pagi sebelum membuat antrian pertama.

## Kalau import gagal

| Pesan | Arti |
|---|---|
| Kolom tidak dikenali | Nama kolom di file diubah |
| Tipe truk tidak valid | Nilai di luar daftar yang didukung |
| Tanggal tidak valid | Format tanggal bukan tanggal Excel |
| Customer tidak ditemukan | Customer belum ada di master |

Perbaiki file, lalu import ulang. Baris yang sudah masuk tidak terduplikasi karena setiap import membuat jadwal baru; kalau ragu, periksa daftar jadwal lebih dulu.
