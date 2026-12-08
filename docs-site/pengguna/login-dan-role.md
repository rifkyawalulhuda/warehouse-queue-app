# Login & Role

## Masuk ke aplikasi

1. Buka alamat aplikasi, misalnya `http://192.168.1.10/` atau `http://localhost:5000` saat development.
2. Halaman login terbuka otomatis bila belum ada sesi.
3. Isi **username** dan **password**.
4. Tekan **Masuk**.

Setelah berhasil, aplikasi membuka halaman yang tadi diminta. Kalau tadi membuka `/antrian-truk`, ke sanalah Anda dikembalikan, bukan ke dashboard.

Sesi berlaku 12 jam. Setelah itu Anda diminta login lagi. Menutup browser tidak selalu mengakhiri sesi, jadi biasakan menekan **Keluar** di komputer bersama.

## Kalau lupa password

Tidak ada fitur reset mandiri. Hubungi admin; admin dapat mengganti password lewat menu **Master Admin**.

Untuk pemasangan baru, akun bawaan adalah:

| Username | Password |
|---|---|
| `admin` | `admin123` |

Ganti password ini segera setelah instalasi. Password bawaan ada di dokumentasi publik dan tidak boleh dipakai di produksi.

## Tiga role dan batasnya

### ADMIN

Melihat semua menu. Yang khas untuk admin:

- mengelola pengaturan sistem;
- menutup jadwal no-show;
- membuka kembali transaksi pekerjaan yang sudah selesai;
- mengelola akun admin lain.

### CS

Fokus pada perencanaan dan administrasi:

- membuat, mengubah, menghapus jadwal;
- import jadwal dari Excel;
- membuat dan mengubah antrian;
- melihat dan mengekspor laporan.

CS tidak bisa mengubah pengaturan dan tidak bisa menutup no-show.

### WAREHOUSE

Fokus pada lapangan:

- memanggil truk ke gate;
- mencatat masuk gudang, mulai kerja, dan selesai;
- mengisi catatan gudang pada antrian dan picking;
- mencatat progres picking dan transaksi pekerjaan.

## Menu yang terlihat

Menu menyesuaikan role. Yang tidak boleh diakses tidak ditampilkan, bukan hanya dinonaktifkan.

| Menu | ADMIN | CS | WAREHOUSE |
|---|---|---|---|
| Dashboard | ✓ | ✓ | ✓ |
| Antrian Truk | ✓ | ✓ | ✓ |
| Schedule Pengiriman | ✓ | ✓ | ✓ |
| Picking Progress | ✓ | ✓ | ✓ |
| Transaksi Pekerjaan | ✓ | ✓ | ✓ |
| Daily Job Activity | ✓ | ✓ | ✓ |
| Report Schedule vs Aktual | ✓ | ✓ | ✓ |
| Master Gate | ✓ | ✓ | ✓ |
| Master Customer | ✓ | — | — |
| Master Karyawan | ✓ | — | — |
| Master Transporter | ✓ | — | — |
| Master Admin | ✓ | — | — |
| Pengaturan Sistem | ✓ | — | — |

Menyembunyikan menu bukan pengamanan. Backend tetap memeriksa role pada setiap endpoint, jadi mengetik URL langsung pun tetap ditolak.

## Kalau akses ditolak

Pesan seperti *"Role tidak diizinkan"* berarti akun Anda tidak punya hak untuk aksi itu. Ini bukan kerusakan.

Yang bisa dilakukan:

1. Pastikan Anda login dengan akun yang benar.
2. Minta admin menyesuaikan role bila memang tugas Anda.
3. Jangan memakai akun orang lain; jejak audit akan mencatat nama yang salah.

## Keamanan akun

- Satu orang, satu akun. Jangan berbagi login antar shift.
- Password minimal 8 karakter, tidak memakai nama sendiri.
- Keluar setelah memakai komputer bersama.
- Jangan menyimpan password di catatan tempel di meja.

Semua aksi penting — perubahan status, pembatalan, penutupan no-show — tercatat bersama nama pengguna yang melakukannya.
