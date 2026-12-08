# Daily Job Activity

Halaman ini adalah lembar kerja harian yang dirakit dari transaksi pekerjaan. Tidak ada yang diinput di sini selain catatan; semua angka dihitung ulang setiap kali halaman dibuka.

## Dua halaman

**Daftar** (`/daily-job-activity`) menampilkan satu baris per tanggal. Setiap baris punya ringkasan dan tombol untuk membuka detail.

**Detail** (`/daily-job-activity/:id`) menampilkan lembar lengkap satu tanggal: man power, ringkasan unit, dan catatan.

## Isi lembar

| Bagian | Isi |
|---|---|
| Header | Tanggal, customer, cuaca, catatan |
| Man Power | Daftar sesi kerja per pasangan tallyman–operator |
| Ringkasan Unit | Jumlah truk per kelompok, dipisah receiving dan delivery |
| Total | Total receiving, delivery, dan keseluruhan |

## Cara sesi dipasangkan

Sistem mencari tallyman dan operator forklift yang jam kerjanya beririsan, lalu menampilkannya sebagai satu sesi. Kalau operator belum ada, tallyman tetap tampil sendiri.

Pasangan ini berguna untuk melihat apakah satu tallyman selalu didampingi operator, atau ada pekerjaan yang berjalan tanpa operator.

## Kelompok truk

| Tipe | Kelompok |
|---|---|
| CDD, CDE | CDD/CDE |
| WB, FUSO, OTHER | WINGBOX |
| FT20, FT40 | CONTAINER |

Total dihitung dari jumlah unit, bukan jumlah baris. Satu transaksi dengan qty 3 dihitung 3 unit.

## Mengisi catatan

Catatan disimpan di header harian. Isinya untuk hal yang tidak tertangkap angka, misalnya:

- *"Hujan sejak jam 14, bongkar muat dihentikan sementara."*
- *"Forklift 2 rusak, pekerjaan dialihkan."*

Catatan bisa diubah kapan saja, termasuk setelah tanggalnya lewat.

## Mencetak

Tombol **Print** menghasilkan lembar A4 landscape dengan tanda tangan dan kolom kosong untuk catatan tambahan. Lembar ini yang biasa ditempel di papan atau dilampirkan ke laporan bulanan.

## Mengekspor Excel

Tombol **Export Excel** mengunduh lembar yang sama dalam format spreadsheet, lengkap dengan ringkasan unit.

Gunakan ekspor ketika angka perlu digabung dengan laporan lain. Untuk arsip tanda tangan, cetak PDF.

## Kenapa angka bisa berubah

Karena lembar dihitung dari transaksi, mengubah satu transaksi akan mengubah lembar tanggal tersebut. Ini disengaja: satu sumber kebenaran, bukan dua.

Kalau lembar bulan lalu berubah setelah ada koreksi, itu tanda sistem bekerja benar. Yang perlu dijaga adalah transaksinya, bukan lembarnya.

## Kalau lembar kosong

1. Pastikan ada transaksi berstatus PROSES atau SELESAI pada tanggal itu.
2. Periksa `transactionDate` transaksi. Tanggal diambil dari jam mulai, bukan tanggal input.
3. Pastikan transaksi tidak berstatus BATAL atau DRAFT.

## Kalau angka unit tidak cocok

Periksa tipe truk pada transaksi. Kesalahan paling umum adalah memilih CDD untuk truk yang sebenarnya FT20, sehingga masuk ke kelompok yang salah.

Perbaiki transaksinya, lalu muat ulang lembar. Tidak perlu membuat ulang header.
