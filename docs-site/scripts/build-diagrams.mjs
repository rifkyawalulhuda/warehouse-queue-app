/**
 * Membangun sumber diagram draw.io untuk dokumentasi.
 *
 * Jalankan: node scripts/build-diagrams.mjs
 * Output : diagrams/*.drawio
 *
 * File .drawio tetap bisa diedit manual di app.diagrams.net. Script ini hanya
 * alat bantu supaya gaya, palet, dan penamaan file konsisten.
 */
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const OUT_DIR = resolve(here, '..', 'diagrams')
mkdirSync(OUT_DIR, { recursive: true })

const C = {
  ink: '#0f172a',
  slate: '#64748b',
  line: '#94a3b8',
  border: '#cbd5e1',
  paper: '#f8fafc',
  blue: { fill: '#dbeafe', stroke: '#3b82f6', dark: '#1d4ed8' },
  amber: { fill: '#fef3c7', stroke: '#d97706', dark: '#b45309' },
  green: { fill: '#dcfce7', stroke: '#16a34a', dark: '#15803d' },
  purple: { fill: '#ede9fe', stroke: '#7c3aed', dark: '#6d28d9' },
  red: { fill: '#fee2e2', stroke: '#dc2626', dark: '#b91c1c' },
  cyan: { fill: '#cffafe', stroke: '#0891b2', dark: '#0e7490' },
  gray: { fill: '#f1f5f9', stroke: '#94a3b8', dark: '#475569' },
}

const S = {
  start:
    'rounded=1;arcSize=50;whiteSpace=wrap;html=1;fillColor=#dcfce7;strokeColor=#16a34a;fontSize=13;fontColor=#14532d;',
  process:
    'rounded=1;whiteSpace=wrap;html=1;fillColor=#dbeafe;strokeColor=#3b82f6;fontSize=13;fontColor=#0f172a;',
  decision:
    'rhombus;whiteSpace=wrap;html=1;fillColor=#fef3c7;strokeColor=#d97706;fontSize=12;fontColor=#0f172a;',
  system:
    'rounded=1;whiteSpace=wrap;html=1;fillColor=#ede9fe;strokeColor=#7c3aed;fontSize=13;fontColor=#0f172a;',
  danger:
    'rounded=1;whiteSpace=wrap;html=1;fillColor=#fee2e2;strokeColor=#dc2626;fontSize=13;fontColor=#7f1d1d;',
  success:
    'rounded=1;whiteSpace=wrap;html=1;fillColor=#dcfce7;strokeColor=#16a34a;fontSize=13;fontColor=#14532d;fontStyle=1;',
  state:
    'rounded=1;arcSize=28;whiteSpace=wrap;html=1;fillColor=#dbeafe;strokeColor=#3b82f6;fontSize=15;fontStyle=1;fontColor=#0f172a;',
  note:
    'rounded=0;whiteSpace=wrap;html=1;fillColor=#f8fafc;strokeColor=#cbd5e1;align=left;verticalAlign=top;spacingLeft=12;spacingTop=10;fontSize=12;fontColor=#334155;',
  title:
    'text;html=1;align=left;verticalAlign=middle;fontSize=22;fontStyle=1;fontColor=#0f172a;',
  subtitle:
    'text;html=1;align=left;verticalAlign=middle;fontSize=13;fontColor=#64748b;',
  phase: 'rounded=0;whiteSpace=wrap;html=1;fontSize=12;fontStyle=1;fontColor=#ffffff;align=center;',
  lane: 'rounded=1;arcSize=8;whiteSpace=wrap;html=1;fillColor=#f8fafc;strokeColor=#e2e8f0;dashed=1;',
  chip: 'rounded=1;arcSize=50;whiteSpace=wrap;html=1;fontSize=11;fontColor=#334155;fillColor=#ffffff;strokeColor=#cbd5e1;',
}

const xmlEsc = (value) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

class Diagram {
  constructor(name, width = 1600, height = 1000) {
    this.name = name
    this.width = width
    this.height = height
    this.id = 1
    this.cells = []
  }

  nextId(prefix = 'n') {
    return `${prefix}${this.id++}`
  }

  node(value, x, y, w, h, style = S.process, extraStyle = '') {
    const id = this.nextId()
    this.cells.push(
      `        <mxCell id="${id}" value="${xmlEsc(value)}" style="${style}${extraStyle}" vertex="1" parent="1">\n` +
        `          <mxGeometry x="${x}" y="${y}" width="${w}" height="${h}" as="geometry" />\n` +
        `        </mxCell>`
    )
    return id
  }

  text(value, x, y, w, h, style = S.subtitle) {
    return this.node(value, x, y, w, h, style)
  }

  edge(source, target, opts = {}) {
    const {
      id = this.nextId('e'),
      value = '',
      dashed = false,
      color = '#64748b',
      width = 1.6,
      exitX,
      exitY,
      entryX,
      entryY,
      points = [],
      label,
      endArrow = 'block',
      startArrow = 'none',
      fontSize = 11,
      labelBg = '#ffffff',
    } = opts

    const style = [
      'edgeStyle=orthogonalEdgeStyle',
      'rounded=1',
      'orthogonalLoop=1',
      'jettySize=auto',
      'html=1',
      `strokeColor=${color}`,
      `strokeWidth=${width}`,
      `endArrow=${endArrow}`,
      `endFill=${endArrow === 'block' ? 1 : 0}`,
      `startArrow=${startArrow}`,
      `startFill=${startArrow === 'block' ? 1 : 0}`,
      dashed ? 'dashed=1;dashPattern=6 4' : '',
      exitX !== undefined ? `exitX=${exitX};exitY=${exitY};exitDx=0;exitDy=0` : '',
      entryX !== undefined ? `entryX=${entryX};entryY=${entryY};entryDx=0;entryDy=0` : '',
      `fontSize=${fontSize}`,
      `fontColor=#475569`,
      `labelBackgroundColor=${labelBg}`,
    ]
      .filter(Boolean)
      .join(';')

    const pointXml = points.length
      ? `\n            <Array as="points">\n${points
          .map((p) => `              <mxPoint x="${p.x}" y="${p.y}" />`)
          .join('\n')}\n            </Array>`
      : ''

    this.cells.push(
      `        <mxCell id="${id}" value="${xmlEsc(value ?? label ?? '')}" style="${style}" edge="1" parent="1" source="${source}" target="${target}">\n` +
        `          <mxGeometry relative="1" as="geometry">${pointXml}\n          </mxGeometry>\n` +
        `        </mxCell>`
    )
    return id
  }

  container(value, x, y, w, h, style, extra = '') {
    return this.node(value, x, y, w, h, style, extra)
  }

  render() {
    return `<mxfile host="app.diagrams.net" agent="warehouse-queue-docs" version="24.7.17" type="device">
  <diagram id="${this.name}" name="${this.name}">
    <mxGraphModel dx="${this.width}" dy="${this.height}" grid="1" gridSize="10" guides="1" tooltips="1" connect="1" arrows="1" fold="1" page="1" pageScale="1" pageWidth="${this.width}" pageHeight="${this.height}" math="0" shadow="0">
      <root>
        <mxCell id="0" />
        <mxCell id="1" parent="0" />
${this.cells.join('\n')}
      </root>
    </mxGraphModel>
  </diagram>
</mxfile>
`
  }

  save() {
    const file = resolve(OUT_DIR, `${this.name}.drawio`)
    writeFileSync(file, this.render(), 'utf8')
    console.log(`wrote ${file}`)
  }
}

/* ===================================================================== */
/* 1. Alur bisnis end-to-end                                              */
/* ===================================================================== */
function diagramBisnis() {
  const d = new Diagram('01-alur-bisnis-end-to-end', 1600, 900)
  d.text('Alur bisnis end-to-end', 60, 22, 900, 34, S.title)
  d.text(
    'Dari rencana pengiriman sampai laporan harian. Satu truk melewati empat fase; cabang batal dan penutupan otomatis tetap terlihat.',
    60,
    56,
    1300,
    24
  )

  const lanes = [
    { x: 60, w: 330, color: C.blue.dark, label: '1 · PERENCANAAN (CS/ADMIN)' },
    { x: 430, w: 330, color: C.amber.dark, label: '2 · KEDATANGAN & ANTRIAN' },
    { x: 800, w: 330, color: C.green.dark, label: '3 · EKSEKUSI WAREHOUSE' },
    { x: 1170, w: 370, color: C.purple.dark, label: '4 · PEKERJAAN & LAPORAN' },
  ]
  for (const lane of lanes) {
    d.container('', lane.x, 90, lane.w, 42, S.phase, `fillColor=${lane.color};strokeColor=${lane.color};`)
    d.text(lane.label, lane.x + 12, 96, lane.w - 24, 30, 'text;html=1;align=left;verticalAlign=middle;fontSize=12;fontStyle=1;fontColor=#ffffff;')
    d.container('', lane.x, 132, lane.w, 670, S.lane)
  }

  const a1 = d.node('Rencana pengiriman<br>atau receiving', 100, 170, 250, 58, S.start)
  const a2 = d.node('Buat Schedule Pengiriman<br>1 baris = 1 truk (PLANNED)', 100, 266, 250, 70, S.process)
  const a3 = d.node('Import Excel schedule<br>(opsional, banyak baris)', 100, 376, 250, 70, S.process)
  const a4 = d.node('Truk datang sesuai<br>jadwal?', 125, 500, 200, 96, S.decision)
  const a5 = d.node('Tandai NO_SHOW<br>(grace 24 jam) → ADMIN menutup', 100, 632, 250, 66, S.danger)
  const a6 = d.node('Slot tetap muncul di<br>Report Schedule vs Aktual', 100, 730, 250, 56, S.note)

  d.edge(a1, a2, { value: 'siapkan rencana' })
  d.edge(a2, a3, { value: 'opsional', dashed: true })
  d.edge(a3, a4, { value: 'lanjut' })
  d.edge(a2, a4, {
    dashed: true,
    color: '#94a3b8',
    exitX: 0,
    exitY: 0.5,
    entryX: 0,
    entryY: 0.5,
    points: [{ x: 82, y: 301 }, { x: 82, y: 548 }],
  })
  d.edge(a4, a5, { value: 'Tidak', exitX: 0.5, exitY: 1, entryX: 0.5, entryY: 0 })
  d.edge(a5, a6, { dashed: true, color: '#94a3b8' })

  const b1 = d.node('Buat Antrian Truk<br>link jadwal atau walk-in', 470, 170, 250, 70, S.process)
  const b2 = d.node('MENUNGGU<br>SLA tunggu berjalan', 470, 276, 250, 56, S.state)
  const b3 = d.node('Panggil truk → IN_WH<br>pilih gate WH1 / WH2 / DG', 470, 368, 250, 64, S.process)
  const b4 = d.node('Mulai kerja → PROSES<br>tallyman opsional', 470, 468, 250, 64, S.process)
  const b5 = d.node('Truk batal?', 495, 574, 200, 88, S.decision)
  const b6 = d.node('BATAL + alasan wajib', 470, 704, 250, 56, S.danger)

  d.edge(a4, b1, {
    value: 'Ya',
    exitX: 1,
    exitY: 0.5,
    entryX: 0,
    entryY: 0.5,
    points: [{ x: 390, y: 522 }, { x: 390, y: 205 }],
  })
  d.edge(b1, b2, { value: 'registrasi' })
  d.edge(b2, b3, { value: 'panggil' })
  d.edge(b3, b4, { value: 'mulai' })
  d.edge(b4, b5)
  d.edge(b5, b6, { value: 'Ya', exitX: 0.5, exitY: 1, entryX: 0.5, entryY: 0 })

  const c1 = d.node('Bongkar / muat di gate', 840, 170, 250, 64, S.process)
  const c2 = d.node('Catatan WH (opsional)', 840, 270, 250, 54, S.process)
  const c3 = d.node('Selesai → SELESAI<br>Loading Type wajib', 840, 360, 250, 70, S.success)
  const c4 = d.node('Auto-complete sistem<br>createdAt &gt; 3 hari', 840, 486, 250, 70, S.system)
  const c5 = d.node('autoCompleted = true<br>loadingType = SYSTEM', 840, 596, 250, 56, S.note)

  d.edge(b5, c1, {
    value: 'Tidak',
    exitX: 1,
    exitY: 0.5,
    entryX: 0,
    entryY: 0.5,
    points: [{ x: 770, y: 618 }, { x: 770, y: 202 }],
  })
  d.edge(c1, c2, { value: 'catatan' })
  d.edge(c2, c3, { value: 'selesai' })
  d.edge(c4, c3, { value: 'tutup paksa', dashed: true, exitX: 0.5, exitY: 0, entryX: 0.5, entryY: 1 })
  d.edge(c4, c5, { dashed: true, color: '#94a3b8', exitX: 0.5, exitY: 1, entryX: 0.5, entryY: 0, value: 'hasil' })

  const d1 = d.node('Input Transaksi Pekerjaan<br>manpower / picking / stuffing', 1210, 170, 290, 70, S.process)
  const d2 = d.node('Confirm → PROSES<br>Finish → SELESAI', 1210, 276, 290, 60, S.process)
  const d3 = d.node('Daily Job Activity<br>terbentuk otomatis', 1210, 372, 290, 64, S.system)
  const d5 = d.node('Export Excel / Print', 1210, 472, 290, 54, S.process)
  const d4 = d.node('Report Schedule vs Aktual<br>on-time, variance, no-show', 1210, 562, 290, 70, S.process)
  const d6 = d.node('Arsip operasional', 1210, 682, 290, 56, S.start)

  d.edge(c3, d1, {
    value: 'data antrian',
    exitX: 1,
    exitY: 0.5,
    entryX: 0,
    entryY: 0.5,
    points: [{ x: 1145, y: 395 }, { x: 1145, y: 205 }],
  })
  d.edge(c3, d4, {
    value: 'plan vs aktual',
    dashed: true,
    color: '#7c3aed',
    exitX: 1,
    exitY: 1,
    entryX: 0,
    entryY: 0.5,
    points: [{ x: 1140, y: 430 }, { x: 1140, y: 597 }],
    fontSize: 10,
  })
  d.edge(d1, d2, { value: 'catat pekerjaan' })
  d.edge(d2, d3, { value: 'transaksi selesai' })
  d.edge(d3, d5, { value: 'siap dicetak' })
  d.edge(d4, d5, { value: '' })
  d.edge(d5, d6)

  d.container('', 60, 812, 1480, 0.5, 'line;strokeColor=#e2e8f0;')
  d.text('Keterangan', 60, 822, 90, 24, 'text;html=1;align=left;fontSize=11;fontStyle=1;fontColor=#64748b;')
  d.node('Proses', 150, 822, 90, 26, S.chip, 'fillColor=#dbeafe;strokeColor=#3b82f6;')
  d.node('Keputusan', 250, 822, 100, 26, S.chip, 'fillColor=#fef3c7;strokeColor=#d97706;')
  d.node('Sistem / job', 360, 822, 110, 26, S.chip, 'fillColor=#ede9fe;strokeColor=#7c3aed;')
  d.node('Batal / gagal', 480, 822, 110, 26, S.chip, 'fillColor=#fee2e2;strokeColor=#dc2626;')
  d.node('Selesai', 600, 822, 90, 26, S.chip, 'fillColor=#dcfce7;strokeColor=#16a34a;')

  d.save()
}

/* ===================================================================== */
/* 2. Siklus status antrian                                               */
/* ===================================================================== */
function diagramAntrian() {
  const d = new Diagram('02-siklus-status-antrian', 1500, 920)
  d.text('Siklus status antrian truk', 60, 22, 900, 34, S.title)
  d.text(
    'Status bergerak maju satu langkah, bisa dikoreksi mundur satu langkah, dan berhenti di SELESAI atau BATAL.',
    60,
    56,
    1200,
    24
  )

  const s1 = d.node('MENUNGGU', 100, 260, 210, 90, S.state)
  const s2 = d.node('IN_WH', 440, 260, 210, 90, S.state)
  const s3 = d.node('PROSES', 780, 260, 210, 90, S.state)
  const s4 = d.node('SELESAI<br>loadingType wajib', 1120, 260, 220, 90, S.state, 'fillColor=#dcfce7;strokeColor=#16a34a;fontColor=#14532d;')
  const s5 = d.node('BATAL', 440, 520, 210, 90, S.state, 'fillColor=#fee2e2;strokeColor=#dc2626;fontColor=#7f1d1d;')
  const job = d.node('Job auto-complete<br>dijalankan tiap 1 jam', 1080, 90, 300, 76, S.system)
  const awal = d.node('Awal antrian', 150, 175, 140, 40, S.chip)
  d.edge(awal, s1, { exitX: 0.5, exitY: 1, entryX: 0.5, entryY: 0 })

  d.edge(s1, s2, {
    value: 'Panggil + gate<br>inWhTime',
    exitX: 1,
    exitY: 0.5,
    entryX: 0,
    entryY: 0.5,
    fontSize: 10,
  })
  d.edge(s2, s3, {
    value: 'Mulai kerja<br>startTime',
    exitX: 1,
    exitY: 0.5,
    entryX: 0,
    entryY: 0.5,
    fontSize: 10,
  })
  d.edge(s3, s4, {
    value: '',
    exitX: 1,
    exitY: 0.5,
    entryX: 0,
    entryY: 0.5,
    fontSize: 10,
  })

  d.edge(s3, s2, {
    value: 'Koreksi mundur',
    dashed: true,
    exitX: 0.5,
    exitY: 1,
    entryX: 0.5,
    entryY: 1,
    points: [{ x: 885, y: 440 }, { x: 545, y: 440 }],
  })
  d.edge(s2, s1, {
    value: 'Koreksi mundur',
    dashed: true,
    exitX: 0.5,
    exitY: 1,
    entryX: 0.5,
    entryY: 1,
    points: [{ x: 545, y: 500 }, { x: 205, y: 500 }],
  })

  d.edge(s1, s5, {
    value: 'Batal + alasan',
    color: '#dc2626',
    exitX: 0.5,
    exitY: 1,
    entryX: 0,
    entryY: 0.5,
    points: [{ x: 205, y: 565 }],
    fontSize: 10,
  })
  d.edge(s2, s5, {
    color: '#dc2626',
    exitX: 0.72,
    exitY: 1,
    entryX: 0.72,
    entryY: 0,
  })

  d.edge(job, s4, {
    value: 'createdAt &gt; 3 hari → tutup paksa',
    dashed: true,
    color: '#7c3aed',
    exitX: 0.5,
    exitY: 1,
    entryX: 0.5,
    entryY: 0,
    points: [{ x: 1230, y: 220 }],
    fontSize: 10,
  })

  d.node(
    'Dampak ke schedule<br><br>BATAL membebaskan slot schedule item<br>(status item kembali PLANNED).<br>Auto-complete tidak mengubah status item.',
    450,
    90,
    380,
    120,
    S.note
  )
  d.node(
    'Aturan transisi<br><br>• Maju: satu langkah ke kanan.<br>• Mundur: satu langkah (koreksi).<br>• Batal: hanya dari MENUNGGU / IN_WH.<br>• SELESAI dan BATAL bersifat final.<br>• Role apa pun tidak bisa mengubah status final.',
    60,
    680,
    320,
    200,
    S.note
  )
  d.node(
    'Timestamp<br><br>registerTime → inWhTime →<br>startTime → finishTime<br><br>Diisi sekali saat transisi pertama kali.<br>Koreksi mundur tidak mengosongkan<br>timestamp yang sudah tercatat.',
    410,
    680,
    320,
    200,
    S.note
  )
  d.node(
    'Auto-complete<br><br>Memicu bila createdAt &gt; 3 hari dan status<br>masih MENUNGGU / IN_WH / PROSES.<br><br>Memakai createdAt, bukan registerTime,<br>karena registerTime boleh di-backdate<br>maksimal 7 hari.',
    760,
    680,
    320,
    200,
    S.note
  )

  d.text(
    'Catatan: transisi mundur tidak menghapus QueueLog. Setiap perubahan tetap tercatat sebagai STATUS_CHANGE dengan aktor dan waktunya.',
    60,
    900,
    1320,
    24
  )

  d.save()
}

/* ===================================================================== */
/* 3. Integrasi schedule dan antrian                                      */
/* ===================================================================== */
function diagramSchedule() {
  const d = new Diagram('03-integrasi-schedule-antrian', 1600, 960)
  d.text('Integrasi Schedule Pengiriman ↔ Antrian Truk', 60, 22, 1000, 34, S.title)
  d.text(
    'Satu baris schedule mewakili satu truk. Antrian menautkan dirinya ke baris itu, menyalin snapshot rencana, lalu mengunci field yang berasal dari plan.',
    60,
    56,
    1400,
    24
  )

  const p = d.node('PLANNED<br>rencana dibuat', 100, 190, 210, 86, S.state, 'fillColor=#dbeafe;strokeColor=#3b82f6;')
  const l = d.node('LINKED<br>antrian aktif', 440, 190, 210, 86, S.state, 'fillColor=#dcfce7;strokeColor=#16a34a;fontColor=#14532d;')
  const n = d.node(
    'NO_SHOW<br>tidak datang<br><span style="font-size:11px">bisa LINKED bila datang ≤ 7 hari</span>',
    440,
    420,
    210,
    96,
    S.state,
    'fillColor=#fef3c7;strokeColor=#d97706;fontColor=#78350f;'
  )
  const c = d.node('NO_SHOW_CLOSED<br>ditutup ADMIN', 840, 420, 230, 86, S.state, 'fillColor=#fee2e2;strokeColor=#dc2626;fontColor=#7f1d1d;')

  d.edge(p, l, {
    value: 'Antrian dibuat<br>scheduleItemId terisi',
    exitX: 1,
    exitY: 0.5,
    entryX: 0,
    entryY: 0.5,
  })
  d.edge(l, p, {
    value: 'Antrian BATAL → slot bebas',
    dashed: true,
    exitX: 0.5,
    exitY: 0,
    entryX: 0.5,
    entryY: 0,
    points: [{ x: 545, y: 130 }, { x: 205, y: 130 }],
    fontSize: 10,
  })
  d.edge(p, n, {
    value: 'Lewat plannedFinish<br>+ grace 24 jam',
    exitX: 0.5,
    exitY: 1,
    entryX: 0.5,
    entryY: 0,
  })
  d.edge(n, c, {
    value: 'ADMIN menutup',
    color: '#dc2626',
    exitX: 1,
    exitY: 0.5,
    entryX: 0,
    entryY: 0.5,
  })

  const queue = d.node(
    'QueueEntry (antrian aktif)<br><br>• plannedStart / plannedFinish<br>• plannedPlateNumber<br>• plannedTruckType<br>• plannedCustomerName<br>• plannedTransporterName<br>• plannedDriverName<br>• plannedContainerNumbers',
    1120,
    170,
    380,
    210,
    S.note
  )
  d.edge(l, queue, {
    value: 'salinan snapshot plan',
    exitX: 1,
    exitY: 0.5,
    entryX: 0,
    entryY: 0.5,
    points: [{ x: 1000, y: 233 }, { x: 1000, y: 275 }],
    fontSize: 10,
  })

  d.node(
    'Aturan penautan<br><br>• 1 baris = 1 truk; kolom qty sudah dihapus.<br>• Partial unique index: satu item hanya boleh punya satu antrian non-BATAL.<br>• Plat nomor dan customer dikunci selama antrian terhubung.<br>• Snapshot disalin server, bukan dari payload form; override tidak mengubah snapshot.<br>• Antrian BATAL mengembalikan item ke PLANNED.',
    100,
    600,
    720,
    155,
    S.note
  )

  d.node(
    'Contoh variance (toleransi 15 menit)<br><br>Plan mulai 08:00 → aktual 09:30 = terlambat 90 menit (tidak on-time).<br>Plan selesai 11:00 → aktual 12:10 = terlambat 70 menit (tidak on-time).<br><br>Variance dihitung dari snapshot plan pada antrian, bukan dari plan<br>yang mungkin sudah diedit setelahnya.',
    860,
    600,
    660,
    155,
    S.note
  )

  d.node(
    'Status item<br><br>PLANNED → LINKED → (tetap LINKED sampai antrian selesai)<br>PLANNED → NO_SHOW → LINKED (datang terlambat)<br>NO_SHOW → NO_SHOW_CLOSED (ADMIN)<br>LINKED → PLANNED (antrian BATAL)',
    100,
    790,
    720,
    120,
    S.note
  )
  d.node(
    'Yang tidak boleh terjadi<br><br>• Dua antrian aktif untuk satu item.<br>• Menghapus schedule/item saat masih ada antrian yang menaut.<br>• Mengubah plat/customer antrian yang terhubung.<br>• Menutup NO_SHOW otomatis tanpa keputusan ADMIN.',
    860,
    790,
    660,
    120,
    S.note
  )

  d.save()
}

/* ===================================================================== */
/* 4. Transaksi pekerjaan ke laporan harian                               */
/* ===================================================================== */
function diagramLaporan() {
  const d = new Diagram('04-transaksi-ke-laporan-harian', 1600, 940)
  d.text('Dari Transaksi Pekerjaan ke Daily Job Activity', 60, 22, 1000, 34, S.title)
  d.text(
    'Laporan tidak menyimpan angka. Semua nilai dihitung ulang dari transaksi setiap kali halaman dibuka.',
    60,
    56,
    1200,
    24
  )

  d.text('SIKLUS TRANSAKSI', 90, 110, 300, 24, 'text;html=1;align=left;fontSize=12;fontStyle=1;fontColor=#64748b;')
  const draft = d.node('DRAFT<br>belum ada startAt', 90, 190, 200, 84, S.state, 'fillColor=#f1f5f9;strokeColor=#94a3b8;')
  const proses = d.node('PROSES<br>startAt terisi', 390, 190, 200, 84, S.state, 'fillColor=#dbeafe;strokeColor=#3b82f6;')
  const selesai = d.node('SELESAI<br>finishAt &gt; startAt', 690, 190, 210, 84, S.state, 'fillColor=#dcfce7;strokeColor=#16a34a;fontColor=#14532d;')
  const batal = d.node('BATAL<br>alasan wajib', 390, 430, 200, 84, S.state, 'fillColor=#fee2e2;strokeColor=#dc2626;fontColor=#7f1d1d;')

  d.edge(draft, proses, { value: 'Confirm<br>startAt wajib', exitX: 1, exitY: 0.5, entryX: 0, entryY: 0.5 })
  d.edge(proses, selesai, { value: 'Finish<br>finishAt wajib', exitX: 1, exitY: 0.5, entryX: 0, entryY: 0.5 })
  d.edge(selesai, proses, {
    value: 'Reopen (ADMIN)',
    dashed: true,
    exitX: 0.5,
    exitY: 1,
    entryX: 0.5,
    entryY: 1,
    points: [{ x: 795, y: 340 }, { x: 490, y: 340 }],
  })
  d.edge(proses, batal, { value: 'Batal (ADMIN)', color: '#dc2626', exitX: 0.5, exitY: 1, entryX: 0.5, entryY: 0 })

  d.node(
    'Aturan transaksi<br><br>• Manpower: employeeId wajib, posisi TALLYMAN / OPR_FORKLIFT, truckType + qty.<br>• Picking / stuffing: totalDo atau totalMember.<br>• Satu karyawan tidak boleh punya dua transaksi PROSES yang beririsan (422 EMPLOYEE_OVERLAP).<br>• Waktu disimpan sebagai wall-clock UTC; jam yang diketik = jam yang dibaca.<br>• Jenis pekerjaan boleh diubah saat edit; pindah keluarga membuang field lama.',
    90,
    580,
    600,
    140,
    S.note
  )

  d.text('PIPELINE LAPORAN (READ-ONLY)', 960, 110, 420, 24, 'text;html=1;align=left;fontSize=12;fontStyle=1;fontColor=#64748b;')
  const t1 = d.node('JobTransaction<br>sumber kebenaran', 960, 160, 560, 58, S.process)
  const t2 = d.node('transactionDate = tanggal startAt<br>dipakai mengelompokkan laporan', 960, 250, 560, 58, S.process)
  const t3 = d.node('DailyJobActivity<br>header unik per tanggal (activityDate)', 960, 340, 560, 58, S.system)
  const t4 = d.node(
    'Rakit saat dibuka: sesi manpower per karyawan,<br>pasangan TALLY + OPERATOR, picking &amp; stuffing per transaksi',
    960,
    430,
    560,
    64,
    S.process
  )
  const t5 = d.node(
    'Ringkasan unit: CDD/CDE → CDD/CDE; WB/FUSO/OTHER → WINGBOX;<br>FT20/FT40 → CONTAINER (dipisah RECEIVING dan DELIVERY)',
    960,
    526,
    560,
    64,
    S.process
  )
  const t6 = d.node('Lembar read-only → Print A4 landscape / Export Excel', 960, 622, 560, 58, S.success)

  d.edge(t1, t2)
  d.edge(t2, t3)
  d.edge(t3, t4)
  d.edge(t4, t5)
  d.edge(t5, t6)

  d.node(
    'Hanya PROSES dan SELESAI yang masuk lembar.<br>DRAFT belum punya startAt; BATAL berarti pekerjaan tidak terjadi.',
    960,
    710,
    560,
    70,
    S.note
  )
  d.node(
    'Status laporan diturunkan otomatis<br>KOSONG · BERJALAN · SELESAI · BATAL',
    960,
    810,
    560,
    54,
    S.note
  )
  d.node(
    'Satu-satunya field manual: notes.<br>Tidak ada input angka di halaman laporan.',
    90,
    810,
    600,
    54,
    S.note
  )

  d.save()
}

/* ===================================================================== */
/* 5. Arsitektur sistem                                                   */
/* ===================================================================== */
function diagramArsitektur() {
  const d = new Diagram('05-arsitektur-sistem', 1600, 950)
  d.text('Arsitektur sistem — produksi lokal Windows', 60, 22, 1000, 34, S.title)
  d.text(
    'Browser tidak pernah memanggil Express langsung. Nginx melayani build frontend dan mem-proxy /api ke backend.',
    60,
    56,
    1300,
    24
  )

  d.container('', 60, 120, 400, 330, S.lane.replace('dashed=1', 'dashed=0'))
  d.text('CLIENT', 78, 132, 200, 24, 'text;html=1;align=left;fontSize=11;fontStyle=1;fontColor=#64748b;')
  const c1 = d.node('Browser desktop<br>Vue 3 SPA', 90, 170, 340, 62, S.process)
  const c2 = d.node('Tablet / HP<br>halaman mobile antrian', 90, 252, 340, 62, S.process)
  const c3 = d.node('Display publik<br>/display/antrian-truk (tanpa login)', 90, 334, 340, 72, S.system)
  d.text('Auto-refresh 12 detik · TTS panggilan · fullscreen', 90, 414, 340, 22)

  d.container('', 530, 120, 320, 330, S.lane.replace('dashed=1', 'dashed=0'))
  d.text('EDGE', 548, 132, 200, 24, 'text;html=1;align=left;fontSize=11;fontStyle=1;fontColor=#64748b;')
  const n1 = d.node('Nginx :82<br>C:\\nginx-1.28.2', 560, 170, 260, 62, S.process)
  const n2 = d.node('Static alias → dist/<br>/material-dashboard-shadcn-vue/', 560, 252, 260, 62, S.process)
  const n3 = d.node('location /api/ → 127.0.0.1:3000<br>/nginx-health', 560, 334, 260, 72, S.process)

  d.container('', 920, 120, 380, 560, S.lane.replace('dashed=1', 'dashed=0'))
  d.text('APPLICATION', 938, 132, 240, 24, 'text;html=1;align=left;fontSize=11;fontStyle=1;fontColor=#64748b;')
  const a1 = d.node('Express :3000<br>routes → controllers → services', 945, 170, 330, 62, S.process)
  const a2 = d.node('Auth JWT + role guard<br>ADMIN / WAREHOUSE / CS', 945, 252, 330, 58, S.process)
  const a3 = d.node('Job internal<br>auto-complete · no-show · export async · cleanup', 945, 330, 330, 72, S.system)
  const a4 = d.node('Export worker<br>exports/*.xlsx (TTL 24 jam)', 945, 422, 330, 62, S.system)
  const a5 = d.node('Prisma Client singleton<br>utils/prisma.js', 945, 504, 330, 62, S.process)

  d.container('', 1380, 170, 160, 300, S.lane.replace('dashed=1', 'dashed=0'))
  d.text('DATA', 1392, 182, 100, 24, 'text;html=1;align=left;fontSize=11;fontStyle=1;fontColor=#64748b;')
  const db = d.node('PostgreSQL 18<br>queue_db<br><br>5433 (Docker)<br>5432 (native)', 1392, 220, 136, 200, S.success)

  d.container('', 60, 520, 400, 240, S.lane)
  d.text('DEVELOPMENT', 78, 532, 200, 24, 'text;html=1;align=left;fontSize=11;fontStyle=1;fontColor=#64748b;')
  d.node('Vite dev server :5000<br>proxy /api → localhost:3000', 90, 570, 340, 62, S.process)
  d.node('start-dev-fullstack.bat<br>dua window: backend + frontend', 90, 652, 340, 62, S.process)
  d.text(
    'dev: browser → Vite :5000 → proxy /api → Express :3000',
    90,
    726,
    340,
    44,
    'text;html=1;align=left;fontSize=11;fontColor=#64748b;'
  )

  d.container('', 530, 520, 320, 220, S.lane)
  d.text('OPERASIONAL', 548, 532, 200, 24, 'text;html=1;align=left;fontSize=11;fontStyle=1;fontColor=#64748b;')
  d.node('deploy/windows/*.bat<br>start · stop · backup · restore', 560, 570, 260, 62, S.process)
  d.node('pg_dump / pg_restore<br>harus versi PostgreSQL 18', 560, 652, 260, 62, S.system)

  d.edge(c1, n1, { value: 'HTTP :82', exitX: 1, exitY: 0.5, entryX: 0, entryY: 0.3 })
  d.edge(c2, n1, { exitX: 1, exitY: 0.5, entryX: 0, entryY: 0.6 })
  d.edge(c3, n1, { value: 'polling 12 dtk', dashed: true, exitX: 1, exitY: 0.5, entryX: 0, entryY: 0.9 })
  d.edge(n1, n2, {
    value: 'serve dist/',
    exitX: 0.5,
    exitY: 1,
    entryX: 0.5,
    entryY: 0,
    points: [{ x: 690, y: 232 }],
    fontSize: 10,
  })
  d.edge(n3, a1, { value: '/api/*', exitX: 1, exitY: 0.5, entryX: 0, entryY: 0.5 })
  d.edge(a1, a2)
  d.edge(a2, a3)
  d.edge(a3, a4)
  d.edge(a4, a5)
  d.edge(a5, db, { value: 'SQL', exitX: 1, exitY: 0.5, entryX: 0, entryY: 0.5 })

  d.text(
    'Catatan: port 82 dipakai agar tidak bentrok dengan XAMPP Apache / Herd Nginx di mesin yang sama. Jangan menghentikan proses nginx yang bukan C:\\nginx-1.28.2\\nginx.exe.',
    60,
    830,
    1400,
    48
  )

  d.save()
}

diagramBisnis()
diagramAntrian()
diagramSchedule()
diagramLaporan()
diagramArsitektur()