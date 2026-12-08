# Dashboard

Dashboard adalah halaman pertama setelah login. Isinya ringkasan operasional hari ini dan bulan berjalan. Semua angka dihitung saat halaman dibuka; tidak ada yang diinput manual di sini.

## Bagian atas: ringkasan hari ini

| Kartu | Arti |
|---|---|
| Jumlah Store In | Truk dengan jadwal masuk pada hari ini |
| Jumlah Store Out | Truk dengan jadwal keluar pada hari ini |
| Total Store In/Out | Gabungan keduanya |
| Sedang Diproses | Antrian berstatus IN_WH atau PROSES |
| Menunggu | Antrian berstatus MENUNGGU |
| Selesai | Antrian yang selesai hari ini |
| Over SLA | Antrian aktif yang melewati batas waktunya |

Tombol **Refresh** di kanan atas memuat ulang seluruh angka. Halaman juga memuat ulang otomatis berkala, jadi layar yang dibiarkan terbuka tidak menampilkan data beku.

## Grafik progres

**Loading & Unloading Progress** membandingkan target jadwal hari ini dengan yang sudah selesai. Kalau target kosong, grafik menampilkan pesan *Belum ada target pengiriman*, bukan garis nol yang menyesatkan.

**Picking Progress Chart** menunjukkan picked quantity dibanding target picking. Sisa quantity tampil terpisah supaya terlihat apakah kekurangan itu kecil atau besar.

## Distribusi status

Tabel dan grafik **Distribusi Status Antrian** menunjukkan berapa antrian di tiap status. Bentuknya berguna untuk menjawab pertanyaan sederhana: apakah truk menumpuk di gate, atau macet di proses?

Pola yang biasa terlihat:

- Menunggu tinggi, proses rendah → truk menumpuk di area tunggu.
- Proses tinggi, selesai rendah → pekerjaan di gudang lambat.
- Over SLA naik → ada tahap yang konsisten melewati batas.

## Transaksi per jam

Grafik **Receiving vs Delivery per Jam** menunjukkan jam sibuk. Dipakai untuk mengatur jumlah petugas, bukan untuk menilai individu.

## Tabel customer

**Top 5 Customer Terlama** menampilkan customer dengan durasi rata-rata terlama. **Top 5 Over SLA** menampilkan yang paling sering melewati batas.

Dua tabel ini menjawab pertanyaan berbeda:

- Terlama = butuh waktu banyak, mungkin karena volume.
- Over SLA = melewati batas, mungkin karena proses.

## Rekap harian

Bagian bawah berisi tiga rekap:

1. **Rekap Harian Antrian** — jumlah antrian per hari.
2. **Rekap Harian Schedule** — jumlah truk terjadwal per hari.
3. **Rekap Harian Picking Progress** — total DO dan progres picking per hari.

Ketiganya memakai rentang bulan yang sama dengan pilihan di atas halaman.

## Laporan bulanan

Tombol **Print Laporan Bulanan** membuka dialog pilihan bulan, lalu menyiapkan lembar laporan lengkap untuk dicetak atau disimpan sebagai PDF.

Prosesnya bisa memakan beberapa detik pada data besar. Muncul pesan *Menyiapkan Laporan Bulanan...* — tunggu sampai selesai, jangan menekan tombol berulang kali.

Isi laporan bulanan:

- ringkasan antrian bulanan (total transaksi, delivery, receiving, rata-rata proses);
- kategori truk aktif;
- ringkasan picking progress;
- distribusi status;
- distribusi jam transaksi;
- data customer dan over SLA;
- schedule per jenis truk;
- rekap harian.

## Cara membaca angka dengan benar

**Angka hari ini memakai tanggal kejadian, bukan tanggal input.** Antrian yang dicatat mundur untuk kedatangan kemarin masuk ke angka kemarin.

**Antrian yang ditutup otomatis tidak dihitung on-time.** Kalau ada selisih kecil antara dashboard dan hitungan manual, periksa apakah ada antrian berpenanda auto-complete.

**Over SLA dihitung dari SLA per antrian.** Dua antrian dengan jenis pekerjaan berbeda bisa punya batas berbeda, jadi membandingkan hanya dari jam masuk tidak cukup.

## Kalau dashboard kosong

1. Pastikan tanggal sistem benar.
2. Pastikan sudah ada antrian pada periode itu.
3. Tekan **Refresh**.
4. Kalau tetap kosong padahal data ada di halaman Antrian Truk, catat waktu kejadian dan laporkan ke tim IT.
