# Master Data

Master data adalah daftar acuan yang dipakai modul lain. Kalau datanya salah di sini, kesalahannya menjalar ke antrian, jadwal, dan laporan.

## Customer

Dipakai oleh schedule, antrian, picking, dan laporan.

Field utama: kode, nama, alamat, kontak.

**Menambah:** buka Master Customer, tekan Tambah, isi kode dan nama. Kode harus unik.

**Mengubah:** klik baris, ubah, simpan. Perubahan nama langsung terlihat di data lama karena relasi memakai ID, bukan nama.

**Menghapus:** ditolak bila customer sudah dipakai jadwal, antrian, atau picking. Ini mencegah data yatim. Kalau customer sudah tidak aktif, biarkan saja; data lama butuh namanya.

Tersedia template import dan export Excel.

## Gate

Dipakai saat memanggil truk.

Field: nomor gate, area, warehouse.

Nilai warehouse mengikuti enum: **WH1**, **WH2**, **DG**.

Gate dengan area terisi akan memicu suara panggilan di layar display. Gate tanpa area tetap bisa dipakai, tetapi tidak memicu panggilan suara.

::: tip Periksa area gate
Kalau suara panggilan tidak berbunyi padahal status sudah IN_WH, area gate hampir selalu penyebabnya.
:::

## Karyawan

Dipakai sebagai picker, tallyman, dan operator forklift.

Field: nama, posisi, kontak.

Posisi mengikuti enum: **FOREMAN**, **TALLYMAN**, **OPR_FORKLIFT**.

Karyawan tidak bisa dihapus bila sudah dipakai antrian atau transaksi. Yang bisa dilakukan adalah membiarkannya tidak dipilih lagi.

## Transporter

Dipakai di jadwal dan antrian. Field: nama, kontak.

Transporter yang dihapus akan melepas tautan pada antrian lama (relasi diset null), jadi riwayat tetap aman.

## Admin

Akun yang bisa login.

Field: nama, jabatan, telepon, username, password, role.

| Role | Akses |
|---|---|
| ADMIN | Semua |
| CS | Operasional dan jadwal |
| WAREHOUSE | Operasional lapangan |

**Mengganti password:** buka akun, isi password baru, simpan. Tidak ada reset mandiri, jadi admin adalah satu-satunya jalan.

**Menonaktifkan akun:** ubah role atau hapus. Menghapus akun tidak menghapus jejak aksinya; log menyimpan nama pengguna saat aksi terjadi.

## Aturan yang berlaku di semua master

1. **Kode dan nama unik** pada entitas yang punya kode.
2. **Hapus ditolak** bila data sudah dipakai. Ini bukan bug, melainkan perlindungan integritas.
3. **Import Excel** memvalidasi per baris dan melaporkan baris yang gagal.
4. **Export Excel** mengikuti filter yang aktif.
5. **Perubahan nama** tidak mengubah dokumen lama yang sudah tersimpan sebagai snapshot.

## Urutan pengisian saat instalasi baru

1. Customer
2. Gate
3. Karyawan
4. Transporter
5. Admin

Urutan ini penting karena jadwal membutuhkan customer dan transporter, sedangkan antrian membutuhkan gate.

## Kesalahan umum

| Gejala | Penyebab | Solusi |
|---|---|---|
| Tidak bisa hapus customer | Sudah dipakai | Biarkan, atau nonaktifkan |
| Gate tidak muncul di pilihan | Data belum dibuat | Tambah di Master Gate |
| Nama karyawan salah ejaan | Sudah dipakai transaksi | Perbaiki nama; transaksi lama menampilkan nama tersimpan |
| Tidak bisa login akun baru | Password belum diisi | Edit akun, isi password |
| Import gagal semua | Nama kolom diubah | Unduh ulang template |
