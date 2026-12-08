# Display Antrian

Halaman display adalah layar besar di area tunggu sopir. Tujuannya satu: memberi tahu truk mana yang dipanggil dan ke gate mana.

Halaman ini **tidak memerlukan login** dan tidak punya tombol pengaturan. Begitu dibuka, ia berjalan sendiri.

## Alamat

```text
http://<alamat-server>/display/antrian-truk
```

Buka di browser, lalu tekan F11 untuk layar penuh. Sembunyikan kursor dan taskbar agar tidak mengganggu.

## Apa yang ditampilkan

Judul **Antrian Delivery & Receiving**, jam besar, lalu tabel:

| Kolom | Isi |
|---|---|
| Kategori | Delivery atau Receiving |
| Driver | Nama sopir |
| No. Truk | Nomor polisi |
| No. Kontainer | Nomor container, bila ada |
| Transporter | Nama transporter |
| Gate | Gate tujuan, setelah dipanggil |
| Customer | Nama customer |
| Jam Daftar | Waktu registrasi |
| Sisa Waktu | Sisa SLA dalam hitungan waktu |
| Status | MENUNGGU, IN WH, atau PROSES |

Di bawah tabel ada ringkasan jumlah total, delivery, receiving, menunggu, dan proses.

## Perilaku otomatis

**Data dimuat ulang tiap 12 detik.** Tidak perlu ada yang menekan refresh.

**Tabel bergulir sendiri** bila baris melebihi tinggi layar, sehingga antrian di bawah tetap terlihat.

**Panggilan suara berbunyi** ketika sebuah antrian berubah menjadi IN_WH dan sudah punya gate beserta area. Suara mengumumkan truk dan gate tujuannya.

**Baris berkedip** untuk antrian IN_WH yang baru, supaya sopir yang sedang jauh dari layar tetap menangkap perubahannya.

## Suara tidak berbunyi

Browser modern memblokir suara sebelum ada interaksi pengguna. Saat pertama membuka halaman, akan muncul peringatan **Suara paging diblokir browser** dengan tulisan *Klik untuk mengaktifkan suara*.

Klik sekali di mana saja pada halaman. Setelah itu suara akan berbunyi normal sampai halaman dimuat ulang.

Kalau volume masih tidak terdengar:

1. Periksa volume komputer dan apakah perangkat output benar.
2. Pastikan tab tidak di-mute (ikon speaker di tab).
3. Muat ulang halaman, lalu klik sekali lagi.
4. Periksa apakah gate dan area benar-benar terisi pada antrian. Tanpa keduanya, suara tidak dipicu.

## Menyiapkan layar TV

1. Nyalakan TV, sambungkan ke komputer mini atau Raspberry Pi.
2. Atur resolusi agar teks terbaca dari jarak 5–10 meter.
3. Buka halaman display di browser.
4. Klik sekali untuk mengaktifkan suara.
5. Tekan F11.
6. Matikan screensaver dan mode tidur.

Kalau perlu restart otomatis tiap pagi, jadwalkan task untuk membuka ulang browser. Halaman display aman dimuat ulang kapan saja.

## Kalau data tidak muncul

Halaman menampilkan **Belum ada transaksi hari ini** bila memang belum ada antrian pada hari itu. Ini bukan error.

Kalau seharusnya ada data:

1. Tekan **Coba lagi** pada pesan error bila muncul.
2. Periksa apakah antrian di halaman Antrian Truk berstatus MENUNGGU, IN_WH, atau PROSES. Antrian SELESAI dan BATAL tidak ditampilkan.
3. Periksa koneksi jaringan komputer display ke server.
4. Muat ulang halaman dengan Ctrl+F5.

## Yang tidak ditampilkan

Display sengaja tidak menampilkan:

- antrian SELESAI dan BATAL;
- data selain hari ini;
- tombol edit atau hapus;
- informasi internal seperti catatan gudang dan SLA menit.

Tujuannya agar layar tetap bisa dibaca sekilas dan tidak membocorkan catatan operasional ke area publik.
