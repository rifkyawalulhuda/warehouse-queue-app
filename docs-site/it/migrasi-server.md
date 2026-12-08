# Migrasi Server A → B

Prosedur memindahkan aplikasi dan database dari satu komputer ke komputer lain tanpa kehilangan data.

## Ringkasan langkah

```text
A: backup database + salin .env + catat versi
B: siapkan runtime + restore database + build frontend + jalankan
```

## 1. Di server A (lama)

### Hentikan penulisan

Minta pengguna berhenti memakai aplikasi sebelum backup terakhir. Kalau tidak memungkinkan, terima bahwa beberapa menit terakhir bisa hilang.

### Backup database

```bat
cd deploy\windows
backup-db.bat
```

### Catat versi

```bash
cd backend
git rev-parse HEAD
node -v
npm -v
```

Catat juga isi `.env` (tanpa menyebarkan nilainya):

- `DATABASE_URL`
- `PORT`
- `NODE_ENV`
- `JWT_SECRET`
- `JWT_EXPIRES_IN`

### Salin folder

Yang perlu dibawa:

- repositori kode (via git clone lebih baik);
- file backup `.backup`;
- `backend/.env`;
- konfigurasi Nginx bila memakai Nginx.

## 2. Di server B (baru)

### Siapkan runtime

1. Install Node.js 20 LTS.
2. Install Docker Desktop (atau PostgreSQL 18 native).
3. Install Git.

### Ambil kode

```bash
git clone <repo-url>
cd warehouse-queue-app
```

Atau salin folder proyek, lalu jalankan `npm install` di kedua folder.

### Siapkan database

```bash
cd docker
docker compose up -d
```

Container membuat database kosong `queue_db` di port 5433.

### Restore data

Salin file backup ke `deploy/windows/backups/`, lalu:

```bash
cd deploy/windows
restore-db.ps1 -InputPath "backups\queue_db_20261208_080000.backup"
```

### Sesuaikan `.env`

```ini
DATABASE_URL="postgresql://sankyu:sankyu39@localhost:5433/queue_db"
PORT=3000
NODE_ENV=production
JWT_SECRET=<nilai sama atau baru>
JWT_EXPIRES_IN=12h
```

`JWT_SECRET` boleh diganti. Kalau diganti, semua pengguna harus login ulang, tetapi tidak ada data yang hilang.

### Terapkan migrasi

```bash
cd backend
npm install
npm run prisma:generate
npm run migrate:deploy
```

### Build frontend

```bash
cd material-dashboard-shadcn-vue-1.0.0
npm install
npm run build
```

### Jalankan

```bash
cd deploy/windows
start-local-server.bat
```

## 3. Verifikasi di server B

- [ ] Login dengan akun lama berhasil
- [ ] Dashboard menampilkan angka
- [ ] Daftar antrian berisi data lama
- [ ] Membuka satu antrian menampilkan timeline
- [ ] Schedule bulan ini tampil
- [ ] Report menghasilkan angka
- [ ] Display antrian terbuka tanpa login
- [ ] Export kecil berhasil diunduh
- [ ] Job berjalan (lihat log startup)

## 4. Pindahkan alamat

Kalau server B memakai IP berbeda:

1. Perbarui bookmark pengguna, atau
2. Set IP server B sama dengan server A setelah A dimatikan.

Jangan menjalankan dua server dengan database berbeda secara bersamaan tanpa memberi tahu pengguna. Data akan terpecah dan sulit digabung.

## 5. Setelah pindah

- Matikan server A, atau ubah ke read-only.
- Simpan backup dari A minimal satu bulan.
- Jadwalkan backup otomatis di B.
- Perbarui dokumentasi internal tentang alamat baru.

## Jebakan yang sering terjadi

**Lupa `npm run migrate:deploy`.** Aplikasi jalan tetapi error karena kolom baru belum ada.

**`.env` masih menunjuk port 5432.** Docker memakai 5433. Cek dengan `docker ps`.

**Jam server B salah.** Laporan akan bergeser sehari. Sinkronkan waktu.

**`dist/` dari mesin lama disalin.** Bisa jalan, tetapi lebih aman build ulang agar cocok dengan Node di mesin baru.

**File export lama tidak dibawa.** Tidak masalah; file itu kedaluwarsa 24 jam.

**Docker tidak otomatis start.** Aktifkan "Start Docker Desktop when you sign in", atau pasang PostgreSQL sebagai service Windows.

## Rollback

Kalau server B gagal:

1. Hentikan backend di B.
2. Nyalakan kembali A.
3. Beri tahu pengguna bahwa alamat kembali ke A.
4. Catat penyebab kegagalan sebelum mencoba lagi.

Jangan memindahkan data bolak-balik tanpa backup di setiap langkah.
