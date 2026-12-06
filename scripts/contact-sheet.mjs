// Builds numbered contact sheets from the review thumbnails (planning only, never published).
// Usage: node scripts/contact-sheet.mjs <thumbs-dir> <out-dir>
import { readdir, mkdir } from 'node:fs/promises'
import { join } from 'node:path'
import sharp from 'sharp'

const [src = '../planning/thumbs', out = '../planning/sheets'] = process.argv.slice(2)
await mkdir(out, { recursive: true })
const files = (await readdir(src)).filter((f) => f.endsWith('.jpg')).sort()

const COLS = 4, ROWS = 2, CW = 380, CH = 520, LABEL = 34
for (let s = 0; s * COLS * ROWS < files.length; s++) {
  const batch = files.slice(s * COLS * ROWS, (s + 1) * COLS * ROWS)
  const composites = []
  for (const [i, f] of batch.entries()) {
    const n = s * COLS * ROWS + i + 1
    const x = (i % COLS) * CW, y = Math.floor(i / COLS) * (CH + LABEL)
    const img = await sharp(join(src, f)).resize({ width: CW - 10, height: CH - 10, fit: 'inside' }).toBuffer()
    composites.push({ input: img, left: x + 5, top: y + LABEL })
    const label = `<svg width="${CW}" height="${LABEL}"><rect width="100%" height="100%" fill="#233A2D"/><text x="8" y="24" font-family="Arial" font-size="20" fill="#fff">#${n} ${f.replace('Messenger_creation_', 'MSG_').slice(0, 26)}</text></svg>`
    composites.push({ input: Buffer.from(label), left: x, top: y })
    console.log(`#${n}\t${f}`)
  }
  await sharp({ create: { width: CW * COLS, height: (CH + LABEL) * ROWS, channels: 3, background: '#ddd' } })
    .composite(composites)
    .jpeg({ quality: 72 })
    .toFile(join(out, `sheet-${s + 1}.jpg`))
}
