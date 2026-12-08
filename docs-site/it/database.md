# Database & Model

Database PostgreSQL dikelola lewat Prisma. Semua akses data melewati `@prisma/client`; tidak ada query SQL mentah di service.

## Daftar model

| Model | Isi |
|---|---|
| `AdminUser` | Akun yang bisa login, beserta role |
| `Customer` | Master customer |
| `Gate` | Master gate (WH1, WH2, DG) |
| `Employee` | Master karyawan |
| `Transporter` | Master transporter |
| `QueueEntry` | Antrian truk |
| `QueueLog` | Riwayat perubahan status antrian |
| `ShipmentSchedule` | Header jadwal: tanggal, customer, tipe toko |
| `ShipmentScheduleItem` | Satu baris truk dalam jadwal |
| `ScheduleImportLog` | Riwayat import jadwal |
| `AppSetting` | Pengaturan sistem berbentuk key-value |
| `PickingProgress` | Progres picking per DO |
| `PickingProgressLog` | Riwayat perubahan picking |
| `DailyJobActivity` | Header lembar harian |
| `DailyJobActivityLog` | Riwayat perubahan lembar |
| `JobTransaction` | Transaksi pekerjaan per karyawan |
| `JobTransactionLog` | Riwayat transaksi |
| `ExportJob` | Job export dan status filenya |

## Relasi inti

```text
Customer ─┬─< ShipmentSchedule >─< ShipmentScheduleItem >─< QueueEntry
          └─< PickingProgress

Gate ─────< QueueEntry
Employee ─< QueueEntry (picker)
         └< PickingProgress (picker)
         └< JobTransaction

AdminUser ─< QueueLog, JobTransaction, DailyJobActivity, ExportJob

DailyJobActivity ─< JobTransaction
```

### QueueEntry ↔ ShipmentScheduleItem

Ini relasi paling penting:

- `QueueEntry.scheduleItemId` nullable;
- satu item jadwal hanya boleh punya **satu** antrian yang bukan BATAL;
- antrian menyimpan snapshot rencana (`plannedStart`, `plannedFinish`, `plannedPlateNumber`, `plannedTruckType`, `plannedCustomerName`, `plannedContainerNumbers`, dan lainnya).

### Snapshot, bukan join

Laporan tidak membaca jam rencana lewat join ke `ShipmentScheduleItem`. Nilainya sudah disalin ke antrian saat dibuat. Alasannya ada di [Integrasi Schedule ↔ Antrian](/alur/integrasi-schedule.html).

## Partial unique index

Index berikut **tidak ada di `schema.prisma`** karena Prisma belum bisa mengekspresikan kondisi `WHERE`:

```sql
CREATE UNIQUE INDEX "queue_entry_active_schedule_item_unique"
ON "QueueEntry" ("scheduleItemId")
WHERE "scheduleItemId" IS NOT NULL AND "status" <> 'BATAL';
```

Arti: slot jadwal dipakai oleh satu antrian non-BATAL. Antrian BATAL membebaskan slot. Antrian SELESAI tetap menempati slot sebagai bukti pemakaian.

::: danger Jangan dihapus
Index ini adalah pengaman terakhir terhadap double-booking. Kalau `prisma migrate dev` mencoba menggantinya menjadi index biasa, tolak perubahan itu.
:::

## Enum

| Enum | Nilai |
|---|---|
| `QueueStatus` | MENUNGGU, IN_WH, PROSES, SELESAI, BATAL |
| `QueueCategory` | RECEIVING, DELIVERY |
| `AdminRole` | ADMIN, WAREHOUSE, CS |
| `WarehouseGate` | WH1, WH2, DG |
| `StoreType` | STORE_IN, STORE_OUT |
| `EmployeePosition` | FOREMAN, TALLYMAN, OPR_FORKLIFT |
| `PickingStatus` | MENUNGGU, ON_PROCESS, SELESAI, BATAL |
| `TruckType` | CDD, CDE, FUSO, WB, FT20, FT40, OTHER |
| `ScheduleItemStatus` | PLANNED, LINKED, NO_SHOW, NO_SHOW_CLOSED |
| `ExportJobStatus` | MENUNGGU, PROSES, SELESAI, GAGAL |

## Kolom penting per model

### QueueEntry

| Kolom | Tipe | Catatan |
|---|---|---|
| `registerTime` | timestamp | Boleh dimundurkan sesuai batas backdate |
| `inWhTime`, `startTime`, `finishTime` | timestamp nullable | Diisi saat transisi |
| `slaWaitingMinutes`, `slaInWhProcessMinutes` | int | SLA per antrian |
| `containerNumbers` | text[] | Array, bukan string tunggal |
| `autoCompleted`, `autoCompletedAt` | bool, timestamp | Penanda penutupan oleh job |
| `cancelReason` | text | Diisi saat BATAL |
| `notes`, `notesFromWh` | text | Catatan CS dan gudang |

### PickingProgress

| Kolom | Catatan |
|---|---|
| `date` | Tanggal pekerjaan |
| `doNumber` | Nomor DO |
| `pickingQty`, `pickedQty` | Target dan realisasi barcode |
| `slaPerBarcodeMinutes` | Bawaan 2.5 |
| `startTime`, `finishTime` | Waktu kerja |

### JobTransaction

| Kolom | Catatan |
|---|---|
| `transactionDate` | Dari tanggal `startAt` |
| `activityType` | RECEIVING, DELIVERY, PICKING, STUFFING |
| `jobRole` | TALLYMAN atau OPR_FORKLIFT |
| `status` | DRAFT, PROSES, SELESAI, BATAL |
| `totalDo`, `totalMember` | Untuk picking/stuffing |

### ExportJob

| Kolom | Catatan |
|---|---|
| `type` | QUEUE, PICKING_PROGRESS, SCHEDULE, REPORT_SCHEDULE_VS_ACTUAL |
| `params` | JSON filter |
| `filePath`, `fileSize` | Lokasi dan ukuran file |
| `expiresAt` | 24 jam setelah dibuat |

## Migrasi

Ada 26 migrasi berurutan di `backend/prisma/migrations/`, dari `init` sampai `add_schedule_import_log`.

Aturan:

- migrasi yang sudah diterapkan tidak boleh diedit;
- perubahan schema selalu lewat migrasi baru;
- deploy memakai `prisma migrate deploy`, bukan `migrate dev`;
- `migrate dev` hanya untuk pengembangan, karena bisa membuat migrasi dan mereset database.

## Operasi yang rawan

**Mengubah tipe kolom** pada tabel besar bisa mengunci tabel. Lakukan di luar jam sibuk.

**Menghapus kolom** yang masih dipakai kode lama akan membuat error saat rollback. Hapus setelah deploy kode baru.

**Mengisi nilai array** membutuhkan backfill; migrasi yang ada melakukannya untuk `containerNumbers`.

## Query yang mahal

Halaman daftar memakai `skip`/`take` dengan `orderBy` pada kolom yang terindeks. Kalau data bertambah besar dan halaman terasa lambat, periksa rencana query sebelum menambah index. Menambah index tanpa alasan akan memperlambat penulisan.

Kandidat index yang perlu dipertimbangkan saat volume naik:

- `QueueEntry.registerTime` (filter tanggal);
- `QueueEntry.status` (filter status);
- `PickingProgress.date`;
- `JobTransaction.transactionDate`.

Periksa dulu dengan `EXPLAIN ANALYZE` sebelum menambah.

## Backup

Database adalah satu-satunya sumber kebenaran. Prosedur backup dan restore ada di [Backup & Restore](/it/backup-restore.html).
