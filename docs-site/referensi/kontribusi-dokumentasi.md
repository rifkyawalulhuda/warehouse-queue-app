# Kontribusi Dokumentasi

Dokumentasi ini hidup di repositori yang sama dengan aplikasi. Perubahan kode yang mengubah perilaku sebaiknya disertai perubahan dokumen di pull request yang sama.

## Menjalankan lokal

```bash
cd docs-site
npm install
npm run docs:dev
```

Buka `http://localhost:5173/`.

Perintah lain:

```bash
npm run docs:build     # build ke .vitepress/dist
npm run docs:preview   # pratinjau hasil build
npm run docs:diagrams  # buat ulang SVG + .drawio
```

## Struktur

```text
docs-site/
├── .vitepress/
│   ├── config.mts          navigasi, sidebar, pilihan tema
│   └── theme/              tema, komponen, CSS
├── alur/                   penjelasan alur + diagram
├── pengguna/               panduan untuk pengguna
├── it/                     panduan teknis
├── referensi/              glosarium, enum, screenshot
├── public/
│   ├── diagrams/           SVG dan sumber .drawio
│   └── screenshots/        tangkapan layar
└── scripts/
    └── build-diagrams.mjs  generator diagram
```

## Gaya penulisan

- Bahasa Indonesia, kalimat pendek.
- Sebut pelaku: "petugas", "admin", "job", bukan "sistem" secara umum.
- Hindari istilah teknis di bagian pengguna; kalau terpaksa, jelaskan sekali.
- Tulis konsekuensi, bukan hanya aturan. "Ditolak karena laporan bisa berubah" lebih berguna daripada "tidak diizinkan".
- Jangan mengklaim fitur yang belum ada.

## Menambah halaman

1. Buat file `.md` di folder yang sesuai.
2. Tambahkan ke `sidebar` di `config.mts`.
3. Tambahkan tautan dari halaman yang relevan.
4. Jalankan `npm run docs:build` untuk memastikan tidak ada tautan mati.

## Menambah diagram

Diagram dibuat dari kode, bukan digambar manual, agar bisa diregenerasi saat alur berubah.

1. Buka `scripts/build-diagrams.mjs`.
2. Tambahkan fungsi diagram baru setelah fungsi terakhir.
3. Daftarkan di `DIAGRAMS`.
4. Jalankan `npm run docs:diagrams`.
5. Periksa SVG hasilnya di browser.
6. Pakai di halaman:

```md
<DiagramFigure
  src="/diagrams/06-nama-diagram.svg"
  drawio="/diagrams/06-nama-diagram.drawio"
  alt="Deskripsi untuk pembaca layar"
  caption="Gambar 6. Penjelasan singkat."
/>
```

Aturan diagram:

- satu ide per diagram;
- maksimal sekitar 12 node;
- label singkat, hindari dua baris panjang;
- warna dipakai untuk makna, bukan hiasan;
- sediakan `.drawio` agar bisa diedit manual di draw.io.

## Memperbarui setelah perubahan kode

| Perubahan kode | Dokumen yang perlu diperbarui |
|---|---|
| Endpoint baru | `it/backend-api.md` |
| Enum baru | `referensi/status-enum.md` |
| Kolom database | `it/database.md` |
| Job baru | `it/job-terjadwal.md` |
| Pengaturan baru | `pengguna/pengaturan-sistem.md` |
| Alur bisnis berubah | `alur/*` + regenerasi diagram |
| Tampilan berubah | screenshot terkait |

## Menjaga tautan tetap benar

Tautan internal ditulis dengan akhiran `.html`, misalnya:

```md
[Antrian Truk](/pengguna/antrian-truk.html)
```

Akhiran ini diperlukan agar tautan tetap bekerja pada hosting statis biasa. VitePress memvalidasi tautan saat build; kalau ada yang salah, build akan menampilkan peringatan.

## Checklist sebelum merge

- [ ] `npm run docs:build` berhasil
- [ ] Tidak ada tautan mati
- [ ] Diagram diperbarui bila alur berubah
- [ ] Istilah sesuai glosarium
- [ ] Tidak ada data pelanggan asli di screenshot
- [ ] Perubahan menyebutkan sumber di kode bila menjelaskan perilaku

## Yang sebaiknya tidak dilakukan

- Menyalin isi kode ke dokumen. Kode berubah; dokumen akan ketinggalan. Jelaskan perilakunya.
- Menulis tutorial yang belum pernah dicoba.
- Menambah diagram dekoratif tanpa informasi.
- Menggunakan istilah berbeda untuk hal yang sama di dua halaman.
