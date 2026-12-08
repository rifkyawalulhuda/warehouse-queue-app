# Troubleshooting

Gejala, penyebab yang paling mungkin, dan langkah perbaikannya. Urutkan dari yang paling murah: cek dulu hal yang paling sering salah.

## Urutan diagnosis umum

```text
1. Apakah backend hidup?           → port 3000
2. Apakah database hidup?          → port 5433
3. Apakah login berhasil?          → token
4. Apakah endpoint mengembalikan?  → Network tab
5. Apakah data ada di database?    → prisma studio
```

Sebagian besar laporan berhenti di langkah 1 atau 2.

## Aplikasi tidak terbuka

| Gejala | Penyebab | Solusi |
|---|---|---|
| Halaman kosong | `dist/` belum di-build | `npm run build` di frontend |
| 502 Bad Gateway | Backend mati | Jalankan `start-local-server.bat` |
| 404 pada semua rute | Nginx tidak mengarah ke `dist/` | Periksa `root` di `nginx.conf` |
| Halaman memuat, data kosong | `/api` tidak diproxy | Periksa blok `location /api` |
| Alamat tidak dikenal | IP berubah | Cek `ipconfig`, perbarui bookmark |

## Backend tidak mau start

```bash
cd backend
npm run dev
```

Lihat pesan pertama, bukan yang terakhir.

| Pesan | Arti |
|---|---|
| `EADDRINUSE` | Port 3000 dipakai proses lain |
| `P1001 Can't reach database` | Database tidak hidup atau `DATABASE_URL` salah |
| `P1000 Authentication failed` | User/password database salah |
| `P2021 Table does not exist` | Migrasi belum dijalankan |
| `JWT_SECRET` undefined | `.env` tidak terbaca |
| `Cannot find module` | `npm install` belum |

Cek port:

```powershell
Get-NetTCPConnection -LocalPort 3000 -State Listen
```

Hentikan proses lama:

```powershell
Stop-Process -Id <pid>
```

## Database tidak konek

```bash
docker ps
docker logs queue_system
```

Pastikan container `queue_system` berstatus `Up` dan port `0.0.0.0:5433->5432/tcp`.

Kalau container restart terus, kemungkinan volume rusak atau password berubah. Periksa log, bukan hanya status.

Uji koneksi:

```bash
cd backend
npx prisma db execute --stdin <<< "SELECT 1;"
```

Di PowerShell, lebih mudah memakai:

```powershell
docker exec -it queue_system psql -U sankyu -d queue_db -c "SELECT 1;"
```

## Login gagal

| Gejala | Penyebab | Solusi |
|---|---|---|
| "Username atau password salah" | Salah ketik atau akun tidak ada | Periksa di Master Admin |
| Login sukses, langsung logout | Token tidak tersimpan | Periksa penyimpanan browser, mode privat |
| 401 pada semua request | Header tidak terkirim | Periksa interceptor axios |
| 401 setelah 12 jam | Token kedaluwarsa | Login ulang |
| 403 setelah login | Role tidak cocok | Periksa role akun |

Kalau akun benar-benar tidak ada, buat ulang lewat seed:

```bash
cd backend
npm run seed
```

Seed membuat `admin` / `admin123` bila belum ada. Jangan jalankan seed di produksi tanpa memahami efeknya pada data lain.

## Data tidak muncul di halaman

1. Buka DevTools → Network.
2. Cari request yang gagal.
3. Periksa status dan body respons.

| Status | Arti |
|---|---|
| 401 | Token kedaluwarsa |
| 403 | Role tidak diizinkan |
| 404 | Endpoint atau ID salah |
| 500 | Error backend; lihat `runtime.log` |

Kalau request sukses tetapi tabel kosong, kemungkinan filter. Halaman daftar menyimpan filter di URL; coba buka tanpa query string.

## Antrian tidak bisa dipindah status

| Pesan | Arti | Solusi |
|---|---|---|
| `Transisi status tidak valid` | Lompat lebih dari satu langkah | Maju/mundur satu langkah |
| `Batal hanya bisa sampai IN_WH` | Status sudah PROSES | Selesaikan, atau koreksi dulu |
| `Alasan batal wajib diisi` | Field kosong | Isi alasan |
| `loadingType wajib` | Menutup tanpa jenis pekerjaan | Pilih jenis pekerjaan |
| `Slot sudah dipakai` | Item jadwal sudah LINKED | Pilih slot lain |

## Jadwal tidak ditandai no-show

Periksa berurutan:

1. `plannedFinish` terisi? Baris tanpa jam selesai tidak pernah ditandai.
2. Grace period belum lewat? Bawaan 24 jam.
3. Status masih PLANNED? Baris LINKED dilewati.
4. Ada antrian non-BATAL? Baris dengan antrian aktif dilewati.
5. Job berjalan? Lihat log startup.

## Export menggantung di PROSES

Terjadi kalau proses backend mati saat membuat file. Saat startup berikutnya, job ditandai GAGAL.

Kalau masih menggantung padahal backend hidup, worker mungkin tidak terpicu. Restart backend, lalu buat export baru.

## File export tidak ditemukan

File dihapus setelah 24 jam. Ekspor ulang. Kalau baru dibuat tetapi langsung hilang, periksa apakah ada skrip yang membersihkan folder `exports/`.

## Halaman lambat

| Penyebab | Cek |
|---|---|
| Data besar | Jumlah antrian bulan ini |
| Export berjalan | Riwayat export |
| Query tanpa index | `EXPLAIN ANALYZE` pada query lambat |
| Disk penuh | Ruang drive |
| Database jauh | Latensi jaringan |

Mulai dari yang paling mudah diperiksa: ruang disk dan export yang sedang berjalan.

## Display tidak update

1. Pastikan layar menampilkan jam yang berjalan.
2. Polling berjalan tiap 12 detik; tunggu.
3. Periksa console browser untuk error jaringan.
4. Muat ulang Ctrl+F5.

Kalau jam berhenti, halaman benar-benar macet, bukan hanya data yang tidak berubah.

## Suara paging tidak berbunyi

1. Klik sekali di halaman untuk memberi izin audio.
2. Periksa apakah gate punya nomor **dan** area.
3. Periksa volume sistem.
4. Periksa tab tidak di-mute.

## Log yang perlu dilihat

| Lokasi | Isi |
|---|---|
| `backend/runtime.log` | Error server, startup, job |
| `docker logs queue_system` | Log PostgreSQL |
| DevTools Console | Error frontend |
| DevTools Network | Request gagal |
| Task Scheduler history | Backup otomatis |

## Saat melaporkan masalah

Sertakan:

1. Waktu kejadian (tanggal dan jam).
2. Halaman dan URL.
3. Akun yang dipakai dan role-nya.
4. Langkah yang dilakukan sebelum error.
5. Pesan error persis.
6. Screenshot bila memungkinkan.
7. Potongan `runtime.log` di sekitar waktu kejadian.

Tanpa empat poin pertama, penelusuran biasanya berubah menjadi tebak-tebakan.

## Yang tidak boleh dilakukan saat panik

- Jangan `prisma migrate reset` di produksi. Perintah itu menghapus semua data.
- Jangan mengedit tabel langsung untuk "membetulkan" status.
- Jangan menghapus `node_modules` sebagai langkah pertama.
- Jangan mematikan database saat masih ada transaksi.
- Jangan menyalin database production ke laptop tanpa izin.
