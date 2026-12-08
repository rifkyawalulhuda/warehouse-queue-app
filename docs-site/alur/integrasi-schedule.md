# Integrasi Schedule ↔ Antrian

Jadwal pengiriman dan antrian truk adalah dua hal berbeda yang saling terhubung. Halaman ini menjelaskan aturan hubungannya, termasuk apa yang terjadi saat salah satunya berubah.

<DiagramFigure
  src="/diagrams/03-integrasi-schedule-antrian.svg"
  drawio="/diagrams/03-integrasi-schedule-antrian.drawio"
  alt="Diagram integrasi schedule pengiriman dan antrian truk"
  caption="Gambar 3. Satu baris jadwal menjadi satu antrian; status slot mengikuti kejadian pada antrian."
/>

## Dua record, satu slot

`ShipmentScheduleItem` adalah satu baris jadwal — satu truk yang direncanakan. `QueueEntry` adalah satu truk yang benar-benar datang.

Hubungannya dijaga oleh dua hal:

1. Kolom `scheduleItemId` di antrian.
2. Indeks unik parsial di database: satu baris jadwal hanya boleh punya **satu** antrian yang tidak berstatus BATAL.

Artinya, dua petugas yang mencoba memakai slot yang sama pada saat bersamaan akan ditolak oleh database, bukan hanya oleh tampilan. Ini mencegah double-booking yang sering terjadi kalau pengecekan hanya dilakukan di layar.

## Snapshot rencana

Saat antrian dibuat dari jadwal, sistem menyalin nilai rencana ke antrian:

| Kolom antrian | Sumber |
|---|---|
| `plannedStart`, `plannedFinish` | Jam rencana baris jadwal |
| `plannedPlateNumber` | Plat nomor rencana |
| `plannedTruckType` | Tipe truk rencana |
| `plannedCustomerId`, `plannedCustomerName` | Customer jadwal |
| `plannedTransporterName` | Transporter rencana |
| `plannedDriverName` | Sopir rencana |
| `plannedContainerNumbers` | Nomor container rencana |

Penyalinan ini disebut snapshot karena nilainya **dibekukan**. Kalau CS mengubah jadwal besok, antrian yang sudah dibuat hari ini tidak ikut berubah. Laporan tetap bisa menjawab "apa yang direncanakan saat truk itu datang", bukan "apa rencana terbaru".

Tanpa snapshot, laporan akan berubah sendiri setiap kali jadwal diedit, dan angka bulan lalu tidak bisa dipertanggungjawabkan.

## Status baris jadwal

| Status | Arti | Bisa dipakai antrian baru? |
|---|---|---|
| **PLANNED** | Direncanakan, belum ada truk | Ya |
| **LINKED** | Sudah dipakai antrian aktif | Tidak |
| **NO_SHOW** | Ditandai sistem karena truk tidak datang | Ya, bila masih dalam batas backdate |
| **NO_SHOW_CLOSED** | Ditutup admin | Tidak |

Baris berstatus LINKED tetap LINKED selama antriannya belum selesai atau batal. Saat antrian **BATAL**, baris kembali ke PLANNED dan slotnya bebas lagi.

Antrian SELESAI tidak mengubah status baris; baris tetap LINKED sebagai bukti bahwa slot itu terpakai.

## Aturan perubahan data

**Jadwal diubah setelah antrian dibuat.** Hanya berpengaruh pada baris yang belum punya antrian aktif. Antrian yang sudah terhubung tetap memakai snapshot lamanya.

**Baris jadwal dihapus.** Ditolak bila masih ada antrian yang menautkannya. Hapus atau batalkan antriannya lebih dulu.

**Antrian dibuat tanpa jadwal.** Sah. Antrian seperti ini tidak menambah atau mengurangi status slot mana pun.

**Nomor polisi dan nama customer dikunci.** Selama antrian terhubung ke jadwal, dua field ini tidak bisa diubah dari form antrian. Kalau kenyataannya berbeda, itu informasi penting: truk yang datang bukan truk yang dijadwalkan. Buka jadwalnya, atau batalkan antriannya.

## No-show: kapan jadwal dianggap gagal

Job berkala berjalan tiap jam dan memeriksa baris jadwal dengan aturan:

1. Status masih PLANNED.
2. Sudah ada `plannedFinish`.
3. Waktu sekarang sudah melewati `plannedFinish` ditambah grace period.

Grace period awal adalah **24 jam** dan bisa diubah di halaman Settings. Kalau semua syarat terpenuhi, baris ditandai **NO_SHOW** dan waktu penandaannya dicatat.

Menutup no-show adalah keputusan admin:

```text
NO_SHOW → NO_SHOW_CLOSED
```

Penutupan mencatat siapa yang menutup dan kapan. Ini mencegah daftar no-show menumpuk tanpa keputusan.

## Truk yang datang terlambat

Truk yang datang setelah ditandai NO_SHOW masih bisa dilayani, selama kedatangannya masih dalam batas backdate. Petugas membuat antrian dan menautkannya ke baris tersebut; statusnya kembali LINKED.

Batas backdate diatur di Settings, nilai awalnya 7 hari. Di luar batas itu, catat sebagai antrian tanpa jadwal.

## Contoh variance

Toleransi on-time awal adalah 15 menit untuk kedatangan dan 15 menit untuk selesai.

| Rencana mulai | Aktual masuk | Selisih | Hasil |
|---|---|---|---|
| 08:00 | 08:10 | +10 menit | On-time |
| 08:00 | 09:30 | +90 menit | Terlambat |
| 08:00 | 07:55 | −5 menit | On-time (lebih awal) |

Variance dihitung dari snapshot rencana pada antrian, bukan dari jadwal yang mungkin sudah diedit belakangan.

## Batasan yang disengaja

- Satu slot tidak bisa dipakai dua antrian aktif.
- Snapshot tidak ikut berubah saat jadwal diedit.
- Menghapus jadwal yang sudah punya antrian ditolak.
- Menutup no-show hanya bisa dilakukan ADMIN, bukan otomatis.

Batasan ini ada supaya laporan historis tetap konsisten. Kalau kebutuhan operasional menuntut sebaliknya, ubah aturannya di kode service, bukan dengan mengedit database langsung.

Untuk melihat bagaimana rencana dan kenyataan dihitung menjadi laporan, buka [Report Schedule vs Aktual](/pengguna/report-schedule-vs-aktual.html).
