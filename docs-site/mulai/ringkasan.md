# Ringkasan Aplikasi

Aplikasi antrian truk gudang. Mencatat truk yang datang, memantau pekerjaan bongkar/muat, mencocokkan rencana dengan kenyataan, dan menyusun laporan harian.

Dibangun untuk satu gudang dengan tiga peran: admin, CS, dan petugas gudang.

## Masalah yang diselesaikan

Sebelum ada aplikasi, antrian dicatat di papan tulis dan rekap disusun di spreadsheet. Tiga hal selalu hilang dalam cara itu:

1. **Waktu.** Jam datang, jam masuk gudang, dan jam selesai diingat atau ditebak.
2. **Jejak.** Kalau ada yang membetulkan angka, tidak ada yang tahu siapa dan kapan.
3. **Hubungan rencana dan kenyataan.** Jadwal ada di satu file, realisasi di file lain, dan keduanya jarang cocok.

Aplikasi ini menyimpan ketiganya di satu tempat, dengan aturan yang sama untuk semua orang.

## Modul utama

| Modul | Fungsi | Untuk siapa |
|---|---|---|
| Antrian Truk | Mencatat dan memindahkan status truk | CS, Warehouse |
| Display Antrian | Layar TV panggilan gate | Sopir |
| Schedule Pengiriman | Rencana truk per tanggal | CS |
| Picking Progress | Progres pengambilan barang | Warehouse |
| Transaksi Pekerjaan | Catatan kerja per karyawan | Warehouse |
| Daily Job Activity | Rekap harian siap cetak | Semua |
| Report Schedule vs Aktual | Ketepatan jadwal | Manajemen |
| Dashboard | Ringkasan operasional | Semua |
| Master Data | Customer, gate, karyawan, transporter | Admin |
| Pengaturan | Toleransi dan batas waktu | Admin |

## Tiga hal yang membedakannya dari pencatatan manual

**Status tidak bisa dilompati.** Truk harus melewati MENUNGGU → IN_WH → PROSES → SELESAI. Ini memaksa waktu tiap tahap benar-benar tercatat, bukan ditulis ulang di akhir.

**Rencana dibekukan.** Saat antrian dibuat dari jadwal, nilai rencana disalin. Mengubah jadwal besok tidak mengubah laporan bulan lalu.

**Angka dihitung, tidak disimpan.** Lembar harian dan laporan dibentuk dari transaksi. Satu koreksi langsung memperbaiki semua turunannya.

## Yang perlu dipahami sebelum memakai

- Aplikasi ini mencatat, bukan mengatur. Ia tidak menentukan truk mana yang harus dilayani lebih dulu.
- Ia tidak menggantikan sistem penggajian. Data transaksi bisa diekspor untuk itu, tetapi perhitungan upah ada di luar.
- Ia tidak mengirim notifikasi. Panggilan dilakukan lewat layar display.

## Teknologi

Vue 3 di depan, Node.js dan Express di belakang, PostgreSQL sebagai database, Prisma sebagai ORM. Semua berjalan di satu komputer untuk skala satu gudang.

Detail teknis ada di [Peta Panduan IT](/it/index.html).

## Mulai dari sini

- Pengguna baru → [Panduan Pengguna](/pengguna/index.html)
- Teknisi yang memasang → [Instalasi Development](/mulai/instalasi-development.html)
- Ingin melihat alurnya → [Alur Bisnis End-to-End](/alur/bisnis-end-to-end.html)
