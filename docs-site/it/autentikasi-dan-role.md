# Autentikasi & Otorisasi

Sistem memakai JWT stateless. Tidak ada session store, tidak ada refresh token, dan logout tidak membatalkan token di server.

## Alur login

```text
1. POST /api/auth/login { username, password }
2. Cari AdminUser berdasarkan username
3. Bandingkan password dengan bcrypt
4. Buat JWT berisi sub, role, username, name
5. Kembalikan token + profil
6. Frontend menyimpan token dan mengirimnya di setiap request
```

Password disimpan sebagai hash bcrypt dengan cost 10. Ada jalur kompatibilitas untuk password lama yang masih plaintext: saat login berhasil, hash dibuat otomatis. Ini hanya untuk data lama; akun baru selalu di-hash.

## Isi token

```json
{
  "sub": "<user id>",
  "role": "ADMIN",
  "username": "admin",
  "name": "Admin",
  "iat": 1765000000,
  "exp": 1765043200
}
```

Masa berlaku mengikuti `JWT_EXPIRES_IN`, bawaan `12h`.

## Verifikasi

`authMiddleware`:

1. Membaca header `Authorization`.
2. Memastikan skema `Bearer`.
3. Memverifikasi tanda tangan dengan `JWT_SECRET`.
4. Menaruh payload di `req.user`.

Kegagalan menghasilkan `401` dengan pesan `Unauthorized` atau `Token tidak valid atau kadaluarsa`.

## Otorisasi per role

`requireRole(...roles)` membaca `req.user.role` dan menolak dengan `403 Forbidden` bila tidak cocok.

Pola yang konsisten di seluruh aplikasi:

| Operasi | Role |
|---|---|
| Baca daftar dan detail | ADMIN, CS, WAREHOUSE |
| Tulis master data | ADMIN |
| Kelola akun admin | ADMIN |
| Ubah pengaturan | ADMIN |
| Catatan gudang | WAREHOUSE |
| Tutup no-show | ADMIN |
| Reopen transaksi | ADMIN |
| Batal transaksi | ADMIN |
| Buat/ubah jadwal | ADMIN, CS |

Pengecualian yang perlu diingat:

- `GET /api/gates` terbuka untuk semua role karena dipakai saat memanggil truk;
- menu Master Gate tampil untuk semua role, tetapi penulisan tetap ADMIN;
- `GET /api/employees` terbuka untuk semua role karena dipakai memilih picker dan tallyman.

## Mengapa role di token, bukan di database

Karena setiap request tidak perlu query tambahan. Konsekuensinya: perubahan role baru berlaku setelah pengguna login ulang.

Kalau role seseorang diturunkan sementara tokennya masih aktif, ia masih memegang akses lama sampai 12 jam. Untuk penanganan mendesak:

1. Hapus atau nonaktifkan akunnya, lalu pastikan token lama tidak bisa dipakai — saat ini penghapusan akun tidak otomatis membatalkan token, jadi ini adalah celah yang perlu disadari;
2. Ganti `JWT_SECRET`, yang membatalkan semua token sekaligus, lalu semua pengguna login ulang.

Mengganti `JWT_SECRET` adalah tombol darurat, bukan prosedur harian.

## Logout

`POST /api/auth/logout` hanya mengembalikan sukses. Frontend menghapus token dari penyimpanan.

Artinya, token yang sudah terlanjur bocor tetap bisa dipakai sampai kedaluwarsa. Kalau ada indikasi kebocoran, ganti `JWT_SECRET`.

## Penyimpanan token di frontend

Token disimpan di sisi klien dan dilampirkan oleh instance axios tunggal. Halaman display tidak memakai token karena endpoint-nya publik.

Risiko yang perlu diterima:

- token bisa dibaca lewat XSS;
- tidak ada rotasi otomatis;
- tidak ada pembatasan per perangkat.

Mitigasinya ada di lapisan aplikasi: validasi output Vue, tidak menampilkan HTML mentah dari input pengguna, dan menjaga aplikasi tetap di jaringan internal.

## Kata sandi

| Aturan | Nilai |
|---|---|
| Algoritma | bcrypt |
| Cost | 10 |
| Panjang minimum | Tidak dipaksa di backend |
| Reset mandiri | Tidak ada |

Karena tidak ada aturan panjang minimum di backend, kebijakan password harus ditegakkan saat pembuatan akun. Minimal 8 karakter dengan campuran huruf dan angka.

## Rekomendasi pengerasan

Kalau sistem akan diakses dari luar jaringan internal:

1. Pasang HTTPS di Nginx; JWT tanpa TLS bisa disadap.
2. Turunkan `JWT_EXPIRES_IN` ke `8h` atau lebih pendek.
3. Tambahkan rate limit pada `/api/auth/login`.
4. Tambahkan mekanisme pencabutan token (token version per pengguna).
5. Catat percobaan login gagal.

Empat hal terakhir belum ada di kode saat ini, jadi jangan menganggapnya aktif.

## Yang sudah aman

- Password tidak pernah dikembalikan API.
- Endpoint master menolak penulisan dari role non-admin, bukan hanya menyembunyikan tombol.
- Endpoint publik dibatasi hanya display dan login.
- Tidak ada endpoint yang menerima ID pengguna dari body untuk menentukan identitas; identitas selalu dari token.
