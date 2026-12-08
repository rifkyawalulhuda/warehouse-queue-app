# Referensi API

Semua endpoint berada di bawah `/api`. Base URL saat development: `http://localhost:3000/api`.

## Autentikasi

Kirim token di header:

```http
Authorization: Bearer <token>
```

Token diperoleh dari `POST /api/auth/login` dan berlaku 12 jam (dapat diubah lewat `JWT_EXPIRES_IN`).

Satu-satunya endpoint tanpa token:

- `POST /api/auth/login`
- `GET /api/queue/display`

## Format respons

```json
{ "ok": true, "data": {} }
{ "ok": true, "data": [], "meta": { "page": 1, "limit": 15, "total": 240 } }
{ "ok": false, "message": "Alasan", "details": {} }
```

## Kode status yang mungkin

| Kode | Arti | Biasanya karena |
|---|---|---|
| 400 | Permintaan tidak sah | Field wajib kosong, nilai enum salah |
| 401 | Belum terautentikasi | Token tidak ada, salah, atau kedaluwarsa |
| 403 | Role tidak diizinkan | Role tidak termasuk daftar endpoint |
| 404 | Data tidak ditemukan | ID salah atau sudah dihapus |
| 409 | Konflik | Slot jadwal sudah dipakai |
| 422 | Aturan bisnis ditolak | Overlap karyawan, transisi status tidak sah |
| 500 | Kesalahan server | Bug atau database tidak tersedia |

## Parameter list

Endpoint daftar menerima:

| Parameter | Contoh | Catatan |
|---|---|---|
| `page` | `2` | Mulai 1 |
| `limit` | `15` | Bawaan 15 |
| `search` | `B 1234` | Tergantung modul |
| `dateFrom`, `dateTo` | `2026-12-01` | Format `YYYY-MM-DD` |
| `status` | `MENUNGGU` | Harus nilai enum yang sah |
| `sortBy`, `sortDir` | `registerTime`, `desc` | Field asing diabaikan |

## Auth

| Method | Path | Role | Fungsi |
|---|---|---|---|
| POST | `/auth/login` | publik | Masuk, dapat token |
| GET | `/auth/me` | semua | Profil pengguna saat ini |
| POST | `/auth/logout` | semua | Logout (stateless, hanya respons) |

Contoh:

```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}'
```

## Antrian

| Method | Path | Role | Fungsi |
|---|---|---|---|
| GET | `/queue/display` | publik | Data layar display |
| POST | `/queue` | semua | Buat antrian |
| GET | `/queue` | semua | Daftar antrian, berhalaman |
| GET | `/queue/export` | semua | Export antrian |
| GET | `/queue/:id` | semua | Detail antrian |
| PATCH | `/queue/:id` | semua | Ubah data antrian |
| PATCH | `/queue/:id/wh-notes` | WAREHOUSE | Catatan gudang |
| PATCH | `/queue/:id/status` | semua | Pindah status |
| PATCH | `/queue/:id/set-in-wh` | semua | Pintasan ke IN_WH |

Catatan status:

- maju hanya satu langkah;
- mundur hanya satu langkah;
- `BATAL` hanya dari MENUNGGU atau IN_WH dan wajib `cancelReason`;
- `SELESAI` dan `BATAL` final;
- `loadingType` wajib saat menutup.

## Schedule

| Method | Path | Role | Fungsi |
|---|---|---|---|
| GET | `/schedules` | semua | Daftar jadwal |
| POST | `/schedules` | ADMIN, CS | Buat jadwal |
| GET | `/schedules/available-items` | semua | Slot yang masih bisa dipakai |
| GET | `/schedules/import-template` | ADMIN, CS | Template import |
| POST | `/schedules/import` | ADMIN, CS | Import Excel (multipart `file`) |
| GET | `/schedules/import-logs` | ADMIN, CS | Riwayat import |
| PATCH | `/schedules/items/:id/close-no-show` | ADMIN | Tutup no-show |
| GET | `/schedules/export` | semua | Export jadwal |
| GET | `/schedules/print-summary` | semua | Ringkasan cetak |
| GET | `/schedules/:id` | semua | Detail jadwal |
| PUT | `/schedules/:id` | ADMIN, CS | Ubah jadwal |
| DELETE | `/schedules/:id` | ADMIN, CS | Hapus jadwal |

Urutan route penting: `/schedules/import-template` harus dideklarasikan sebelum `/schedules/:id`, kalau tidak akan tertangkap sebagai ID.

## Picking Progress

| Method | Path | Role | Fungsi |
|---|---|---|---|
| POST | `/picking-progress` | semua | Buat data |
| GET | `/picking-progress` | semua | Daftar |
| GET | `/picking-progress/template` | semua | Template import |
| POST | `/picking-progress/import` | semua | Import Excel |
| GET | `/picking-progress/export` | semua | Export |
| GET | `/picking-progress/print-summary` | semua | Ringkasan cetak |
| GET | `/picking-progress/:id` | semua | Detail |
| PATCH | `/picking-progress/:id` | ADMIN, CS | Ubah data |
| PATCH | `/picking-progress/:id/start` | semua | Mulai picking |
| PATCH | `/picking-progress/:id/picked-qty` | semua | Update picked qty |
| PATCH | `/picking-progress/:id/wh-notes` | WAREHOUSE | Catatan gudang |
| PATCH | `/picking-progress/:id/finish` | semua | Selesai |
| PATCH | `/picking-progress/:id/cancel` | semua | Batal |

## Transaksi Pekerjaan

| Method | Path | Role | Fungsi |
|---|---|---|---|
| GET | `/job-transactions` | semua | Daftar |
| POST | `/job-transactions` | semua | Buat |
| GET | `/job-transactions/export` | semua | Export |
| GET | `/job-transactions/:id` | semua | Detail |
| PUT | `/job-transactions/:id` | semua | Ubah |
| PATCH | `/job-transactions/:id/start` | semua | Konfirmasi mulai |
| PATCH | `/job-transactions/:id/finish` | semua | Selesai |
| PATCH | `/job-transactions/:id/reopen` | ADMIN | Buka kembali |
| PATCH | `/job-transactions/:id/cancel` | ADMIN | Batalkan |
| DELETE | `/job-transactions/:id` | semua | Hapus |

Pelanggaran jam bertabrakan menghasilkan `422 EMPLOYEE_OVERLAP`.

## Daily Job Activity

| Method | Path | Role | Fungsi |
|---|---|---|---|
| GET | `/daily-job-activities` | semua | Daftar tanggal |
| GET | `/daily-job-activities/:id` | semua | Lembar satu tanggal |
| PATCH | `/daily-job-activities/:id/notes` | semua | Ubah catatan |
| GET | `/daily-job-activities/:id/export-excel` | semua | Unduh lembar |

## Report

| Method | Path | Role | Fungsi |
|---|---|---|---|
| GET | `/reports/schedule-vs-actual` | semua | Data laporan |
| GET | `/reports/schedule-vs-actual/export` | semua | Export laporan |

Parameter: `year`, `month`, `from`, `to`, `customerId`, `transporterId`, `category`, `group`.

## Dashboard

| Method | Path | Fungsi |
|---|---|---|
| GET | `/dashboard/summary` | Ringkasan utama |
| GET | `/dashboard/schedule-summary` | Ringkasan jadwal |
| GET | `/dashboard/progress-summary` | Progres loading/unloading |
| GET | `/dashboard/picking-progress-summary` | Ringkasan picking |
| GET | `/dashboard/hourly` | Distribusi per jam |
| GET | `/dashboard/status` | Distribusi status |
| GET | `/dashboard/top-customers` | Customer terlama |
| GET | `/dashboard/over-sla` | Antrian lewat SLA |
| GET | `/dashboard/monthly-report` | Data laporan bulanan |

## Master data

Semua daftar (`GET`) terbuka untuk ketiga role. Penulisan hanya ADMIN.

| Resource | Endpoint |
|---|---|
| Customer | `GET/POST /customers`, `PATCH/PUT/DELETE /customers/:id`, `GET /customers/template`, `GET /customers/export` |
| Gate | `GET/POST /gates`, `PATCH/PUT/DELETE /gates/:id`, `GET /gates/template`, `GET /gates/export` |
| Employee | `GET/POST /employees`, `PATCH/PUT/DELETE /employees/:id`, `GET /employees/export` |
| Transporter | `GET/POST /transporters`, `PATCH/PUT/DELETE /transporters/:id` |
| Admin user | `GET/POST /admin-users`, `PATCH/DELETE /admin-users/:id` |

`/admin-users` seluruhnya hanya ADMIN, termasuk daftar.

## Export

| Method | Path | Fungsi |
|---|---|---|
| GET | `/exports/options` | Jenis export yang tersedia |
| GET | `/exports/estimate` | Perkiraan jumlah baris |
| GET | `/exports/jobs` | Riwayat export |
| POST | `/exports/jobs` | Buat job export |
| GET | `/exports/jobs/:id` | Status job |
| GET | `/exports/jobs/:id/file` | Unduh file |

Jenis: `QUEUE`, `PICKING_PROGRESS`, `SCHEDULE`, `REPORT_SCHEDULE_VS_ACTUAL`.

## Pengaturan

| Method | Path | Role | Fungsi |
|---|---|---|---|
| GET | `/settings` | semua | Baca pengaturan |
| PATCH | `/settings` | ADMIN | Ubah pengaturan |

Body berbentuk objek `{ "kunci": nilai }`. Kunci yang tidak dikenal ditolak.

## Contoh alur lengkap

```bash
# 1. login
TOKEN=$(curl -s -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}' | jq -r .data.token)

# 2. lihat slot jadwal yang tersedia
curl -s "http://localhost:3000/api/schedules/available-items?date=2026-12-08" \
  -H "Authorization: Bearer $TOKEN"

# 3. buat antrian dari slot
curl -s -X POST http://localhost:3000/api/queue \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"scheduleItemId":"<id>","category":"DELIVERY","driverName":"Budi","truckNumber":"B 1234 XY","truckType":"CDD"}'

# 4. pindahkan status
curl -s -X PATCH http://localhost:3000/api/queue/<id>/status \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"status":"IN_WH","gateId":"<gate-id>"}'
```

## Kesalahan umum saat integrasi

| Gejala | Penyebab |
|---|---|
| 401 pada semua request | Header `Authorization` tidak dikirim atau skema bukan `Bearer` |
| 403 padahal login | Role tidak cocok; cek menu dan role akun |
| 400 saat membuat antrian | `category`, `driverName`, `truckNumber`, atau `truckType` kosong |
| 409 saat memilih slot | Slot sudah dipakai antrian aktif |
| 422 saat menutup antrian | `loadingType` belum diisi atau transisi status tidak sah |
