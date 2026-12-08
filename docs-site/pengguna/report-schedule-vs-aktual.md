# Report Schedule vs Aktual

Halaman ini menjawab satu pertanyaan: seberapa tepat truk datang dan selesai dibandingkan rencananya.

## Dua tabel berdampingan

**Tabel Rencana (Schedule)** berisi baris jadwal: customer, jam rencana, tipe truk, transporter.

**Tabel Aktual (Antrian Truk)** berisi antrian yang benar-benar terjadi, termasuk yang tidak punya jadwal. Baris tanpa jadwal ditandai **(auto)** dan tetap dihitung di kolom **Total Aktual**.

Pemisahan ini penting. Kalau hanya membandingkan baris yang punya jadwal, truk walk-in akan hilang dari hitungan dan laporan terlihat lebih rapi daripada kenyataan.

## Filter

| Filter | Fungsi |
|---|---|
| Periode | Pilih tahun/bulan, atau rentang tanggal manual |
| Customer | Batasi ke satu customer |
| Transporter | Batasi ke satu transporter |
| Kategori | RECEIVING atau DELIVERY |
| Kelompok | Kelompok truk |

Filter berlaku untuk kedua tabel sekaligus, sehingga pembandingnya selalu setara.

## Ringkasan di atas

| Kartu | Arti |
|---|---|
| Total Rencana | Jumlah baris jadwal pada periode |
| Total Aktual | Jumlah antrian pada periode, termasuk walk-in |
| On-time Kedatangan | Persentase truk yang masuk dalam toleransi |
| Rata-rata Keterlambatan | Selisih rata-rata dalam menit |

## Cara variance dihitung

```text
variance kedatangan = actual masuk gudang − planned start
variance selesai    = actual selesai     − planned finish
```

Nilai positif berarti lebih lambat. Nilai negatif berarti lebih awal, dan tetap dianggap on-time.

Toleransi awalnya 15 menit untuk kedatangan dan 15 menit untuk selesai. Angka ini bisa diubah di [Pengaturan Sistem](/pengguna/pengaturan-sistem.html).

## Antrian yang dikecualikan

Antrian yang ditutup otomatis oleh sistem tidak dihitung dalam on-time. Alasannya sederhana: waktu selesainya bukan waktu kerja sebenarnya.

Antrian seperti ini tetap muncul di tabel aktual, dengan penanda, agar jumlahnya tetap terlihat.

## Kenapa angka bisa berbeda dari hitungan manual

1. **Zona waktu.** Laporan memakai jam server. Kalau jam server meleset, selisihnya ikut meleset.
2. **Snapshot rencana.** Laporan memakai rencana yang tersimpan di antrian, bukan jadwal yang sudah diedit.
3. **Walk-in.** Truk tanpa jadwal menambah Total Aktual tetapi tidak menambah Total Rencana.
4. **Auto-complete.** Antrian yang ditutup otomatis tidak masuk on-time.
5. **Batas periode.** Filter memakai tanggal kejadian, bukan tanggal input.

## Mengekspor

Tombol **Export** mengunduh kedua tabel ke satu file Excel, lengkap dengan ringkasan dan filter yang aktif.

Gunakan file ini untuk laporan bulanan. Simpan bersama file export lain agar angka yang dilaporkan bisa dilacak kembali.

## Membaca hasil dengan jujur

On-time 100% pada periode dengan sedikit truk tidak sama artinya dengan 95% pada periode sibuk. Selalu lihat jumlah dasarnya, bukan hanya persentasenya.

Kalau on-time rendah, periksa dulu jam rencananya. Jadwal yang dibuat terlalu rapat akan selalu menghasilkan keterlambatan meskipun operasional berjalan normal.

## Kalau laporan kosong

1. Periksa periode. Rentang yang salah adalah penyebab paling umum.
2. Lepas filter customer dan transporter.
3. Pastikan ada jadwal atau antrian pada tanggal tersebut.
4. Muat ulang halaman.
