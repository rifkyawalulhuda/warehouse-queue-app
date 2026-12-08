# Job Terjadwal

Backend menjalankan empat tugas otomatis di dalam prosesnya sendiri. Tidak ada cron eksternal, tidak ada worker terpisah.

## Daftar job

| Job | Interval | Fungsi |
|---|---|---|
| Queue auto-complete | 1 jam | Menutup antrian berumur > 3 hari |
| Schedule no-show | 1 jam | Menandai slot jadwal yang truknya tidak datang |
| Export cleanup | 1 jam | Menghapus file export kedaluwarsa |
| Export worker | sesuai antrean | Membuat file Excel |

Semua dijalankan sekali saat startup, lalu masuk interval. Saat startup juga dijalankan `markStaleExportJobsFailed` untuk membereskan export yang tertinggal dalam status PROSES karena proses sebelumnya mati.

## Queue auto-complete

Logika:

```text
cutoff = sekarang − 3 hari
antrian dengan createdAt < cutoff dan status aktif → SELESAI
autoCompleted = true, autoCompletedAt = cutoff
```

Tiga hal yang perlu dipahami:

**Memakai `createdAt`, bukan `registerTime`.** Waktu registrasi boleh dimundurkan sampai 7 hari. Kalau job memakai `registerTime`, antrian yang baru dicatat untuk kedatangan minggu lalu akan langsung tertutup dengan waktu selesai palsu.

**Batas 3 hari adalah konstanta kode**, bukan pengaturan. Kalau perlu diubah, ubah `AUTO_COMPLETE_AFTER_DAYS` di `queue.service.js` dan deploy ulang.

**Antrian yang ditutup otomatis tidak dihitung on-time.** Report memeriksa `autoCompleted` dan mengeluarkannya dari penilaian.

Job ini tidak membebaskan slot jadwal; antrian berstatus SELESAI tetap menempati slotnya.

## Schedule no-show

Syarat sebuah baris jadwal ditandai NO_SHOW:

1. Status masih `PLANNED`.
2. `plannedFinish` tidak null dan lebih lama dari cutoff.
3. Tidak punya antrian non-BATAL.

Cutoff dihitung dari `plannedFinish + schedule.noShowGraceHours` (bawaan 24 jam).

```text
plannedFinish 2026-12-08 08:00
grace 24 jam
→ ditandai NO_SHOW setelah 2026-12-09 08:00
```

Job hanya menandai. Menutup menjadi `NO_SHOW_CLOSED` tetap keputusan ADMIN lewat endpoint `PATCH /schedules/items/:id/close-no-show`.

Baris tanpa `plannedFinish` tidak akan pernah ditandai. Karena itu, isi jam selesai rencana saat menyusun jadwal.

## Export cleanup

Menghapus file di `backend/exports/` yang `expiresAt`-nya sudah lewat (24 jam), lalu membersihkan referensinya.

File yang dihapus tidak bisa dipulihkan. Kalau pengguna membutuhkan arsip, ekspor ulang atau salin file sebelum kedaluwarsa.

## Export worker

Berbeda dari tiga job lain, worker ini tidak memakai interval. Ia dipicu:

- saat startup, untuk melanjutkan antrean;
- saat ada job export baru dibuat.

Worker mengambil satu job berstatus MENUNGGU, mengubahnya menjadi PROSES, membuat file, lalu menandainya SELESAI atau GAGAL. Satu job diproses pada satu waktu.

Detailnya ada di [Engine Export](/it/engine-export.html).

## Kalau job tidak berjalan

Gejala:

- antrian lama tetap MENUNGGU;
- jadwal lewat tidak menjadi NO_SHOW;
- file export menumpuk;
- export baru tetap MENUNGGU.

Penyebab paling umum: backend tidak hidup, atau hidup tetapi gagal saat startup.

Pemeriksaan:

1. Pastikan proses backend berjalan dan port 3000 terbuka.
2. Periksa `backend/runtime.log` untuk error.
3. Cek apakah `app.listen` tercapai; job dipasang di callback listen.
4. Restart backend dan lihat log startup untuk pesan job.

Job yang gagal tidak menghentikan proses. Errornya dicatat dan interval berikutnya mencoba lagi.

## Dampak saat restart

- Antrian auto-complete akan berjalan sekali saat startup. Antrian yang sudah lewat 3 hari langsung tertutup, tanpa menunggu interval.
- No-show juga berjalan sekali. Jadwal yang sudah melewati grace akan langsung ditandai.
- Export PROSES yang menggantung ditandai GAGAL dengan pesan agar pengguna mengulang.

Karena itu, restart di jam sibuk bisa memicu perubahan status massal. Lakukan restart di luar jam operasional bila memungkinkan.

## Menjalankan job manual

Tidak ada endpoint untuk memicu job. Kalau perlu menjalankan sekarang:

```bash
cd backend
node -e "require('./src/services/queue.service').autoCompleteExpiredQueueEntries().then(console.log)"
```

Untuk no-show, ganti dengan `require('./src/services/schedule.service').markNoShowScheduleItems()`.

Jalankan hanya saat backend tidak sedang memproses hal lain, dan catat alasannya.

## Mengubah interval

Interval ada di `server.js`:

```js
const AUTO_COMPLETE_INTERVAL_MS = 60 * 60 * 1000;
const SCHEDULE_NO_SHOW_INTERVAL_MS = 60 * 60 * 1000;
const EXPORT_CLEANUP_INTERVAL_MS = 60 * 60 * 1000;
```

Menurunkannya menambah beban database. Satu jam sudah memadai untuk operasi gudang.

## Yang tidak dilakukan job

- Tidak mengirim email atau notifikasi.
- Tidak menutup antrian yang masih dalam batas 3 hari.
- Tidak menghapus data transaksi.
- Tidak mengubah pengaturan.
- Tidak menandai no-show untuk baris yang sudah LINKED.
