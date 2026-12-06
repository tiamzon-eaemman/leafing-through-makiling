// Lists every unfinished { pending } item in the journal content.
// Exits with an error while any remain, so we can't submit with placeholders by accident.
// Usage: npm run check:content
import { cover, pages, sources, credits } from '../src/data/journal.ts'

const found: string[] = []
const visit = (value: unknown, path: string) => {
  if (value && typeof value === 'object') {
    if ('pending' in value) found.push(`${path}: ${(value as { pending: string }).pending}`)
    else for (const [k, v] of Object.entries(value)) visit(v, `${path}.${k}`)
  }
}
visit(cover, 'cover')
pages.forEach((p) => visit(p, `page ${p.number}`))
visit(sources, 'sources')
visit(credits, 'credits')
const missingPhotos = [cover.photo, ...pages.flatMap((p) => p.photos)].filter((p) => !p.file).length

if (found.length || missingPhotos) {
  console.log(found.join('\n'))
  console.log(`\n${found.length} pending text item(s), ${missingPhotos} photo slot(s) without a file.`)
  process.exit(1)
}
console.log('All content filled in. No placeholders left.')
