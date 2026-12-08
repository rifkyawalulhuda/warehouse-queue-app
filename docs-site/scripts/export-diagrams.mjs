/**
 * Menjalankan exporter draw.io untuk semua file .drawio di folder diagrams/.
 *
 * Prasyarat: draw.io Desktop terpasang. Set DRAWIO_BIN bila lokasinya berbeda.
 *   Windows default: C:\Program Files\draw.io\draw.io.exe
 *   macOS:           /Applications/draw.io.app/Contents/MacOS/draw.io
 *   Linux:           drawio
 */
import { execFileSync } from 'node:child_process'
import { copyFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const root = resolve(here, '..')
const sourceDir = join(root, 'diagrams')
const publicDir = join(root, 'public', 'diagrams')
mkdirSync(publicDir, { recursive: true })

const candidates = [
  process.env.DRAWIO_BIN,
  'C:\\Program Files\\draw.io\\draw.io.exe',
  'C:\\Program Files (x86)\\draw.io\\draw.io.exe',
  '/Applications/draw.io.app/Contents/MacOS/draw.io',
  '/usr/bin/drawio',
  'drawio',
].filter(Boolean)

const drawio = candidates.find((candidate) => {
  if (candidate === 'drawio') return true
  return existsSync(candidate)
})

if (!drawio) {
  console.error('draw.io tidak ditemukan. Set DRAWIO_BIN ke executable draw.io.')
  process.exit(1)
}

const files = readdirSync(sourceDir).filter((file) => file.endsWith('.drawio'))
if (!files.length) {
  console.error('Tidak ada file .drawio di', sourceDir)
  process.exit(1)
}

for (const file of files) {
  const input = join(sourceDir, file)
  const output = join(publicDir, file.replace(/\.drawio$/, '.svg'))
  console.log(`export ${file} -> ${output}`)
  execFileSync(
    drawio,
    [
      '--export',
      '--format',
      'svg',
      '--theme',
      'light',
      '--border',
      '12',
      '--size',
      'diagram',
      '--output',
      output,
      input,
    ],
    { stdio: 'inherit' }
  )
  // Sertakan sumber .drawio agar bisa diunduh dan diedit manual.
  copyFileSync(input, join(publicDir, file))
}

console.log('Selesai.')
