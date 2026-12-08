# FAQ Pengguna

## Login

**Saya lupa password, bagaimana?**
Hubungi admin. Admin mengganti password lewat Master Admin. Tidak ada reset mandiri.

**Kenapa saya diminta login terus?**
Sesi berlaku 12 jam. Kalau lebih cepat dari itu, mungkin ada yang membersihkan data browser atau memakai jendela privat.

**Bisakah satu akun dipakai bergantian shift?**
Bisa secara teknis, tetapi jangan. Semua aksi tercatat atas nama akun itu, jadi jejaknya menjadi tidak berguna.

## Antrian

**Truk datang tapi tidak ada di jadwal.**
Buat antrian manual. Antrian manual tidak punya pembanding rencana, tetapi tetap tercatat dan masuk laporan aktual.

**Kenapa tombol Batal tidak muncul?**
Antrian sudah berstatus PROSES. Batal hanya tersedia sampai IN_WH.

**Salah pilih gate, bagaimana?**
Selama belum IN_WH, gate bisa diubah lewat edit. Setelah IN_WH, gate terkunci.

**Bisa membatalkan antrian yang sudah selesai?**
Tidak. Status SELESAI dan BATAL bersifat final untuk semua role.

**Kenapa data tidak muncul di layar TV?**
Display hanya menampilkan status MENUNGGU, IN_WH, dan PROSES. Pastikan antrian tidak SELESAI/BATAL, dan muat ulang halamannya.

**Suara panggilan tidak keluar.**
Klik sekali di halaman display untuk memberi izin audio. Periksa juga apakah gate punya nomor dan area terisi.

**Waktu registrasi ditolak.**
Backdate melewati batas. Periksa Pengaturan Sistem, atau catat tanpa memundurkan waktu.

**Kenapa antrian saya hilang dari daftar?**
Kemungkinan terfilter tanggal atau status. Filter tersimpan di URL; lepas filternya. Kalau tetap tidak ada, cari dengan nomor polisi.

## Schedule

**Bisakah satu jadwal berisi banyak truk?**
Ya. Satu jadwal berisi banyak baris, dan setiap baris adalah satu truk.

**Kenapa baris tidak bisa dipilih saat membuat antrian?**
Baris sudah LINKED ke antrian lain, atau berstatus NO_SHOW_CLOSED.

**Mengubah jadwal, kenapa antrian tidak berubah?**
Antrian menyimpan snapshot rencana saat dibuat. Perubahan jadwal tidak menimpa snapshot.

**Kenapa jadwal saya dihapus?**
Jadwal yang sudah punya antrian tidak bisa dihapus. Kalau hilang, periksa apakah ada perubahan dari akun lain lewat log.

**Import gagal semua.**
Biasanya nama kolom diubah. Unduh ulang template dan isi tanpa mengubah header.

## Picking

**Picked qty saya masukkan 10, kenapa jadi 10 bukan 15?**
Input bersifat kumulatif. Isi total sejauh ini, bukan tambahan.

**Bisakah mengubah picked qty setelah selesai?**
Tidak. Selesaikan hanya ketika angka sudah benar.

**Progress tidak bergerak.**
Pastikan status ON_PROCESS dan angka picked bertambah.

**Time Remaining negatif, artinya apa?**
Sudah melewati target waktu berdasarkan SLA per barcode.

## Transaksi dan Daily Job

**Transaksi saya tidak muncul di lembar harian.**
Masih DRAFT atau BATAL. Konfirmasi dulu.

**Muncul pesan EMPLOYEE_OVERLAP.**
Karyawan yang sama punya dua transaksi dengan jam bertabrakan. Koreksi jam atau ganti nama.

**Kenapa lembar bulan lalu berubah?**
Karena lembar dihitung ulang dari transaksi. Kalau ada koreksi, angkanya ikut berubah.

**Bisa menambah baris manual di lembar?**
Tidak. Tambahkan lewat transaksi pekerjaan.

## Laporan

**On-time terlihat terlalu bagus.**
Periksa toleransi di Pengaturan Sistem dan jumlah truk sebagai dasar. Persentase tanpa jumlah tidak berarti.

**Angka laporan berbeda dengan Excel manual saya.**
Bandingkan empat hal: filter tanggal, filter customer, perlakuan walk-in, dan antrian auto-complete.

**Kenapa ada baris (auto)?**
Itu antrian tanpa jadwal. Tetap dihitung di aktual, tidak di rencana.

## Export

**File tidak bisa diunduh.**
File berlaku 24 jam. Buat export baru bila sudah lewat.

**Export lama sekali.**
Data di atas 5.000 baris diproses di latar belakang. Tunggu notifikasi, jangan menekan tombol berulang.

**Bisa mengirim file lewat email?**
Belum ada fitur itu. Unduh lalu kirim manual.

## Umum

**Aplikasi terasa lambat sore hari.**
Kemungkinan data hari itu sudah besar atau ada export berjalan. Coba lagi beberapa saat.

**Apakah data aman kalau listrik mati?**
Data tersimpan di database begitu disimpan. Yang bisa hilang adalah perubahan yang belum ditekan simpan.

**Siapa yang bisa melihat data ini?**
Hanya pengguna yang login, kecuali halaman display yang memang publik di jaringan internal.
