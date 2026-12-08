# Siklus Antrian Truk

Setiap antrian berada di salah satu dari lima status. Halaman ini menjelaskan arti tiap status, siapa yang memindahkannya, dan apa yang terjadi pada data waktu.

<DiagramFigure
  src="/diagrams/02-siklus-status-antrian.svg"
  drawio="/diagrams/02-siklus-status-antrian.drawio"
  alt="Diagram status antrian truk"
  caption="Gambar 2. Status, transisi maju, koreksi mundur, pembatalan, dan penutupan otomatis."
/>

## Lima status

| Status | Arti | Waktu yang tercatat |
|---|---|---|
| **MENUNGGU** | Truk sudah terdaftar, belum dipanggil ke gate | `registerTime` |
| **IN_WH** | Truk sudah masuk area gudang | `inWhTime` |
| **PROSES** | Pekerjaan bongkar/muat sedang berjalan | `startTime` |
| **SELESAI** | Pekerjaan selesai | `finishTime` |
| **BATAL** | Antrian dibatalkan sebelum pekerjaan selesai | `cancelReason` |

Status MENUNGGU, IN_WH, dan PROSES disebut status aktif. Ketiganya muncul di layar display dan dihitung sebagai antrian berjalan.

## Aturan perpindahan

### Maju satu langkah

Urutan majunya tetap:

```text
MENUNGGU → IN_WH → PROSES → SELESAI
```

Tidak ada lompatan. Truk tidak bisa langsung dari MENUNGGU ke PROSES, karena waktu masuk gudang dan waktu mulai kerja adalah dua kejadian berbeda yang keduanya dibutuhkan laporan.

### Mundur satu langkah

Koreksi salah klik dilakukan dengan mundur satu langkah:

```text
SELESAI → PROSES → IN_WH → MENUNGGU
```

Hanya satu langkah. Kalau petugas salah menekan dua kali, koreksinya juga dua kali.

Mundur tidak menghapus timestamp yang sudah tercatat dan tidak menghapus riwayat. Setiap perubahan tetap masuk ke log antrian sebagai perubahan status, lengkap dengan pelakunya.

### Pembatalan

Pembatalan hanya boleh dari **MENUNGGU** atau **IN_WH**, dan wajib mengisi alasan. Dari PROSES, antrian tidak bisa dibatalkan; selesaikan dulu, atau perbaiki datanya lewat koreksi.

Batal dari PROSES diblokir dengan sengaja. Pekerjaan yang sudah berjalan biasanya sudah melibatkan tenaga dan barang, jadi catatannya harus tetap ada.

### Status final

SELESAI dan BATAL bersifat final. Tidak ada role — termasuk ADMIN — yang bisa memindahkan antrian keluar dari dua status ini. Yang masih bisa diubah hanyalah catatan, dan itu pun dibatasi.

Kalau terjadi kekeliruan pada antrian final, jalannya adalah membuat antrian baru dengan data yang benar. Antrian lama tetap tersimpan sebagai jejak.

## Peran tiap role

| Aksi | ADMIN | CS | WAREHOUSE |
|---|---|---|---|
| Membuat antrian | ✓ | ✓ | ✓ |
| Mengubah data antrian | ✓ | ✓ | ✓ |
| Memindahkan status | ✓ | ✓ | ✓ |
| Mengisi catatan gudang | — | — | ✓ |
| Melihat dan mengekspor | ✓ | ✓ | ✓ |

Catatan gudang khusus diisi role WAREHOUSE. Tujuannya agar instruksi lapangan punya kolom sendiri dan tidak bercampur dengan catatan administrasi.

## Yang dicatat sistem pada setiap transisi

Setiap perubahan status menulis satu baris log berisi:

- status asal dan status tujuan;
- waktu perubahan;
- pengguna yang melakukan;
- alasan, bila pembatalan.

Log tidak pernah dihapus, termasuk saat status dikoreksi mundur. Ini yang membuat pertanyaan "siapa yang menutup antrian ini" selalu bisa dijawab.

## SLA antrian

Tiap antrian menyimpan dua angka SLA:

- **SLA menunggu** — batas waktu wajar sejak registrasi sampai masuk gudang.
- **SLA proses di gudang** — batas waktu wajar sejak masuk gudang sampai selesai.

Keduanya bisa disesuaikan per antrian. Dashboard memakai angka ini untuk menyorot antrian yang melewati batas.

## Penutupan otomatis

Job berkala berjalan tiap jam dan menutup antrian yang masih aktif padahal sudah lebih dari **3 hari** sejak dibuat. Antrian seperti itu diberi tanda `autoCompleted` beserta waktunya.

Dua konsekuensi penting:

- Antrian yang ditutup otomatis **tidak dihitung** dalam penilaian on-time, karena waktu selesainya bukan waktu kerja sebenarnya.
- Job memakai waktu pembuatan record (`createdAt`), bukan waktu registrasi. Alasannya, waktu registrasi boleh dimundurkan sampai 7 hari, sehingga antrian yang baru dicatat untuk kedatangan minggu lalu tidak akan langsung tertutup.

## Contoh kasus

**Truk datang, gate salah pilih.** Dari MENUNGGU, petugas memilih WH2 padahal seharusnya WH1. Selama belum IN_WH, gate masih bisa diubah lewat edit antrian; tidak perlu membatalkan.

**Truk sudah IN_WH, ternyata salah truk.** Batalkan dengan alasan, lalu buat antrian baru. Kalau antrian terhubung jadwal, slot jadwalnya otomatis bebas lagi.

**Petugas menekan Selesai terlalu cepat.** Mundurkan satu langkah ke PROSES, perbaiki data, lalu selesaikan lagi. Waktu selesai yang baru akan tercatat.

**Antrian dari minggu lalu masih MENUNGGU.** Kemungkinan truk memang tidak datang. Biarkan job menandai jadwalnya NO_SHOW, atau batalkan antriannya dengan alasan yang jelas.

Untuk melihat bagaimana status ini memengaruhi jadwal, lanjut ke [Integrasi Schedule ↔ Antrian](/alur/integrasi-schedule.html).
