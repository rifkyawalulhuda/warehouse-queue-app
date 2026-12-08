# Instalasi Development

Panduan menyiapkan lingkungan pengembangan di Windows. Hasil akhirnya: backend, frontend, dan database berjalan lokal, dengan hot reload di frontend.

## Yang dibutuhkan

| Perangkat | Versi | Catatan |
|---|---|---|
| Node.js | 20 LTS atau lebih baru | Cek dengan `node -v` |
| npm | Ikut Node | `npm -v` |
| Git | Terbaru | Untuk clone |
| Docker Desktop | Terbaru | Untuk PostgreSQL |
| Browser | Chrome atau Edge | DevTools dibutuhkan |

Tidak perlu memasang PostgreSQL secara native. Docker menyediakan versi yang sama dengan produksi.

## 1. Ambil kode

```bash
git clone <repo-url> warehouse-queue-app
cd warehouse-queue-app
```

## 2. Jalankan database

```bash
cd docker
docker compose up -d
```

Cek:

```bash
docker ps
```

Cari container `queue_system` dengan status `Up` dan port `5433->5432`.

::: tip Kenapa 5433
Port 5432 sering sudah dipakai PostgreSQL lain. Proyek ini memakai 5433 agar tidak bentrok.
:::

## 3. Siapkan backend

```bash
cd backend
npm install
```

Buat `.env` dari contoh:

```bash
copy .env.example .env
```

Isi:

```ini
DATABASE_URL="postgresql://sankyu:sankyu39@localhost:5433/queue_db"
PORT=3000
NODE_ENV=development
JWT_SECRET=ganti_dengan_string_panjang_acak
JWT_EXPIRES_IN=12h
```

Perhatikan port **5433**, bukan 5432.

Lalu siapkan schema dan data awal:

```bash
npm run prisma:generate
npm run migrate:deploy
npm run seed
```

`seed` membuat akun `admin` / `admin123` dan pengaturan bawaan.

## 4. Jalankan backend

```bash
npm run dev
```

Backend berjalan di `http://localhost:3000` dengan nodemon. Setiap perubahan file di `src/` memicu restart.

Cek cepat:

```bash
curl http://localhost:3000/api/auth/login -X POST -H "Content-Type: application/json" -d "{\"username\":\"admin\",\"password\":\"admin123\"}"
```

## 5. Siapkan frontend

Buka terminal kedua:

```bash
cd material-dashboard-shadcn-vue-1.0.0
npm install
npm run dev
```

Frontend berjalan di `http://localhost:5000`. Vite mem-proxy `/api` ke port 3000, jadi tidak perlu mengatur CORS.

## 6. Login

Buka `http://localhost:5000/material-dashboard-shadcn-vue/login` dengan:

```text
admin / admin123
```

Kalau langsung terbuka dashboard, berarti token lama masih tersimpan. Itu normal.

## Struktur perintah

| Perintah | Lokasi | Fungsi |
|---|---|---|
| `npm run dev` | backend | Server dengan reload |
| `npm start` | backend | Server tanpa reload |
| `npm run prisma:generate` | backend | Buat ulang Prisma Client |
| `npm run migrate:dev` | backend | Migrasi baru saat development |
| `npm run migrate:deploy` | backend | Terapkan migrasi yang ada |
| `npm run seed` | backend | Data awal |
| `npm run dev` | frontend | Vite dengan HMR |
| `npm run build` | frontend | Build produksi ke `dist/` |

## Di mana mengubah apa

| Kebutuhan | Lokasi |
|---|---|
| Endpoint baru | `backend/src/routes`, `controllers`, `services` |
| Tabel baru | `backend/prisma/schema.prisma` + migrasi |
| Halaman baru | `frontend/src/views` + `router/index.ts` |
| Menu baru | `frontend/src/layouts/MainLayout.vue` |
| Komponen UI | `frontend/src/components/ui` |
| Panggilan API | `frontend/src/services` |

## Memeriksa data

Prisma Studio berguna untuk melihat isi tabel tanpa query:

```bash
cd backend
npx prisma studio
```

Buka `http://localhost:5555`.

Studio bisa mengubah data langsung. Untuk menguji alur, lebih baik lewat aplikasi, karena service menjalankan aturan yang tidak terlihat di Studio.

## Kalau `migrate:dev` membuat index aneh

`schema.prisma` sengaja tidak memuat partial unique index `queue_entry_active_schedule_item_unique`. Kalau `prisma migrate dev` menawarkan menggantinya, tolak. Index itu hanya ada di migrasi SQL.

## Menjalankan keduanya sekaligus

Ada skrip pembantu:

```bat
deploy\windows\start-dev-fullstack.bat
deploy\windows\stop-dev-fullstack.bat
```

Skrip membuka dua jendela terminal dan menjalankan backend serta frontend. Cocok untuk demo cepat, tetapi untuk pengembangan sehari-hari dua terminal manual lebih mudah dibaca.

## Checklist berhasil

- [ ] `docker ps` menampilkan `queue_system`
- [ ] `npm run dev` backend tanpa error
- [ ] Login mengembalikan token
- [ ] Frontend terbuka di port 5000
- [ ] Halaman antrian menampilkan tabel kosong tanpa error
- [ ] Prisma Studio bisa dibuka

Kalau ada langkah yang gagal, lihat [Troubleshooting](/it/troubleshooting.html).
