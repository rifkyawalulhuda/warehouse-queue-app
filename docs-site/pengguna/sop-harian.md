# SOP Harian

Urutan kerja dari pagi sampai tutup. Tujuannya bukan menambah birokrasi, tetapi memastikan tidak ada truk yang tercatat setengah jalan.

## Sebelum shift

- [ ] Buka aplikasi dan pastikan bisa login.
- [ ] Buka halaman display di layar TV, klik sekali untuk mengaktifkan suara.
- [ ] Periksa apakah gate hari ini sudah sesuai (WH1, WH2, DG).
- [ ] Lihat jadwal hari ini: berapa truk, customer mana, jam berapa.
- [ ] Siapkan petugas untuk jam sibuk.

## Saat truk datang

1. Cari baris jadwal truk tersebut.
2. Buat antrian, pilih **dari jadwal** bila ada.
3. Cocokkan plat dan sopir dengan kenyataan.
4. Simpan.
5. Pastikan antrian muncul di layar display.

Kalau truk tidak ada di jadwal, buat antrian manual dan catat alasannya bila perlu.

## Saat memanggil

1. Pilih gate tujuan.
2. Tekan Panggil.
3. Pastikan nomor truk dan gate muncul di display.
4. Dengarkan konfirmasi suara bila aktif.

## Saat truk masuk

Ubah status ke **IN_WH** begitu truk melewati gate. Jangan menunggu sampai bongkar dimulai; dua kejadian itu berbeda dan waktunya dibutuhkan laporan.

## Saat pekerjaan mulai

Ubah status ke **PROSES** dan tunjuk picker bila ada.

Catat transaksi pekerjaan untuk tallyman dan operator yang terlibat. Transaksi boleh menyusul, tetapi jam mulainya harus benar.

## Saat pekerjaan selesai

1. Pilih jenis pekerjaan (loading type).
2. Ubah status ke **SELESAI**.
3. Selesaikan transaksi pekerjaan.
4. Periksa apakah ada catatan gudang yang perlu ditambahkan.

## Sepanjang hari

- Perbarui picked qty pada picking progress setiap beberapa jam, bukan hanya di akhir.
- Periksa dashboard: apakah ada antrian menumpuk di satu status?
- Periksa baris berkedip di display; itu truk yang baru dipanggil.
- Kalau ada pembatalan, tulis alasan yang jelas.

## Akhir shift

- [ ] Pastikan tidak ada antrian yang masih MENUNGGU padahal truknya sudah pulang.
- [ ] Periksa picking progress: apakah ada DO yang seharusnya selesai?
- [ ] Selesaikan transaksi yang masih PROSES.
- [ ] Buka Daily Job Activity, periksa apakah angkanya masuk akal.
- [ ] Tambahkan catatan harian bila ada kejadian penting.
- [ ] Cetak atau simpan lembar harian bila menjadi kebiasaan.
- [ ] Verifikasi display masih menampilkan data terbaru.

## Akhir bulan

- [ ] Pastikan semua antrian bulan ini sudah final atau batal.
- [ ] Periksa jadwal yang masih NO_SHOW, tutup bila perlu.
- [ ] Buka Report Schedule vs Aktual untuk periode bulan ini.
- [ ] Ekspor laporan dan simpan di folder arsip.
- [ ] Cetak laporan bulanan dari dashboard bila diminta.
- [ ] Bandingkan angka dengan catatan manual; selisih besar perlu ditelusuri.

## Pembagian tugas yang disarankan

| Waktu | CS | Warehouse |
|---|---|---|
| Pagi | Periksa jadwal, siapkan antrian | Siapkan gate dan display |
| Siang | Input antrian baru, pantau dashboard | Panggil truk, ubah status, isi catatan |
| Sore | Periksa laporan, lengkapi data | Selesaikan picking dan transaksi |
| Tutup | Ekspor dan arsip | Cetak lembar harian |

Pembagian ini bukan aturan kaku. Yang penting setiap perpindahan status punya orang yang bertanggung jawab.

## Tiga hal yang paling sering terlupakan

1. **Mengisi jenis pekerjaan saat menutup antrian.** Tanpa ini, antrian tidak bisa diselesaikan.
2. **Memperbarui picked qty.** Progres yang tidak diperbarui membuat dashboard menyesatkan.
3. **Menutup jadwal no-show.** Daftar no-show yang menumpuk membuat laporan bulanan sulit dijelaskan.

## Kalau ada yang tidak berjalan

Ikuti urutan ini sebelum menghubungi tim IT:

1. Muat ulang halaman (Ctrl+F5).
2. Periksa koneksi jaringan.
3. Coba di browser lain.
4. Catat: halaman apa, jam berapa, apa yang dilakukan, pesan error yang muncul.
5. Baru laporkan dengan catatan tersebut.

Laporan tanpa detail biasanya memakan waktu lebih lama untuk ditelusuri.
