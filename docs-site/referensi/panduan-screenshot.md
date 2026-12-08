# Panduan Screenshot

Dokumentasi ini memakai placeholder untuk tangkapan layar. Placeholder sengaja dipilih agar tidak ada tangkapan layar usang yang membingungkan, dan agar pengambilan gambar dilakukan sekali dengan data yang wajar.

## Cara mengisi

1. Ambil tangkapan layar sesuai daftar di bawah.
2. Simpan di `docs-site/public/screenshots/` dengan nama yang tertera.
3. Ganti komponen placeholder di halaman terkait menjadi:

```md
![Dashboard](/screenshots/dashboard.png)
```

Atau, agar tetap konsisten dengan gaya dokumentasi:

```md
<DiagramFigure
  src="/screenshots/dashboard.png"
  alt="Dashboard"
  caption="Gambar. Ringkasan dashboard pada 8 Desember."
/>
```

4. Jalankan `npm run docs:dev` dan periksa hasilnya.

## Aturan pengambilan

- Gunakan data uji yang realistis, bukan data pelanggan asli.
- Samakan ukuran jendela, misalnya 1440×900, agar semua gambar terasa satu keluarga.
- Sembunyikan bookmark bar dan tab browser.
- Jangan menampilkan token, password, atau nama orang asli.
- Simpan sebagai PNG; kualitas 80% cukup.
- Lebar minimal 1200 px agar tetap tajam di layar HiDPI.

## Daftar yang dibutuhkan

### Pengguna

| Halaman | File | Isi yang harus terlihat |
|---|---|---|
| Login & Role | `login.png` | Form login kosong |
| Login & Role | `login-error.png` | Pesan kredensial salah |
| Dashboard | `dashboard.png` | Kartu ringkasan dan grafik |
| Dashboard | `dashboard-monthly.png` | Dialog laporan bulanan |
| Antrian Truk | `antrian-truk.png` | Tabel dengan beberapa status |
| Antrian Truk | `antrian-truk-detail.png` | Drawer detail dan timeline |
| Antrian Truk | `antrian-truk-tambah.png` | Modal tambah antrian |
| Antrian Truk | `antrian-truk-batal.png` | Modal pembatalan dengan alasan |
| Antrian Truk | `antrian-truk-mobile.png` | Tampilan kartu di ponsel |
| Display Antrian | `display-antrian.png` | Layar display penuh |
| Schedule | `schedule-list.png` | Daftar jadwal satu tanggal |
| Schedule | `schedule-import.png` | Dialog import dan hasil validasi |
| Picking Progress | `picking-list.png` | Tabel dengan progres |
| Picking Progress | `picking-picked-qty.png` | Dialog input picked qty |
| Transaksi | `transaksi-list.png` | Daftar transaksi |
| Transaksi | `transaksi-form.png` | Form transaksi |
| Daily Job Activity | `daily-job-detail.png` | Lembar harian lengkap |
| Report | `report-schedule.png` | Kedua tabel berdampingan |
| Master Data | `master-customer.png` | Daftar customer |
| Pengaturan | `pengaturan.png` | Lima pengaturan |
| Export | `export-dialog.png` | Dialog pilihan export |
| Export | `export-riwayat.png` | Riwayat export dengan status |

### IT

| Halaman | File | Isi |
|---|---|---|
| Instalasi | `it-terminal-install.png` | `npm install` selesai |
| Instalasi | `it-docker-ps.png` | Container `queue_system` berjalan |
| Instalasi | `it-prisma-studio.png` | Prisma Studio dengan tabel |
| Backup | `it-backup-output.png` | Keluaran skrip backup |
| Troubleshooting | `it-runtime-log.png` | Contoh error di log |

## Kalau tidak ingin mengambil screenshot

Hapus komponen `<ScreenshotSlot>` dari halaman. Teks di sekitarnya sudah cukup menjelaskan alur. Dokumentasi tanpa gambar lebih baik daripada dokumentasi dengan gambar yang menyesatkan.

## Placeholder yang sekarang dipakai

Halaman pengguna masih memakai `<ScreenshotSlot>` pada beberapa bagian. Setiap placeholder menyebut nama file yang diharapkan, sehingga penggantiannya tinggal mencari komponen itu.
