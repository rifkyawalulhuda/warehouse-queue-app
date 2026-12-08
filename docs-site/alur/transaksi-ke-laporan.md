# Transaksi ke Laporan Harian

Daily Job Activity bukan tabel rekap yang diisi manual. Halaman itu dibentuk setiap kali dibuka, dari transaksi pekerjaan yang tersimpan. Halaman ini menjelaskan rantai perhitungannya.

<DiagramFigure
  src="/diagrams/04-transaksi-ke-laporan-harian.svg"
  drawio="/diagrams/04-transaksi-ke-laporan-harian.drawio"
  alt="Diagram pipeline transaksi pekerjaan menjadi laporan harian"
  caption="Gambar 4. Transaksi menjadi header harian, lalu dirakit menjadi sesi dan ringkasan."
/>

## Sumber tunggal: JobTransaction

Satu transaksi mewakili satu pekerjaan yang dilakukan satu orang pada satu waktu. Isinya:

| Field | Arti |
|---|---|
| `activityType` | RECEIVING, DELIVERY, PICKING, atau STUFFING |
| `jobRole` | TALLYMAN atau OPR_FORKLIFT |
| `employeeId`, `employeeName` | Karyawan yang mengerjakan |
| `truckType` | CDD, CDE, FUSO, WB, FT20, FT40, OTHER |
| `qty` | Jumlah unit |
| `totalDo`, `totalMember` | Untuk pekerjaan picking/stuffing |
| `startAt`, `finishAt` | Jam kerja |
| `status` | DRAFT, PROSES, SELESAI, BATAL |
| `transactionDate` | Tanggal pengelompokan |

`transactionDate` diambil dari tanggal `startAt`. Jadi transaksi yang dikonfirmasi lewat tengah malam tetap masuk ke tanggal pekerjaannya dimulai, bukan tanggal pencatatannya.

## Empat status transaksi

```text
DRAFT ──Confirm──▶ PROSES ──Finish──▶ SELESAI
   │                  │
   └──────Batal───────┴──────────────▶ BATAL
```

- **DRAFT** belum punya jam mulai, jadi tidak masuk laporan.
- **PROSES** sudah dikonfirmasi dan punya `startAt`.
- **SELESAI** punya `finishAt`.
- **BATAL** berarti pekerjaan tidak jadi; tidak pernah masuk lembar.

Reopen dari SELESAI ke PROSES hanya bisa dilakukan ADMIN.

## Dari transaksi ke header harian

Sistem mengelompokkan transaksi berdasarkan `transactionDate`. Satu tanggal menghasilkan satu `DailyJobActivity`. Header ini tidak menyimpan angka apa pun — hanya tanggal, catatan, dan siapa yang terakhir menyentuhnya.

Saat halaman dibuka, service melakukan:

1. Ambil semua transaksi pada tanggal itu, buang yang BATAL.
2. Kelompokkan per jenis pekerjaan.
3. Susun sesi kerja per karyawan.
4. Pasangkan sesi TALLYMAN dengan OPR_FORKLIFT yang waktunya beririsan.
5. Hitung ringkasan unit.

## Aturan 422 EMPLOYEE_OVERLAP

Satu karyawan tidak boleh punya dua transaksi PROSES yang jamnya bertabrakan. Pelanggaran ditolak dengan kode `422 EMPLOYEE_OVERLAP`.

Aturan ini mencegah satu orang tercatat mengerjakan dua truk sekaligus, yang biasanya berarti salah input, bukan kerja ganda.

## Ringkasan unit

Ringkasan unit memakai pemetaan tipe truk:

| Tipe truk | Masuk kelompok |
|---|---|
| CDD, CDE | CDD/CDE |
| WB, FUSO, OTHER | WINGBOX |
| FT20, FT40 | CONTAINER |

Hasilnya dipisah antara RECEIVING dan DELIVERY, dan ditampilkan per kelompok plus total. Pemisahan ini penting karena satu truk container tidak setara dengan satu truk CDD saat menghitung kapasitas harian.

## Yang muncul di lembar

Lembar Daily Job Activity berisi:

- header tanggal dan catatan;
- tabel man power per karyawan, dengan pasangan tallyman–operator;
- ringkasan unit per kelompok truk;
- total receiving dan delivery.

Lembar bisa dicetak A4 landscape atau diekspor ke Excel. Keduanya membaca perhitungan yang sama; tidak ada angka yang disimpan terpisah.

## Kenapa tidak menyimpan rekap

Menyimpan rekap berarti menyimpan dua kebenaran. Begitu satu transaksi dikoreksi, rekap lama menjadi salah sampai ada yang ingat memperbaruinya.

Karena semua dihitung ulang saat dibuka, satu-satunya yang perlu dijaga adalah transaksinya. Ini juga alasan catatan pada lembar disimpan di header harian, bukan di salinan lembar.

## Contoh

Tiga transaksi pada 8 Desember:

| Karyawan | Role | Aktivitas | Truk | Qty | Status |
|---|---|---|---|---|---|
| Budi | TALLYMAN | RECEIVING | CDD | 2 | SELESAI |
| Andi | OPR_FORKLIFT | RECEIVING | CDD | 2 | SELESAI |
| Citra | TALLYMAN | DELIVERY | FT40 | 1 | PROSES |

Hasil di lembar:

- Receiving: 2 unit pada kelompok CDD/CDE.
- Delivery: 1 unit pada kelompok CONTAINER.
- Budi dan Andi tampil sebagai satu sesi berpasangan karena waktunya beririsan.
- Citra tampil sendiri karena operatornya belum ada.

Angka ini akan berubah otomatis kalau salah satu transaksi diedit, tanpa perlu menjalankan ulang apa pun.
