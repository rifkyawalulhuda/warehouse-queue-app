# Engine Export

Export Excel ditangani satu service yang menyimpan daftar jenis export, menghitung baris, membuat workbook, dan mengelola file.

## Empat jenis export

| Kunci | Label | Sumber data |
|---|---|---|
| `QUEUE` | Antrian Truk | `QueueEntry` menurut `registerTime` |
| `PICKING_PROGRESS` | Picking Progress | `PickingProgress` menurut `date` |
| `SCHEDULE` | Schedule Pengiriman | Baris jadwal |
| `REPORT_SCHEDULE_VS_ACTUAL` | Report Schedule vs Aktual | Perhitungan report |

Setiap jenis mendefinisikan:

```js
{
  key, label, fileNamePrefix,
  count(scope),      // perkiraan jumlah baris
  load(scope),       // ambil data
  build(data),       // susun workbook
  countRows(data),
  syncRowLimit?      // opsional
}
```

Menambah jenis export berarti menambah satu entri di registry, bukan membuat endpoint baru.

## Ambang sinkron

```text
≤ 5.000 baris → dibuat langsung (sync)
> 5.000 baris → masuk antrean (async)
```

Ambangnya `SYNC_ROW_LIMIT = 5000`, bisa ditimpa per jenis lewat `syncRowLimit`.

Alasannya UX: membuat 100.000 baris bisa memakan puluhan detik dan membuat request timeout. Dengan antrean, pengguna mendapat respons cepat dan file diunduh belakangan.

## Siklus hidup job

```text
POST /exports/jobs
   → hitung baris
   → jika kecil: buat langsung, status SELESAI
   → jika besar: status MENUNGGU, worker mengambil

worker:
   MENUNGGU → PROSES → SELESAI (file ada)
                     ↘ GAGAL (error disimpan)
```

Job menyimpan:

| Field | Isi |
|---|---|
| `type` | Jenis export |
| `status` | MENUNGGU, PROSES, SELESAI, GAGAL |
| `scopeLabel` | Deskripsi filter untuk ditampilkan |
| `params` | Filter dalam JSON |
| `rowCount` | Jumlah baris |
| `fileName`, `filePath`, `fileSize` | Lokasi file |
| `expiresAt` | 24 jam setelah dibuat |

## Penyimpanan file

Folder: `backend/exports/`.

Tidak ada object storage. File hidup di disk lokal dan dihapus job cleanup setelah 24 jam.

Konsekuensi:

- file hilang bila folder dihapus manual;
- multi-server tidak akan menemukan file;
- backup database tidak menyertakan file ini (dan memang tidak perlu).

## Format workbook

Semua jenis memakai gaya yang sama:

- baris judul dengan nama laporan dan periode;
- header berwarna dengan teks tebal;
- lebar kolom disesuaikan;
- angka disimpan sebagai angka;
- tanggal memakai format lokal;
- freeze pane pada header.

Konsistensi ini membuat file bisa langsung dipakai tanpa dirapikan.

## Kegagalan yang mungkin

| Penyebab | Gejala | Penanganan |
|---|---|---|
| Disk penuh | GAGAL saat menulis | Bersihkan `exports/` atau tambah ruang |
| Data berubah saat proses | Jumlah baris beda dari perkiraan | Normal; file memakai data saat dibaca |
| Proses mati saat export | Status PROSES menggantung | Startup menandainya GAGAL |
| Filter tidak sah | GAGAL atau 400 | Periksa parameter |

## Membersihkan manual

Kalau perlu mengosongkan folder:

```bash
rm backend/exports/*
```

Job cleanup akan menandai referensi file yang hilang pada siklus berikutnya. Jangan menghapus sambil ada export berjalan.

## Batasan yang disengaja

- Satu export diproses pada satu waktu.
- Tidak ada penjadwalan export.
- Tidak ada pengiriman email.
- Tidak ada kompresi.
- Tidak ada pemisahan sheet otomatis untuk data besar.

Untuk kebutuhan di luar ini, pertimbangkan menambah jenis export baru terlebih dahulu sebelum menambah infrastruktur.

## Keamanan

Endpoint export memerlukan login dan role yang sah. File diunduh lewat `GET /exports/jobs/:id/file`, yang memeriksa kepemilikan akses berdasarkan role, bukan berdasarkan tebakan nama file.

Jangan membuka folder `exports/` langsung dari Nginx. Kalau perlu, tambahkan aturan `deny` untuk path tersebut.
