import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { PointerEvent as ReactPointerEvent } from 'react'
import { pages, TOTAL_PAGES } from '../data/journal.ts'
import { useMediaQuery } from '../hooks/useMediaQuery.ts'
import { BACK, firstPageOfView, hashForPage, pageFromHash, viewAt, viewCount, viewIndexForPage, viewLabel, viewTitles } from './bookModel.ts'
import type { Slot, View } from './bookModel.ts'
import { BackEndpaper, CoverPage } from './CoverPage.tsx'
import { JournalPage } from './JournalPage.tsx'
import { Bookmarks, PageControls } from './PageNavigation.tsx'
import { photoSrc } from './PhotoFrame.tsx'

const TURN_MS = 760

type Turn = { fromPage: number; toPage: number; dir: 1 | -1 }

export function JournalBook({ onOpenSources }: { onOpenSources: () => void }) {
  const wide = useMediaQuery('(min-width: 960px) and (min-height: 560px)')
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')

  // `page` is where the reader asked to be (from the URL); `shownPage` is what the
  // book currently shows at rest. A turn animates from one to the other.
  const [page, setPage] = useState(() => pageFromHash(window.location.hash))
  const [shownPage, setShownPage] = useState(page)
  const [turn, setTurn] = useState<Turn | null>(null)
  const [announcement, setAnnouncement] = useState('')
  const bookRef = useRef<HTMLDivElement>(null)

  /* URL is the single source of truth, so browser back/forward stays in sync. */
  useEffect(() => {
    const onHash = () => setPage(pageFromHash(window.location.hash))
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const goToPage = useCallback((p: number) => {
    const target = Math.max(0, Math.min(TOTAL_PAGES, p))
    const hash = hashForPage(target)
    if (window.location.hash !== hash) window.location.hash = hash
    else setPage(target)
  }, [])

  const currentView = viewIndexForPage(shownPage, wide)
  const targetView = viewIndexForPage(page, wide)
  const lastView = viewCount(wide) - 1

  /* Start a turn whenever the requested page is on a different view (queued until the current turn ends). */
  useEffect(() => {
    if (turn || targetView === currentView) return
    if (reducedMotion) {
      setShownPage(page)
      return
    }
    setTurn({ fromPage: shownPage, toPage: page, dir: targetView > currentView ? 1 : -1 })
  }, [page, shownPage, turn, targetView, currentView, reducedMotion])

  useEffect(() => {
    if (!turn) return
    const t = window.setTimeout(() => {
      setShownPage(turn.toPage)
      setTurn(null)
    }, TURN_MS)
    return () => window.clearTimeout(t)
  }, [turn])

  /* After a page settles: announce it, and rescue keyboard focus if its element disappeared. */
  useLayoutEffect(() => {
    if (turn) return
    setAnnouncement(`${viewLabel(currentView, wide)}${currentView > 0 ? `: ${viewTitles(currentView, wide)}` : ''}`)
    const active = document.activeElement
    if (!active || active === document.body || !document.contains(active)) {
      bookRef.current?.querySelector<HTMLElement>('.book__base [data-page-heading]')?.focus({ preventScroll: true })
    }
  }, [currentView, wide, turn])

  /* Warm the cache for the neighbouring views' photos. */
  useEffect(() => {
    for (const v of [currentView - 1, currentView + 1]) {
      if (v < 0 || v > lastView) continue
      for (const n of slotsOf(viewAt(v, wide))) {
        if (n === null || n < 1 || n > TOTAL_PAGES) continue
        for (const ph of pages[n - 1].photos) if (ph.file) new Image().src = photoSrc(ph.file, 1280)
      }
    }
  }, [currentView, wide, lastView])

  const next = useCallback(() => {
    const v = viewIndexForPage(page, wide)
    if (v < lastView) goToPage(firstPageOfView(v + 1, wide))
  }, [page, wide, lastView, goToPage])
  const prev = useCallback(() => {
    const v = viewIndexForPage(page, wide)
    if (v > 0) goToPage(firstPageOfView(v - 1, wide))
  }, [page, wide, goToPage])

  /* Keyboard: arrows, Home/End, PageUp/PageDown. Ignored while a dialog is open or when typing. */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return
      if (document.querySelector('dialog[open]')) return
      const t = e.target
      if (t instanceof Element && t.closest('input, textarea, select, [contenteditable="true"]')) return
      const actions: Record<string, () => void> = {
        ArrowRight: next,
        PageDown: next,
        ArrowLeft: prev,
        PageUp: prev,
        Home: () => goToPage(0),
        End: () => goToPage(TOTAL_PAGES),
      }
      const act = actions[e.key]
      if (act) {
        e.preventDefault()
        act()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [next, prev, goToPage])

  /* Touch swipe: a clear horizontal swipe turns the page; vertical scrolling inside pages is left alone. */
  const swipe = useRef<{ x: number; y: number; id: number } | null>(null)
  const onPointerDown = (e: ReactPointerEvent) => {
    if (e.pointerType === 'mouse') return
    swipe.current = { x: e.clientX, y: e.clientY, id: e.pointerId }
  }
  const onPointerUp = (e: ReactPointerEvent) => {
    const s = swipe.current
    swipe.current = null
    if (!s || s.id !== e.pointerId) return
    const dx = e.clientX - s.x
    const dy = e.clientY - s.y
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.6) (dx < 0 ? next : prev)()
  }

  /* What sits under the turning leaf, and what is printed on the leaf's two faces. */
  const base = viewAt(currentView, wide)
  let under: View = base
  let leaf: { front: Slot; back: Slot; cls: string } | null = null
  if (turn) {
    const from = viewAt(viewIndexForPage(turn.fromPage, wide), wide)
    const to = viewAt(viewIndexForPage(turn.toPage, wide), wide)
    if ('single' in from && 'single' in to) {
      under = turn.dir === 1 ? to : from
      leaf = turn.dir === 1 ? { front: from.single, back: null, cls: 'leaf--single-out' } : { front: to.single, back: null, cls: 'leaf--single-in' }
    } else if (!('single' in from) && !('single' in to)) {
      if (turn.dir === 1) {
        under = { left: from.left, right: to.right }
        leaf = { front: from.right, back: to.left, cls: 'leaf--fwd' }
      } else {
        under = { left: to.left, right: from.right }
        leaf = { front: from.left, back: to.right, cls: 'leaf--back' }
      }
    }
  }

  const renderSlot = (slot: Slot, decorative = false) => {
    if (slot === null) return <div className="slot-empty" />
    if (slot === 0) return <CoverPage onOpen={() => goToPage(1)} decorative={decorative} />
    if (slot === BACK) return <BackEndpaper onBackToCover={() => goToPage(0)} decorative={decorative} />
    return <JournalPage page={pages[slot - 1]} decorative={decorative} onOpenSources={onOpenSources} />
  }

  const paperClass = (slot: Slot) => (slot === 0 ? 'is-cover' : slot === BACK ? 'is-endpaper' : slot === null ? 'is-empty' : 'is-page')

  const atStart = currentView === 0
  const atEnd = currentView === lastView

  return (
    <div className="reader">
      <Bookmarks wide={wide} currentView={currentView} onGoTo={goToPage} />

      <div className="stage" onPointerDown={onPointerDown} onPointerUp={onPointerUp} onPointerCancel={() => (swipe.current = null)}>
        <div
          ref={bookRef}
          className={`book ${wide ? 'book--spread' : 'book--single'} ${atStart && wide && !turn ? 'is-closed' : ''} ${reducedMotion ? 'reduced' : ''}`}
          role="region"
          aria-roledescription="book"
          aria-label="Photo journal"
        >
          <div className="book__base" key={reducedMotion ? currentView : undefined}>
            {'single' in under ? (
              <div className={`half half--single paper ${paperClass(under.single)}`}>{renderSlot(under.single)}</div>
            ) : (
              <>
                <div className={`half half--left paper ${paperClass(under.left)}`}>{renderSlot(under.left)}</div>
                <div className={`half half--right paper ${paperClass(under.right)}`}>{renderSlot(under.right)}</div>
              </>
            )}
          </div>

          {leaf && (
            <div className={`leaf ${leaf.cls}`} style={{ animationDuration: `${TURN_MS}ms`, ['--turn' as string]: `${TURN_MS}ms` }} aria-hidden="true" inert>
              <div className={`leaf__face leaf__front paper ${paperClass(leaf.front)} ${'single' in under ? 'half--single' : leaf.cls === 'leaf--fwd' ? 'half--right' : 'half--left'}`}>
                {renderSlot(leaf.front, true)}
              </div>
              <div className={`leaf__face leaf__back paper ${paperClass(leaf.back ?? -1)} ${leaf.cls === 'leaf--fwd' ? 'half--left' : 'half--right'}`}>
                {leaf.back !== null ? renderSlot(leaf.back, true) : null}
              </div>
            </div>
          )}

          {!turn && !atStart && (
            <button type="button" className="corner corner--prev" onClick={prev} aria-label="Turn back a page">
              <span aria-hidden="true" />
            </button>
          )}
          {!turn && !atEnd && (
            <button type="button" className="corner corner--next" onClick={next} aria-label="Turn to the next page">
              <span aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      <PageControls
        label={viewLabel(currentView, wide)}
        atStart={atStart}
        atEnd={atEnd}
        onPrev={prev}
        onNext={next}
        onGoTo={goToPage}
      />

      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {announcement}
      </p>
    </div>
  )
}

function slotsOf(v: View): Slot[] {
  return 'single' in v ? [v.single] : [v.left, v.right]
}
