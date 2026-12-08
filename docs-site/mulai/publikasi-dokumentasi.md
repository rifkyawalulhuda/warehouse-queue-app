# Publikasi Dokumentasi

Dokumentasi ini adalah situs VitePress yang bisa di-build menjadi file statis dan dipublikasikan di mana saja.

## Build lokal

```bash
cd docs-site
npm install
npm run docs:build
```

Hasilnya ada di `docs-site/.vitepress/dist/`.

Pratinjau:

```bash
npm run docs:preview
```

## Struktur URL

| Jenis | Pola |
|---|---|
| Halaman awal | `/` |
| Pengguna | `/pengguna/...` |
| IT | `/it/...` |
| Alur | `/alur/...` |
| Referensi | `/referensi/...` |

`base` diatur lewat variabel lingkungan `DOCS_BASE`:

- lokal: `/` (bawaan)
- GitHub Pages project site: `/warehouse-queue-app/`

Kalau dipublikasikan di sub-path lain, set `DOCS_BASE` sebelum build lalu build ulang.

## Pilihan publikasi

### A. Nginx di server yang sama

Salin folder hasil build ke server:

```nginx
location /docs/ {
  alias /path/to/docs-site/.vitepress/dist/;
  try_files $uri $uri/ $uri.html /docs/index.html;
}
```

Kelebihan: satu tempat dengan aplikasi, tidak perlu internet. Kalau ditempatkan di sub-path seperti contoh di atas, set `DOCS_BASE=/docs/` saat build.

### B. GitHub Pages

1. Build dokumentasi.
2. Publikasikan folder `dist` ke branch `gh-pages`.
3. Atur `base` sesuai nama repositori.

Kelebihan: bisa diakses dari luar tanpa VPN. Kekurangan: dokumentasi internal menjadi publik.

::: warning Dokumen internal
Halaman IT berisi detail arsitektur dan prosedur backup. Jangan publikasikan ke internet tanpa memeriksa isinya.
:::

### C. Server file internal

Salin hasil build ke folder yang dibagikan lewat jaringan. Tautan berbentuk `file:///` berfungsi untuk sebagian besar halaman, tetapi beberapa fitur pencarian membutuhkan HTTP.

## Pemeriksaan sebelum publikasi

- [ ] `npm run docs:build` tanpa error
- [ ] `npm run docs:diagrams` menghasilkan semua SVG
- [ ] Tautan internal tidak ada yang mati
- [ ] Diagram tampil di halaman alur
- [ ] Tautan unduh `.drawio` berfungsi
- [ ] Pencarian lokal mengembalikan hasil
- [ ] Tidak ada data pelanggan asli di screenshot
- [ ] Tidak ada `.env` atau kredensial di teks

## Pencarian

Pencarian lokal diaktifkan di `config.mts`:

```ts
themeConfig: {
  search: { provider: 'local' }
}
```

Pencarian memakai index yang dibuat saat build. Setelah menambah halaman, build ulang agar halaman itu bisa dicari.

## Tema dan tampilan

Warna dan tipografi ada di `.vitepress/theme/custom.css`. Komponen khusus:

| Komponen | Fungsi |
|---|---|
| `DiagramFigure` | Menampilkan SVG dengan keterangan dan tautan `.drawio` |
| `ScreenshotSlot` | Placeholder tangkapan layar |

Keduanya global, jadi bisa dipakai di halaman mana pun tanpa import.

## Memperbarui dokumentasi bersamaan dengan aplikasi

Dokumentasi berada di repositori yang sama. Alur yang disarankan:

1. Ubah kode.
2. Ubah halaman terkait.
3. Regenerasi diagram bila alur berubah.
4. Build dokumentasi di pipeline yang sama dengan aplikasi.

Dengan cara ini, dokumentasi tidak pernah jauh tertinggal dari kenyataan.

## Kalau build gagal

| Pesan | Penyebab |
|---|---|
| Dead link | Tautan `.html` menunjuk halaman yang tidak ada |
| Cannot find module | `npm install` belum dijalankan |
| Syntax error di `.md` | Blok kode atau tag Vue tidak tertutup |
| Diagram 404 | SVG belum dibuat; jalankan `npm run docs:diagrams` |

VitePress menghentikan build pada tautan mati. Ini disengaja: tautan rusak lebih membingungkan daripada build yang gagal.

## Ukuran dan performa

Situs ini kecil: puluhan halaman dan lima diagram. Build selesai dalam hitungan detik dan hasilnya beberapa ratus kilobyte.

Kalau nanti ditambah banyak gambar, pertimbangkan mengompres PNG dan memakai `loading="lazy"` (sudah dipakai komponen `DiagramFigure`).
