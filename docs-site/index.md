---
layout: home

hero:
  name: Warehouse Queue
  text: Dokumentasi Aplikasi
  tagline: Panduan operasional untuk pengguna dan panduan teknis untuk tim IT, lengkap dengan diagram alur.
  image:
    src: /logo.svg
    alt: Warehouse Queue
  actions:
    - theme: brand
      text: Mulai untuk Pengguna
      link: /pengguna/
    - theme: alt
      text: Panduan IT
      link: /it/
    - theme: alt
      text: Lihat Diagram
      link: /alur/

features:
  - title: Untuk Pengguna
    details: Cara mencatat truk, memanggil gate, mengisi picking, menutup antrian, dan membaca laporan harian. Ditulis tanpa istilah teknis.
    link: /pengguna/
    linkText: Buka panduan pengguna
  - title: Untuk Tim IT
    details: Arsitektur, struktur kode, referensi endpoint, model database, job terjadwal, backup, dan troubleshooting.
    link: /it/
    linkText: Buka panduan IT
  - title: Alur & Diagram
    details: Lima diagram draw.io yang menjelaskan alur bisnis, siklus status, integrasi jadwal, dan arsitektur sistem.
    link: /alur/
    linkText: Lihat diagram
  - title: Referensi
    details: Glosarium istilah, daftar status dan enum, panduan screenshot, serta cara berkontribusi pada dokumentasi.
    link: /referensi/glosarium.html
    linkText: Buka referensi
---

## Apa isi dokumentasi ini

Dokumentasi ini menjelaskan aplikasi antrian truk gudang dari dua sudut yang berbeda, karena keduanya membutuhkan penjelasan yang berbeda.

**Panduan pengguna** menjawab pertanyaan saat bekerja: tombol mana yang ditekan, apa arti status, kenapa tombol batal tidak muncul, dan bagaimana membaca angka di dashboard.

**Panduan IT** menjawab pertanyaan saat merawat: di mana aturan status disimpan, kenapa laporan memakai snapshot, apa yang terjadi saat backend restart, dan bagaimana memulihkan database.

## Mulai cepat

| Kalau Anda… | Buka |
|---|---|
| Baru pertama kali memakai aplikasi | [Login & Role](/pengguna/login-dan-role.html) |
| Petugas gudang yang butuh urutan kerja | [SOP Harian](/pengguna/sop-harian.html) |
| Teknisi yang memasang aplikasi | [Instalasi Development](/mulai/instalasi-development.html) |
| Ingin memahami keseluruhan alur | [Bisnis End-to-End](/alur/bisnis-end-to-end.html) |
| Sedang memperbaiki masalah | [Troubleshooting](/it/troubleshooting.html) |
| Butuh daftar istilah | [Glosarium](/referensi/glosarium.html) |

## Tiga prinsip yang dijelaskan berulang

Dokumentasi ini kembali ke tiga hal yang sama karena ketiganya menjelaskan hampir semua perilaku aplikasi:

1. **Status tidak bisa dilompati.** Setiap tahap punya waktu yang dibutuhkan laporan.
2. **Rencana dibekukan saat truk datang.** Laporan bulan lalu tidak berubah karena jadwal diedit hari ini.
3. **Angka dihitung, bukan disimpan.** Satu koreksi langsung memperbaiki semua turunan.

Kalau ada perilaku yang terasa aneh, biasanya jawabannya ada di salah satu dari tiga prinsip itu.
