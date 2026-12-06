// Makes small review thumbnails of every original photo (for choosing photos, never published).
// Usage: node scripts/make-thumbs.mjs <originals-dir> <out-dir>
import { readdir, mkdir } from 'node:fs/promises'
import { join, extname, basename } from 'node:path'
import sharp from 'sharp'

const [src = '../photos-original', out = '../planning/thumbs'] = process.argv.slice(2)
await mkdir(out, { recursive: true })

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name)
    if (entry.isDirectory()) yield* walk(p)
    else if (/\.(jpe?g|png|heic|webp)$/i.test(entry.name)) yield p
  }
}

const rows = []
for await (const file of walk(src)) {
  const name = basename(file, extname(file))
  const img = sharp(file).rotate() // apply EXIF orientation
  const meta = await img.metadata()
  await img.resize({ width: 520, height: 520, fit: 'inside' }).jpeg({ quality: 70 }).toFile(join(out, `${name}.jpg`))
  const w = meta.orientation >= 5 ? meta.height : meta.width
  const h = meta.orientation >= 5 ? meta.width : meta.height
  rows.push(`${basename(file)}\t${w}x${h}`)
}
console.log(rows.sort().join('\n'))
console.log(`\n${rows.length} thumbnails written to ${out}`)
