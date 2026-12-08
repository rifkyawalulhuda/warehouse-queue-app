import { defineConfig } from 'vitepress'

/**
 * Base path.
 *
 * - Lokal (`npm run docs:dev` / `docs:preview`): `/`
 * - GitHub Pages project site: `/warehouse-queue-app/`
 *
 * Workflow GitHub Actions mengisi DOCS_BASE otomatis. Untuk build manual
 * yang akan di-host di sub-path, set env DOCS_BASE sebelum build.
 */
const base = process.env.DOCS_BASE || '/'
const repoUrl = 'https://github.com/rifkyawalulhuda/warehouse-queue-app'

export default defineConfig({
  lang: 'id-ID',
  title: 'Warehouse Queue App',
  titleTemplate: ':title · Dokumentasi Warehouse Queue',
  description:
    'Dokumentasi operasional dan teknis Warehouse Queue App: antrian truk, schedule pengiriman, picking progress, transaksi pekerjaan, dan laporan harian.',
  base,
  lastUpdated: true,
  srcExclude: ['**/README.md'],
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: `${base}logo.svg` }],
    ['meta', { name: 'theme-color', content: '#0f172a' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:title', content: 'Dokumentasi Warehouse Queue App' }],
    [
      'meta',
      {
        property: 'og:description',
        content:
          'Panduan pengguna dan tim IT untuk aplikasi antrian truk dan operasional warehouse Sankyu.',
      },
    ],
  ],
  markdown: {
    lineNumbers: true,
    theme: { light: 'github-light', dark: 'github-dark' },
    container: {
      tipLabel: 'Catatan',
      warningLabel: 'Peringatan',
      dangerLabel: 'Hati-hati',
      infoLabel: 'Info',
      detailsLabel: 'Detail',
    },
  },
  sitemap: {
    hostname: 'https://rifkyawalulhuda.github.io/warehouse-queue-app/',
  },
  themeConfig: {
    logo: '/logo.svg',
    siteTitle: 'Warehouse Queue',
    nav: [
      { text: 'Mulai', link: '/mulai/ringkasan.html' },
      { text: 'Panduan Pengguna', link: '/pengguna/' },
      { text: 'Panduan IT', link: '/it/' },
      { text: 'Alur & Diagram', link: '/alur/' },
      {
        text: 'Referensi',
        items: [
          { text: 'Glosarium', link: '/referensi/glosarium.html' },
          { text: 'Status & Enum', link: '/referensi/status-enum.html' },
          { text: 'Panduan Screenshot', link: '/referensi/panduan-screenshot.html' },
          { text: 'Kontribusi Dokumentasi', link: '/referensi/kontribusi-dokumentasi.html' },
        ],
      },
    ],
    sidebar: {
      '/mulai/': [
        {
          text: 'Mulai',
          items: [
            { text: 'Ringkasan Aplikasi', link: '/mulai/ringkasan.html' },
            { text: 'Arsitektur Ringkas', link: '/mulai/arsitektur-ringkas.html' },
            { text: 'Instalasi Development', link: '/mulai/instalasi-development.html' },
            { text: 'Menjalankan Produksi Lokal', link: '/mulai/produksi-lokal.html' },
            { text: 'Publikasi Dokumentasi', link: '/mulai/publikasi-dokumentasi.html' },
          ],
        },
      ],
      '/pengguna/': [
        {
          text: 'Panduan Pengguna',
          items: [
            { text: 'Peta Panduan', link: '/pengguna/' },
            { text: 'Login & Role', link: '/pengguna/login-dan-role.html' },
            { text: 'Dashboard', link: '/pengguna/dashboard.html' },
            { text: 'Antrian Truk', link: '/pengguna/antrian-truk.html' },
            { text: 'Display Antrian', link: '/pengguna/display-antrian.html' },
            { text: 'Schedule Pengiriman', link: '/pengguna/schedule-pengiriman.html' },
            { text: 'Picking Progress', link: '/pengguna/picking-progress.html' },
            { text: 'Transaksi Pekerjaan', link: '/pengguna/transaksi-pekerjaan.html' },
            { text: 'Daily Job Activity', link: '/pengguna/daily-job-activity.html' },
            { text: 'Report Schedule vs Aktual', link: '/pengguna/report-schedule-vs-aktual.html' },
            { text: 'Master Data', link: '/pengguna/master-data.html' },
            { text: 'Pengaturan Sistem', link: '/pengguna/pengaturan-sistem.html' },
            { text: 'Export Excel', link: '/pengguna/export-excel.html' },
          ],
        },
        {
          text: 'Kerja Sehari-hari',
          items: [
            { text: 'SOP Harian', link: '/pengguna/sop-harian.html' },
            { text: 'FAQ Pengguna', link: '/pengguna/faq.html' },
          ],
        },
      ],
      '/it/': [
        {
          text: 'Panduan IT',
          items: [
            { text: 'Peta Panduan IT', link: '/it/' },
            { text: 'Arsitektur Sistem', link: '/it/arsitektur-sistem.html' },
            { text: 'Struktur Kode', link: '/it/struktur-kode.html' },
            { text: 'Referensi API', link: '/it/backend-api.html' },
            { text: 'Database & Model', link: '/it/database.html' },
            { text: 'Autentikasi & Otorisasi', link: '/it/autentikasi-dan-role.html' },
            { text: 'Job Terjadwal', link: '/it/job-terjadwal.html' },
            { text: 'Engine Export', link: '/it/engine-export.html' },
            { text: 'Backup & Restore', link: '/it/backup-restore.html' },
            { text: 'Migrasi Server A → B', link: '/it/migrasi-server.html' },
            { text: 'Troubleshooting', link: '/it/troubleshooting.html' },
            { text: 'Keamanan & Operasional', link: '/it/keamanan.html' },
          ],
        },
      ],
      '/alur/': [
        {
          text: 'Alur & Diagram',
          items: [
            { text: 'Galeri Diagram', link: '/alur/' },
            { text: 'Alur Bisnis End-to-End', link: '/alur/bisnis-end-to-end.html' },
            { text: 'Siklus Antrian Truk', link: '/alur/siklus-antrian.html' },
            { text: 'Integrasi Schedule ↔ Antrian', link: '/alur/integrasi-schedule.html' },
            { text: 'Transaksi ke Laporan Harian', link: '/alur/transaksi-ke-laporan.html' },
            { text: 'Arsitektur Sistem', link: '/alur/arsitektur-sistem.html' },
          ],
        },
      ],
      '/referensi/': [
        {
          text: 'Referensi',
          items: [
            { text: 'Glosarium', link: '/referensi/glosarium.html' },
            { text: 'Status & Enum', link: '/referensi/status-enum.html' },
            { text: 'Panduan Screenshot', link: '/referensi/panduan-screenshot.html' },
            { text: 'Kontribusi Dokumentasi', link: '/referensi/kontribusi-dokumentasi.html' },
          ],
        },
      ],
    },
    socialLinks: [{ icon: 'github', link: repoUrl }],
    editLink: {
      pattern: `${repoUrl}/edit/main/docs-site/:path`,
      text: 'Perbaiki halaman ini di GitHub',
    },
    lastUpdated: {
      text: 'Terakhir diperbarui',
      formatOptions: { dateStyle: 'long', timeStyle: 'short' },
    },
    docFooter: {
      prev: 'Sebelumnya',
      next: 'Berikutnya',
    },
    outline: {
      label: 'Di halaman ini',
      level: [2, 3],
    },
    returnToTopLabel: 'Kembali ke atas',
    sidebarMenuLabel: 'Menu',
    darkModeSwitchLabel: 'Tema',
    lightModeSwitchTitle: 'Ganti ke mode terang',
    darkModeSwitchTitle: 'Ganti ke mode gelap',
    langMenuLabel: 'Bahasa',
    externalLinkIcon: true,
    footer: {
      message:
        'Dokumentasi internal Warehouse Queue App. Disusun dari kode sumber dan dokumen proyek.',
      copyright: 'Sankyu · Warehouse Queue App',
    },
    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: 'Cari dokumentasi',
            buttonAriaLabel: 'Cari dokumentasi',
          },
          modal: {
            noResultsText: 'Tidak ada hasil untuk',
            resetButtonTitle: 'Reset pencarian',
            footer: {
              selectText: 'untuk memilih',
              navigateText: 'untuk berpindah',
              closeText: 'untuk menutup',
            },
          },
        },
      },
    },
  },
})
