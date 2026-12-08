# Dokumentasi Warehouse Queue App

Situs [VitePress](https://vitepress.dev) berisi panduan pengguna dan panduan IT untuk aplikasi antrian truk.

## Menjalankan

```bash
npm install
npm run docs:dev
```

Buka `http://localhost:5173/`.

| Perintah | Fungsi |
|---|---|
| `npm run docs:dev` | Server pengembangan dengan hot reload |
| `npm run docs:build` | Build statis ke `.vitepress/dist` |
| `npm run docs:preview` | Pratinjau hasil build |
| `npm run docs:diagrams` | Bangun ulang diagram (SVG + `.drawio`) |

## Struktur

```text
docs-site/
├── .vitepress/
│   ├── config.mts              navigasi, sidebar, tema, pencarian
│   └── theme/
│       ├── custom.css          warna dan tipografi
│       ├── index.ts            registrasi komponen global
│       └── components/
│           ├── DiagramFigure.vue   gambar + tautan sumber
│           └── ScreenshotSlot.vue  placeholder screenshot
├── mulai/                      ringkasan, instalasi, produksi, publikasi
├── pengguna/                   panduan non-teknis
├── it/                         panduan teknis
├── alur/                       penjelasan alur + diagram
├── referensi/                  glosarium, enum, kontribusi
├── diagrams/                   sumber .drawio
├── public/                     aset statis (SVG, screenshot, logo)
└── scripts/                    generator dan exporter diagram
```

## Diagram

Diagram dibuat dari kode di `scripts/build-diagrams.mjs`, lalu diekspor dengan draw.io Desktop:

1. `node scripts/build-diagrams.mjs` menulis `diagrams/*.drawio`.
2. `node scripts/export-diagrams.mjs` mengekspor ke `public/diagrams/*.svg` dan menyalin sumber `.drawio`.

Syarat: draw.io Desktop terpasang. Set `DRAWIO_BIN` bila lokasinya bukan `C:\Program Files\draw.io\draw.io.exe`.

## Publikasi

`base` mengikuti variabel `DOCS_BASE`. Untuk GitHub Pages project site:

```bash
DOCS_BASE=/warehouse-queue-app/ npm run docs:build
```

Workflow `.github/workflows/docs.yml` melakukan ini otomatis pada setiap push ke `main` yang menyentuh `docs-site/`.

## Konvensi

- Bahasa Indonesia, kalimat pendek.
- Tautan internal memakai akhiran `.html` agar tetap bekerja di hosting statis.
- Setiap perilaku yang dijelaskan harus bisa ditelusuri ke kode di repositori ini.
- Screenshot memakai placeholder sampai gambar asli tersedia; lihat `referensi/panduan-screenshot.md`.
