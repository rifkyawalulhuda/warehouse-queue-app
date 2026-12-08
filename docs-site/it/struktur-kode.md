# Struktur Kode

Peta folder dan file, supaya perubahan bisa diletakkan di tempat yang benar.

## Backend

```text
backend/
├── prisma/
│   ├── schema.prisma            definisi model dan enum
│   ├── seed.js                  admin awal + pengaturan awal
│   └── migrations/              26 migrasi berurutan
├── src/
│   ├── app.js                   pemasangan middleware dan router
│   ├── server.js                bootstrap + job berkala
│   ├── routes/                  satu file per modul
│   ├── controllers/             satu file per modul
│   ├── services/                aturan bisnis
│   ├── middlewares/             auth, role, validasi
│   └── utils/                   prisma, respons, tanggal, excel
└── exports/                     file Excel hasil export
```

### routes/

| File | Modul |
|---|---|
| `auth.routes.js` | Login, profil, logout |
| `queue.routes.js` | Antrian dan display |
| `schedule.routes.js` | Jadwal, import, no-show |
| `pickingProgress.routes.js` | Picking progress |
| `dailyJobActivity.routes.js` | Lembar harian |
| `jobTransaction.routes.js` | Transaksi pekerjaan |
| `report.routes.js` | Report schedule vs aktual |
| `export.routes.js` | Job export |
| `dashboard.routes.js` | Ringkasan dashboard |
| `customer.routes.js`, `gate.routes.js`, `employee.routes.js`, `transporter.routes.js`, `adminUser.routes.js` | Master data |
| `settings.routes.js` | Pengaturan |

### services/

Service adalah tempat aturan bisnis. Beberapa yang penting:

| File | Tanggung jawab |
|---|---|
| `queue.service.js` | Transisi status, SLA, snapshot jadwal, auto-complete |
| `schedule.service.js` | CRUD jadwal, import, no-show, ketersediaan slot |
| `report.service.js` | Variance, on-time, agregasi laporan |
| `export.service.js` | Registry jenis export, worker, pembersihan file |
| `dailyJobActivity.service.js` | Perakitan lembar harian |
| `jobTransaction.service.js` | Workflow transaksi, cek overlap |
| `settings.service.js` | Definisi dan validasi pengaturan |

Saat menambah aturan bisnis, letakkan di service. Controller hanya boleh memetakan request ke pemanggilan service dan mengirim respons.

### utils/

| File | Isi |
|---|---|
| `prisma.js` | Satu instance PrismaClient |
| `response.js` | `sendSuccess`, `sendPaginated`, `sendError` |
| `datetime.js` | Helper tanggal dan zona waktu |
| helper Excel | Gaya header, lebar kolom, format sel |

## Frontend

```text
material-dashboard-shadcn-vue-1.0.0/src/
├── router/index.ts              peta URL dan guard login
├── layouts/MainLayout.vue       sidebar, menu per role, header
├── views/                       halaman per modul
├── components/                  komponen per domain
├── services/                    fungsi pemanggilan API
├── composables/                 useAuth dan state bersama
├── constants/                   daftar pilihan (status, tipe truk)
└── lib/                         helper kecil
```

### views/

| Folder | Halaman |
|---|---|
| `Auth/` | Login |
| `Dashboard.vue` | Dashboard |
| `Queue/` | Antrian truk |
| `Display/` | Layar display |
| `Schedule/` | Schedule pengiriman |
| `PickingProgress/` | Picking progress |
| `JobTransaction/` | Transaksi pekerjaan |
| `DailyJobActivity/` | Daftar dan detail lembar harian |
| `Report/` | Report schedule vs aktual |
| `Master*/` | Master data |
| `Settings/` | Pengaturan sistem |

### components/

Komponen dikelompokkan per domain: `queue/`, `picking/`, `jobTransaction/`, `dailyJob/`, `export/`, `master/`, dan `ui/` untuk primitif.

Konvensi yang dipakai:

- `XxxList.vue` — halaman daftar;
- `XxxDrawer.vue` — panel detail;
- `XxxModal.vue` — form tambah/edit;
- `XxxTable.vue` — tabel yang bisa dipakai ulang.

### services/

Setiap modul punya file sendiri, misalnya `queueApi.ts`, `scheduleApi.ts`. Semua memakai instance axios yang sama dari `services/api.ts`, yang menempelkan token dan menangani 401.

Jangan memanggil axios langsung dari komponen. Kalau butuh endpoint baru, tambahkan fungsinya di file service modul.

## Konvensi penamaan

| Konteks | Gaya | Contoh |
|---|---|---|
| File backend | camelCase + sufiks peran | `queue.service.js` |
| File frontend | PascalCase untuk komponen | `QueueTable.vue` |
| Kolom database | camelCase | `plannedStart` |
| Enum | SCREAMING_SNAKE | `NO_SHOW_CLOSED` |
| Route API | kebab-case | `/picking-progress/:id` |

## Di mana mengubah sesuatu

| Ingin mengubah | Sentuh |
|---|---|
| Label status di UI | `constants/` frontend |
| Aturan transisi status | `queue.service.js` |
| Kolom tambahan di export | `export.service.js` + builder Excel |
| Perhitungan on-time | `report.service.js` |
| Nama menu | `layouts/MainLayout.vue` |
| Tabel atau enum | `schema.prisma` + migrasi baru |
| Pengaturan baru | `settings.service.js` + seed |

## File yang tidak boleh diedit manual

- `node_modules/`
- `backend/prisma/migrations/*` yang sudah pernah diterapkan
- `dist/` hasil build
- `.vitepress/dist/` hasil build dokumentasi

Mengedit folder migrasi yang sudah jalan akan membuat checksum tidak cocok dan deploy berikutnya gagal.
