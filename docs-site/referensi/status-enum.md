# Status & Enum

Daftar nilai tetap yang dipakai di database, API, dan tampilan. Gunakan halaman ini saat mencocokkan data atau menulis kode.

## Status antrian

| Nilai | Label UI | Final | Bisa dipakai di display |
|---|---|---|---|
| `MENUNGGU` | Menunggu | Tidak | Ya |
| `IN_WH` | In WH | Tidak | Ya |
| `PROSES` | Proses | Tidak | Ya |
| `SELESAI` | Selesai | Ya | Tidak |
| `BATAL` | Batal | Ya | Tidak |

Urutan maju: `MENUNGGU → IN_WH → PROSES → SELESAI`.

## Kategori antrian

| Nilai | Label |
|---|---|
| `RECEIVING` | Receiving |
| `DELIVERY` | Delivery |

## Role

| Nilai | Label |
|---|---|
| `ADMIN` | Admin |
| `CS` | CS |
| `WAREHOUSE` | Warehouse |

## Gate

| Nilai | Arti |
|---|---|
| `WH1` | Warehouse 1 |
| `WH2` | Warehouse 2 |
| `DG` | Dangerous Goods |

## Tipe toko

| Nilai | Arti |
|---|---|
| `STORE_IN` | Barang masuk |
| `STORE_OUT` | Barang keluar |

## Status item jadwal

| Nilai | Arti | Bisa dipilih antrian |
|---|---|---|
| `PLANNED` | Belum dipakai | Ya |
| `LINKED` | Sudah dipakai | Tidak |
| `NO_SHOW` | Truk tidak datang | Ya, bila masih dalam backdate |
| `NO_SHOW_CLOSED` | Ditutup admin | Tidak |

## Tipe truk

| Nilai | Kelompok laporan |
|---|---|
| `CDD` | CDD/CDE |
| `CDE` | CDD/CDE |
| `FUSO` | WINGBOX |
| `WB` | WINGBOX |
| `FT20` | CONTAINER |
| `FT40` | CONTAINER |
| `OTHER` | WINGBOX |

## Status picking

| Nilai | Arti |
|---|---|
| `MENUNGGU` | Belum dimulai |
| `ON_PROCESS` | Sedang berjalan |
| `SELESAI` | Selesai |
| `BATAL` | Dibatalkan |

## Posisi karyawan

| Nilai | Arti |
|---|---|
| `FOREMAN` | Foreman |
| `TALLYMAN` | Tallyman |
| `OPR_FORKLIFT` | Operator forklift |

## Jenis pekerjaan transaksi

| Nilai | Arti |
|---|---|
| `RECEIVING` | Penerimaan barang |
| `DELIVERY` | Pengiriman barang |
| `PICKING` | Pengambilan barang |
| `STUFFING` | Pemuatan ke container |

## Peran transaksi

| Nilai | Arti |
|---|---|
| `TALLYMAN` | Penghitung barang |
| `OPR_FORKLIFT` | Operator forklift |

## Status transaksi

| Nilai | Arti |
|---|---|
| `DRAFT` | Disiapkan |
| `PROSES` | Berjalan |
| `SELESAI` | Selesai |
| `BATAL` | Dibatalkan |

## Status export

| Nilai | Arti |
|---|---|
| `MENUNGGU` | Dalam antrean |
| `PROSES` | Sedang dibuat |
| `SELESAI` | File siap |
| `GAGAL` | Gagal dibuat |

## Jenis export

| Nilai | Label |
|---|---|
| `QUEUE` | Antrian Truk |
| `PICKING_PROGRESS` | Picking Progress |
| `SCHEDULE` | Schedule Pengiriman |
| `REPORT_SCHEDULE_VS_ACTUAL` | Report Schedule vs Aktual |

## Kunci pengaturan

| Kunci | Tipe | Bawaan |
|---|---|---|
| `report.onTimeToleranceArrivalMinutes` | integer | 15 |
| `report.onTimeToleranceFinishMinutes` | integer | 15 |
| `schedule.backdateMaxDays` | integer | 7 |
| `schedule.overdueWindowDays` | integer | 7 |
| `schedule.noShowGraceHours` | integer | 24 |

## Kode error yang sering muncul

| Kode | Arti |
|---|---|
| `EMPLOYEE_OVERLAP` | Karyawan punya dua transaksi yang jamnya bertabrakan |
| `SLOT_TAKEN` / konflik 409 | Slot jadwal sudah dipakai antrian aktif |
| `INVALID_TRANSITION` | Perpindahan status tidak sah |
| `CANCEL_REASON_REQUIRED` | Pembatalan tanpa alasan |
| `LOADING_TYPE_REQUIRED` | Menutup antrian tanpa jenis pekerjaan |
