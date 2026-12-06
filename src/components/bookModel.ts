import { pages, TOTAL_PAGES } from '../data/journal.ts'

/**
 * Page numbers: 0 = cover, 1..7 = interior pages, 8 = inside back cover (wide only).
 * A "view" is what is visible at once: a two-page spread on wide screens, one page on narrow ones.
 * The reading position is always stored as a page number, so switching between
 * spread and single-page mode keeps the reader on the same page.
 */
export const BACK = TOTAL_PAGES + 1
export type Slot = number | null

export type View = { left: Slot; right: Slot } | { single: Slot }

export const viewCount = (wide: boolean) => (wide ? Math.ceil(TOTAL_PAGES / 2) + 1 : TOTAL_PAGES + 1)

export const viewIndexForPage = (page: number, wide: boolean) => (wide ? (page === 0 ? 0 : Math.ceil(page / 2)) : page)

export const firstPageOfView = (index: number, wide: boolean) => (wide ? (index === 0 ? 0 : index * 2 - 1) : index)

export function viewAt(index: number, wide: boolean): View {
  if (!wide) return { single: index }
  if (index === 0) return { left: null, right: 0 }
  const left = index * 2 - 1
  const right = left + 1 <= TOTAL_PAGES ? left + 1 : BACK
  return { left, right }
}

export function viewLabel(index: number, wide: boolean): string {
  if (index === 0) return 'Cover'
  if (!wide) return `Page ${index} of ${TOTAL_PAGES}`
  const v = viewAt(index, wide) as { left: number; right: number }
  return v.right === BACK ? `Page ${v.left} of ${TOTAL_PAGES}` : `Pages ${v.left}–${v.right} of ${TOTAL_PAGES}`
}

export function viewTitles(index: number, wide: boolean): string {
  const v = viewAt(index, wide)
  const nums = 'single' in v ? [v.single] : [v.left, v.right]
  return nums
    .filter((n): n is number => n !== null && n >= 1 && n <= TOTAL_PAGES)
    .map((n) => pages[n - 1].title + (pages[n - 1].lesson ? ` (${pages[n - 1].lesson!.label})` : ''))
    .join(' / ')
}

/* ── URL hash ↔ page ─────────────────────────────────────────────── */

export const hashForPage = (page: number) => (page === 0 ? '#cover' : `#page-${page}`)

export function pageFromHash(hash: string): number {
  const m = /^#page-(\d+)$/.exec(hash)
  if (m) {
    const n = Number(m[1])
    if (n >= 1 && n <= TOTAL_PAGES) return n
  }
  return 0
}

export const chapters = [
  { label: 'Cover', page: 0 },
  { label: 'Highlights', page: pages.findIndex((p) => p.section === 'Highlights') + 1 },
  { label: 'Takeaways', page: pages.findIndex((p) => p.section === 'Takeaways') + 1 },
  { label: 'Closing', page: pages.findIndex((p) => p.section === 'Closing') + 1 },
]
