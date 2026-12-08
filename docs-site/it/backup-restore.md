# Backup & Restore

Database adalah satu-satunya tempat data operasional hidup. Kalau database hilang, semua antrian, jadwal, dan laporan hilang. Tidak ada salinan lain.

## Yang dibackup

| Item | Perlu? | Alasan |
|---|---|---|
| Database PostgreSQL | Ya, wajib | Semua data |
| `backend/.env` | Ya | Isi kredensial dan `JWT_SECRET` |
| `dist/` frontend | Tidak | Bisa di-build ulang dari kode |
| `backend/exports/` | Tidak | File sementara, kedaluwarsa 24 jam |
| `docs-site/` | Tidak | Ada di repositori |

Backup tanpa `.env` akan memulihkan data tetapi tidak kredensialnya. Simpan `.env` di tempat terpisah yang aman.

## Skrip yang tersedia

Di `deploy/windows/`:

```text
backup-db.bat / backup-db.ps1
restore-db.bat / restore-db.ps1
```

Skrip membaca `DATABASE_URL` dari `backend/.env`, lalu memilih mode:

- **host** — memakai `pg_dump` yang terpasang di komputer;
- **docker** — memakai `pg_dump` di dalam container `queue_system`;
- **auto** — mencoba host, lalu docker.

## Membuat backup

```bat
cd deploy\windows
backup-db.bat
```

Hasilnya di `deploy/windows/backups/queue_db_YYYYMMDD_HHmmss.backup`.

Mode tertentu:

```bat
backup-db.bat -Mode docker
backup-db.bat D:\backup\queue_db_manual.backup
```

Format file adalah custom dump (`-Fc`), bukan SQL teks. Ukurannya lebih kecil dan bisa dipulihkan selektif.

## Memulihkan

**Peringatan:** restore menimpa database yang sedang dipakai.

```bat
cd deploy\windows
restore-db.bat
```

Tanpa argumen, skrip mengambil file `*.backup` terbaru di folder `backups`. Untuk file tertentu:

```bat
restore-db.bat D:\backup\queue_db_20261208_080000.backup
```

Prosedur aman:

1. Hentikan backend.
2. Backup dulu database yang sekarang, walaupun akan ditimpa.
3. Jalankan restore.
4. Jalankan `npm run migrate:deploy` bila versi schema berbeda.
5. Nyalakan backend, periksa dashboard.

## Irama backup yang disarankan

| Frekuensi | Jenis | Disimpan di |
|---|---|---|
| Harian | Otomatis setelah tutup | Disk lokal + folder jaringan |
| Mingguan | Manual | Drive eksternal |
| Bulanan | Manual, sebelum perubahan besar | Off-site |

Backup yang hanya ada di komputer yang sama dengan database bukan backup. Kalau disk mati, keduanya hilang.

## Menjadwalkan backup harian

Windows Task Scheduler:

```text
Program : C:\Windows\System32\cmd.exe
Argument: /c "cd /d D:\Github\warehouse-queue-app\deploy\windows && backup-db.bat"
Trigger : setiap hari, 22:00
```

Pastikan akun yang menjalankan task punya akses ke Docker (bila mode docker) dan ke folder backup.

## Verifikasi backup

Backup yang belum pernah diuji adalah asumsi, bukan jaminan.

Sebulan sekali:

1. Buat database uji kosong.
2. Restore file backup terbaru ke database uji.
3. Jalankan aplikasi dengan `DATABASE_URL` ke database uji.
4. Periksa beberapa antrian dan satu laporan.

Kalau langkah ini gagal, backup-nya tidak berguna dan itu lebih baik diketahui sekarang.

## Restore selektif

Karena memakai format custom, satu tabel bisa dipulihkan tanpa menimpa semuanya:

```bash
pg_restore -d queue_db -t "Customer" --data-only backup.backup
```

Gunakan dengan hati-hati: memulihkan tabel yang punya foreign key bisa gagal atau membuat data tidak konsisten. Untuk pemulihan sehari-hari, restore penuh lebih aman.

## Kalau backup gagal

| Pesan | Arti |
|---|---|
| `pg_dump tidak ditemukan` | PostgreSQL client tidak terpasang dan container tidak aktif |
| `container tidak aktif` | Docker Desktop belum jalan |
| `exit code 1` | Kredensial salah atau database tidak ada |
| File 0 byte | Proses terputus; hapus file, ulangi |

Simpan log keluaran skrip. Tanpa log, penyebabnya hanya bisa ditebak.

## Retensi

Folder `backups/` tidak dibersihkan otomatis. Bersihkan manual secara berkala, atau tambahkan skrip retensi yang menyisakan 30 file terakhir.

Jangan menyimpan backup selamanya di disk yang sama tanpa pemeriksaan ruang. Disk penuh akan menghentikan PostgreSQL, dan itu insiden yang jauh lebih mahal daripada membersihkan file lama.
