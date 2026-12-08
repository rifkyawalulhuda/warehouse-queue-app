# Bisnis End-to-End

Halaman ini menelusuri satu hari operasional dari awal sampai akhir: siapa melakukan apa, data apa yang terbentuk, dan di mana hasilnya bisa dilihat.

<DiagramFigure
  src="/diagrams/01-alur-bisnis-end-to-end.svg"
  drawio="/diagrams/01-alur-bisnis-end-to-end.drawio"
  alt="Diagram alur bisnis end-to-end"
  caption="Gambar 1. Dari jadwal pagi sampai laporan bulanan, dengan tiga jalur paralel di sisi gudang."
/>

## Pagi: rencana

CS membuka **Schedule Pengiriman** dan menyusun rencana hari itu. Untuk jadwal panjang, ia mengimpor dari Excel.

Setiap baris berisi satu truk: tipe, plat, transporter, sopir, container, dan estimasi jam. Baris tanpa plat boleh, karena rencana sering dibuat sebelum truk ditentukan.

Yang penting diisi adalah **estimasi jam selesai**. Tanpa itu, truk yang tidak datang tidak akan pernah ditandai no-show.

Hasil pagi ini: sekumpulan baris berstatus `PLANNED`.

## Truk datang: antrian

Saat truk tiba, petugas membuat antrian. Kalau truk ada di jadwal, ia memilih slotnya; sistem menyalin rencana ke antrian sebagai snapshot dan menandai slot `LINKED`.

Kalau truk tidak terjadwal, antrian dibuat manual. Truk seperti ini tetap tercatat dan tetap masuk laporan aktual, hanya tidak punya pembanding rencana.

Sejak titik ini, truk punya empat waktu yang akan diisi satu per satu.

## Di lapangan: empat kejadian

```text
Registrasi → Masuk gudang → Mulai kerja → Selesai
MENUNGGU      IN_WH           PROSES        SELESAI
```

Setiap perpindahan dilakukan dari halaman Antrian Truk dan tercatat di log beserta pelakunya.

Kenapa dipisah empat, bukan dua? Karena pertanyaan manajemen tidak berhenti di "kapan selesai":

- **Registrasi → masuk gudang** mengukur antrean di gate.
- **Masuk gudang → mulai kerja** mengukur waktu tunggu di dalam.
- **Mulai → selesai** mengukur durasi pekerjaan.

Tiga angka itu punya penyebab berbeda dan perbaikan berbeda.

## Panggilan ke gate

Setelah registrasi, petugas memanggil truk dengan memilih gate. Nomor truk dan gate muncul di layar display, dan suara panggilan berbunyi bila gate punya area.

Sopir melihat layar, bukan membuka aplikasi. Ini alasan display dibuat terpisah dan tanpa login.

## Pekerjaan gudang berjalan paralel

Sementara truk menunggu, dua alur lain berjalan:

**Picking progress.** Untuk DO yang harus diambil, petugas mencatat picked qty secara kumulatif. Progres dan sisa waktu dihitung dari jumlah barcode, bukan jumlah DO.

**Transaksi pekerjaan.** Tallyman dan operator forklift mencatat pekerjaannya masing-masing: mulai, selesai, tipe truk, quantity.

Dua alur ini tidak saling menunggu. Truk bisa selesai tanpa picking, dan picking bisa berjalan untuk DO yang truknya belum datang.

## Sore: menutup

Saat pekerjaan selesai, petugas memilih jenis pekerjaan lalu mengubah status ke `SELESAI`. Setelah itu antrian final.

Kalau ada yang salah, koreksi dilakukan dengan mundur satu langkah, bukan dengan membuat antrian baru. Jejaknya tetap ada.

## Malam: rekap

**Daily Job Activity** membentuk lembar harian dari transaksi. Tidak ada yang mengisi lembar; ia dirakit ulang setiap kali dibuka.

Isinya: man power per pasangan tallyman–operator, ringkasan unit per kelompok truk, dan catatan harian.

Lembar ini yang dicetak dan ditandatangani.

## Akhir bulan: laporan

**Report Schedule vs Aktual** membandingkan rencana dan kenyataan. Truk tanpa jadwal tetap muncul dan ditandai.

**Laporan bulanan** dari dashboard merangkum semuanya: antrian, picking, distribusi jam, customer terlama, dan over SLA.

## Tiga jalur data, satu sumber

```text
Antrian ──────► Report Schedule vs Aktual
Transaksi ────► Daily Job Activity
Picking ──────► Picking Progress
     └─────────────► Dashboard & laporan bulanan
```

Ketiganya membaca tabel yang sama, bukan salinan. Itu sebabnya satu koreksi langsung terlihat di semua tempat.

## Apa yang terjadi kalau ada yang terlewat

| Kejadian | Akibat | Penanganan |
|---|---|---|
| Truk tidak datang | Slot tetap PLANNED | Job menandai NO_SHOW setelah grace |
| Truk datang terlambat | Slot sudah NO_SHOW | Buat antrian, slot kembali LINKED |
| Antrian lupa ditutup | Tetap PROSES berhari-hari | Job menutup setelah 3 hari, ditandai auto-complete |
| Transaksi belum selesai | Tidak masuk lembar | Selesaikan sebelum tutup shift |
| Picked qty tidak diperbarui | Progres menyesatkan | Perbarui berkala |

## Prinsip yang menyatukan semuanya

Rencana dibekukan saat truk datang. Status tidak bisa dilompati. Angka dihitung, bukan disimpan. Tiga hal ini yang membuat laporan bisa dipertanggungjawabkan berbulan-bulan kemudian.

Untuk detail tiap tahap:

- [Siklus Antrian Truk](/alur/siklus-antrian.html)
- [Integrasi Schedule ↔ Antrian](/alur/integrasi-schedule.html)
- [Transaksi ke Laporan Harian](/alur/transaksi-ke-laporan.html)
