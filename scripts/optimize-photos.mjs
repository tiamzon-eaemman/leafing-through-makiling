// Turns the chosen originals into web copies for the site.
//  • reads scripts/photo-selection.json: { "<id>": "<original filename>", ... }
//  • writes public/photos/<id>-640.webp, -1280.webp, -1920.webp
//  • applies EXIF rotation, then drops ALL metadata (GPS, camera, timestamps)
//  • prints each photo's width/height to paste into src/data/journal.ts
// Usage: npm run photos   (originals are read from ../photos-original by default)
import { readFile, readdir, mkdir } from 'node:fs/promises'
import { join, basename } from 'node:path'
import sharp from 'sharp'

const src = process.argv[2] ?? '../photos-original'
const out = 'public/photos'
const WIDTHS = [640, 1280, 1920]

const selection = JSON.parse(await readFile('scripts/photo-selection.json', 'utf8'))
await mkdir(out, { recursive: true })

async function findOriginal(dir, name) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name)
    if (entry.isDirectory()) {
      const hit = await findOriginal(p, name)
      if (hit) return hit
    } else if (entry.name === name) return p
  }
  return null
}

for (const [id, original] of Object.entries(selection)) {
  const file = await findOriginal(src, original)
  if (!file) {
    console.error(`✗ ${id}: ${original} not found in ${src}`)
    process.exitCode = 1
    continue
  }
  const base = sharp(file).rotate() // bake orientation in; sharp writes no metadata unless asked
  const { width, height } = await base.clone().toBuffer({ resolveWithObject: true }).then((r) => r.info)
  for (const w of WIDTHS) {
    await base
      .clone()
      .resize({ width: Math.min(w, width), withoutEnlargement: true })
      .webp({ quality: w >= 1920 ? 74 : 78, effort: 5 })
      .toFile(join(out, `${id}-${w}.webp`))
  }
  console.log(`✓ ${id.padEnd(16)} ${String(width).padStart(5)} × ${String(height).padEnd(5)} ← ${basename(file)}`)
}
