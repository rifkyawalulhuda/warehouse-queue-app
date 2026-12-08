# Glosarium

Istilah yang dipakai di aplikasi, dokumentasi, dan percakapan sehari-hari.

## Operasional

**Antrian** — Catatan satu truk yang datang, dari registrasi sampai selesai atau batal.

**Backdate** — Mengisi waktu registrasi lebih awal dari waktu pencatatan, untuk truk yang datang beberapa hari lalu.

**Container** — Peti kemas. Truk container bisa membawa lebih dari satu nomor container.

**Delivery (DELIVERY)** — Barang keluar dari gudang.

**Display** — Layar TV di area tunggu yang menampilkan antrian dan panggilan gate.

**DO (Delivery Order)** — Surat perintah pengiriman; dasar pekerjaan picking.

**Gate** — Pos masuk/keluar tempat truk dipanggil. Nilai: WH1, WH2, DG.

**Grace period** — Jeda tambahan setelah jam rencana sebelum jadwal dianggap no-show.

**Jadwal (Schedule)** — Rencana truk per tanggal, customer, dan tipe toko.

**Loading type** — Jenis pekerjaan bongkar/muat yang wajib dipilih saat menutup antrian.

**No-show** — Truk yang dijadwalkan tetapi tidak datang.

**Picker** — Karyawan yang mengambil barang untuk sebuah DO.

**Picking** — Mengambil barang dari rak sesuai DO.

**Receiving (RECEIVING)** — Barang masuk ke gudang.

**Registrasi** — Pencatatan awal truk saat tiba.

**Snapshot** — Salinan nilai rencana yang dibekukan pada antrian saat dibuat.

**SLA** — Batas waktu wajar untuk satu tahap; bisa disesuaikan per antrian.

**Slot** — Satu baris truk dalam jadwal yang bisa dipakai satu antrian.

**Stuffing** — Memasukkan barang ke dalam container.

**Tallyman** — Petugas yang menghitung dan mencatat barang.

**Transporter** — Perusahaan jasa angkut yang membawa truk.

**Truk CDD/CDE** — Truk ringan/sedang untuk pengiriman dalam kota.

**Truk FUSO** — Truk sedang dengan bak atau wingbox.

**Wingbox (WB)** — Truk dengan bak samping yang bisa dibuka.

**Walk-in** — Antrian yang datang tanpa jadwal.

## Status

**MENUNGGU** — Truk terdaftar, belum masuk gudang.

**IN_WH** — Truk sudah masuk area gudang.

**PROSES** — Pekerjaan bongkar/muat berjalan.

**SELESAI** — Pekerjaan selesai; final.

**BATAL** — Antrian dibatalkan sebelum selesai; final.

**PLANNED** — Slot jadwal belum dipakai.

**LINKED** — Slot jadwal sudah dipakai antrian.

**NO_SHOW** — Slot jadwal ditandai truk tidak datang.

**NO_SHOW_CLOSED** — Slot no-show sudah ditutup admin.

**DRAFT** — Transaksi pekerjaan disiapkan, belum berjalan.

**ON_PROCESS** — Picking sedang berjalan.

## Teknis

**API** — Kumpulan endpoint yang dipanggil frontend.

**Auto-complete** — Penutupan antrian oleh job otomatis, bukan oleh pengguna.

**bcrypt** — Algoritma hash password.

**JWT** — Token akses berisi identitas dan role, berlaku 12 jam.

**Migrasi** — Perubahan struktur database yang tercatat dan bisa diulang.

**Partial unique index** — Index unik yang hanya berlaku untuk baris dengan kondisi tertentu (di sini: antrian non-BATAL).

**Prisma** — ORM yang menjadi satu-satunya jalur akses database.

**Seed** — Pengisian data awal (admin dan pengaturan bawaan).

**Worker** — Proses yang mengambil job export dari antrean dan membuat file.

## Singkatan

| Singkatan | Kepanjangan |
|---|---|
| CS | Customer Service |
| WH | Warehouse (gudang) |
| DG | Dangerous Goods (gudang khusus) |
| DO | Delivery Order |
| SLA | Service Level Agreement |
| PL | Planning |
| CBM | Cubic Meter |
| FT20 / FT40 | Feet 20 / Feet 40 (ukuran container) |
| SOP | Standard Operating Procedure |
| ERD | Entity Relationship Diagram |
