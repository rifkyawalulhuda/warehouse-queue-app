# Pengaturan Sistem

Halaman ini hanya bisa dibuka ADMIN. Isinya lima angka yang memengaruhi perilaku sistem di seluruh modul.

## Lima pengaturan

| Kunci | Label | Bawaan | Rentang |
|---|---|---|---|
| `report.onTimeToleranceArrivalMinutes` | Toleransi on-time kedatangan (menit) | 15 | 0–1440 |
| `report.onTimeToleranceFinishMinutes` | Toleransi on-time selesai (menit) | 15 | 0–1440 |
| `schedule.backdateMaxDays` | Batas backdate waktu registrasi (hari) | 7 | 0–90 |
| `schedule.overdueWindowDays` | Jendela jadwal overdue di dropdown (hari) | 7 | 0–90 |
| `schedule.noShowGraceHours` | Grace no-show setelah estimasi selesai (jam) | 24 | 0–168 |

## Toleransi on-time

Menentukan seberapa telat masih dianggap tepat waktu.

Contoh dengan toleransi 15 menit:

| Rencana | Aktual | Selisih | Hasil |
|---|---|---|---|
| 08:00 | 08:15 | 15 menit | On-time |
| 08:00 | 08:16 | 16 menit | Terlambat |

Kedatangan dan selesai punya toleransi terpisah karena keduanya mengukur hal berbeda. Truk bisa datang tepat waktu tetapi selesai lambat karena antrean di gudang.

Menaikkan toleransi akan menaikkan on-time rate tanpa mengubah operasional. Lakukan hanya bila definisi internal memang berubah, dan catat alasannya.

## Batas backdate

Berapa hari ke belakang waktu registrasi boleh diisi mundur.

Nilai 7 berarti truk yang datang enam hari lalu masih bisa dicatat hari ini dengan waktu aslinya. Di luar batas itu, sistem menolak.

Backdate berguna saat pencatatan tertinggal. Backdate berlebihan membuat laporan historis berubah-ubah, jadi jangan dinaikkan tanpa alasan.

## Jendela jadwal overdue

Mengatur berapa hari ke belakang jadwal yang belum terpakai tetap muncul di dropdown saat membuat antrian.

Terlalu kecil: truk yang datang terlambat beberapa hari tidak bisa ditautkan ke jadwalnya.

Terlalu besar: dropdown penuh jadwal lama yang membingungkan.

Sebaiknya samakan dengan batas backdate.

## Grace no-show

Jeda setelah estimasi selesai sebelum jadwal ditandai NO_SHOW.

Dengan nilai 24 jam:

```text
plannedFinish 08:00 hari ini
→ baru ditandai NO_SHOW setelah 08:00 besok
```

Grace memberi kesempatan truk yang terlambat sehari untuk tetap dianggap datang, bukan no-show.

::: warning Jangan diset 0
Grace 0 membuat jadwal langsung ditandai no-show begitu jam rencananya lewat. Truk yang datang 10 menit terlambat akan tercatat sebagai tidak datang.
:::

## Cara mengubah

1. Buka **Pengaturan Sistem**.
2. Ubah nilai.
3. Simpan.

Perubahan berlaku langsung untuk perhitungan berikutnya. Laporan lama dihitung ulang memakai nilai baru, karena laporan tidak menyimpan hasil jadi.

Karena itu, mengubah toleransi akan mengubah on-time rate periode lalu. Kalau angka historis harus tetap, jangan ubah pengaturan; buat catatan terpisah.

## Siapa yang mengubah terakhir

Setiap baris pengaturan menyimpan siapa yang terakhir mengubah dan kapan. Gunakan informasi ini saat angka laporan terasa berbeda dari biasanya.

## Rekomendasi nilai

| Kondisi | Toleransi | Backdate | Grace |
|---|---|---|---|
| Operasional normal | 15 | 7 | 24 |
| Truk sering antre panjang | 30 | 7 | 24 |
| Pencatatan sering tertinggal | 15 | 14 | 24 |
| Uji coba sistem baru | 60 | 30 | 48 |

Nilai uji coba hanya untuk masa pengenalan. Setelah data stabil, kembalikan ke nilai operasional agar laporan tidak menipu.
