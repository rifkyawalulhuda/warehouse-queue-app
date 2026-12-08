# Keamanan & Operasional

Sistem ini dirancang untuk jaringan internal gudang. Dokumen ini menjelaskan apa yang sudah dijaga, apa yang belum, dan kebiasaan yang mencegah insiden.

## Model ancaman yang realistis

Yang paling mungkin terjadi bukan serangan siber canggih, melainkan:

1. Komputer bersama yang ditinggal dalam keadaan login.
2. Password lemah atau dipakai ulang.
3. Akses dari jaringan tamu tanpa pembatasan.
4. Backup yang tidak pernah diuji.
5. Satu orang memegang akun admin untuk semua hal.

Rencana keamanan yang berguna menjawab lima hal itu lebih dulu.

## Yang sudah dijaga

**Otorisasi di server.** Setiap endpoint memeriksa role, tidak hanya menyembunyikan tombol.

**Password di-hash.** bcrypt dengan cost 10, tidak pernah dikembalikan API.

**Identitas dari token.** Tidak ada endpoint yang menerima ID pengguna dari body untuk menentukan siapa pelakunya.

**Integritas slot jadwal.** Partial unique index mencegah double-booking walaupun dua request datang bersamaan.

**Validasi payload.** Bentuk request diperiksa sebelum menyentuh service.

**Audit trail.** Perubahan status, pembatalan, reopen, dan penutupan no-show tercatat beserta pelakunya.

## Yang belum ada

| Kebutuhan | Status | Dampak |
|---|---|---|
| HTTPS | Tidak | Token bisa disadap di jaringan |
| Rate limit login | Tidak | Brute force tidak dibatasi |
| Pencabutan token | Tidak | Token bocor berlaku sampai kedaluwarsa |
| Rotasi token | Tidak | Sesi panjang tanpa pembaruan |
| 2FA | Tidak | Satu password cukup |
| Kebijakan password | Tidak ditegakkan | Password lemah bisa dibuat |
| Log akses HTTP | Tidak | Tidak ada jejak setiap request |

Menyebut ini bukan untuk menakut-nakuti, tetapi agar keputusan diambil sadar. Kalau sistem hanya diakses dari VLAN internal dengan sedikit pengguna, risiko yang tersisa masih bisa diterima.

## Pengerasan yang murah

### 1. Batasi akses jaringan

Izinkan port aplikasi hanya dari subnet kantor atau gudang:

```nginx
allow 192.168.1.0/24;
deny all;
```

Ini satu langkah dengan dampak paling besar.

### 2. Pisahkan akun admin

Jangan pakai akun `admin` untuk pekerjaan harian. Buat akun per orang dengan role sesuai tugas. Akun bersama menghapus nilai audit trail.

### 3. Matikan akun yang tidak dipakai

Akun mantan staf yang masih aktif adalah pintu yang tidak dijaga.

### 4. Ganti password bawaan

`admin123` ada di dokumentasi. Setelah instalasi, ganti sebelum ada yang lain membuka aplikasi.

### 5. Batasi folder export

Pastikan Nginx tidak menyajikan `backend/exports/` secara langsung:

```nginx
location /exports/ { deny all; }
```

## Jika memakai HTTPS

Tambahkan di Nginx:

```nginx
server {
  listen 443 ssl;
  server_name queue.internal;
  ssl_certificate     /etc/nginx/certs/queue.crt;
  ssl_certificate_key /etc/nginx/certs/queue.key;
  # ...
}
```

Untuk jaringan internal tanpa domain publik, sertifikat self-signed cukup, tetapi browser akan memperingatkan. Siapkan instruksi pemasangan sertifikat untuk pengguna.

## Penanganan insiden

### Token diduga bocor

1. Ganti `JWT_SECRET` di `.env`.
2. Restart backend.
3. Semua pengguna login ulang.
4. Periksa log aplikasi untuk aktivitas mencurigakan.

### Akun disalahgunakan

1. Ganti password akun.
2. Turunkan role atau hapus akun.
3. Periksa log perubahan data atas nama akun tersebut.
4. Ganti `JWT_SECRET` bila tokennya mungkin masih aktif.

### Data salah diubah manual

1. Hentikan penulisan.
2. Identifikasi baris yang berubah dari log aplikasi.
3. Perbaiki lewat aplikasi bila memungkinkan.
4. Restore selektif hanya bila perbaikan lewat aplikasi tidak mungkin — dan pahami konsekuensi foreign key.

### Database hilang

1. Hentikan backend.
2. Restore dari backup terbaru.
3. Jalankan migrasi bila perlu.
4. Catat data yang hilang di antara backup dan kejadian.

## Operasional harian

- Periksa backup berjalan setiap pagi.
- Periksa ruang disk minimal seminggu sekali.
- Periksa `runtime.log` untuk error yang berulang.
- Periksa akun aktif sebulan sekali.
- Uji restore sebulan sekali.

## Operasional berkala

| Periode | Tugas |
|---|---|
| Harian | Backup, cek disk, cek log |
| Mingguan | Cek akun, cek job, bersihkan export lama |
| Bulanan | Uji restore, arsipkan laporan, review akses |
| Per perubahan besar | Backup penuh sebelum deploy |

## Prinsip yang perlu dipegang

**Satu sumber kebenaran.** Jangan membuat spreadsheet paralel yang dianggap lebih benar daripada database.

**Jangan memperbaiki data dengan SQL langsung** kecuali dalam keadaan darurat yang terdokumentasi. Semua aturan bisnis ada di service; SQL manual melewatinya.

**Backup yang tidak diuji bukan backup.** Ini diulang karena paling sering diabaikan.

**Lebih baik lambat dan benar.** Untuk sistem yang menyangkut upah dan laporan, kecepatan menutup antrian tidak sebanding dengan risiko angka yang tidak bisa dipertanggungjawabkan.
