import { describe, expect, it } from 'vitest'
import { pages } from '../data/journal.ts'
import { BACK, chapters, firstPageOfView, hashForPage, pageFromHash, viewAt, viewCount, viewIndexForPage, viewLabel } from './bookModel.ts'

describe('journal content', () => {
  it('has seven interior pages, each with at least one photo', () => {
    expect(pages).toHaveLength(7)
    for (const p of pages) expect(p.photos.length).toBeGreaterThan(0)
  })
  it('labels exactly three takeaways, in order', () => {
    expect(pages.filter((p) => p.lesson).map((p) => p.lesson!.label)).toEqual(['Takeaway 01', 'Takeaway 02', 'Takeaway 03'])
  })
})

describe('spread (wide) mode', () => {
  it('pairs pages into the cover plus four spreads', () => {
    expect(viewCount(true)).toBe(5)
    expect(viewAt(0, true)).toEqual({ left: null, right: 0 })
    expect(viewAt(1, true)).toEqual({ left: 1, right: 2 })
    expect(viewAt(4, true)).toEqual({ left: 7, right: BACK })
  })
  it('maps any page to the spread that shows it', () => {
    expect([0, 1, 2, 3, 4, 5, 6, 7].map((p) => viewIndexForPage(p, true))).toEqual([0, 1, 1, 2, 2, 3, 3, 4])
    expect([0, 1, 2, 3, 4].map((v) => firstPageOfView(v, true))).toEqual([0, 1, 3, 5, 7])
  })
  it('labels spreads for the indicator', () => {
    expect(viewLabel(0, true)).toBe('Cover')
    expect(viewLabel(1, true)).toBe('Pages 1–2 of 7')
    expect(viewLabel(4, true)).toBe('Page 7 of 7')
  })
})

describe('single-page mode', () => {
  it('shows the cover and seven pages one at a time', () => {
    expect(viewCount(false)).toBe(8)
    expect(viewAt(3, false)).toEqual({ single: 3 })
    expect(viewLabel(3, false)).toBe('Page 3 of 7')
  })
})

describe('deep links', () => {
  it('round-trips page hashes and falls back to the cover', () => {
    for (let p = 0; p <= 7; p++) expect(pageFromHash(hashForPage(p))).toBe(p)
    expect(pageFromHash('#page-99')).toBe(0)
    expect(pageFromHash('#nonsense')).toBe(0)
  })
  it('points chapter tabs at the right pages', () => {
    expect(Object.fromEntries(chapters.map((c) => [c.label, c.page]))).toEqual({ Cover: 0, Highlights: 2, Takeaways: 4, Closing: 7 })
  })
})
