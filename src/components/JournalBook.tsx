import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { CSSProperties, MouseEvent as ReactMouseEvent, PointerEvent as ReactPointerEvent } from 'react'
import { pages, TOTAL_PAGES } from '../data/journal.ts'
import { useMediaQuery } from '../hooks/useMediaQuery.ts'
import { BACK, firstPageOfView, hashForPage, pageFromHash, viewAt, viewCount, viewIndexForPage, viewLabel, viewTitles } from './bookModel.ts'
import type { Slot, View } from './bookModel.ts'
import { BackEndpaper, CoverPage } from './CoverPage.tsx'
import { JournalPage } from './JournalPage.tsx'
import { Bookmarks, PageControls } from './PageNavigation.tsx'
import { photoSrc } from './PhotoFrame.tsx'

/** Duration of a full page turn started by a button, key or link. */
const TURN_MS = 900

/**
 * A turn moves one leaf hinged at the spine (spreads) or at the page's left edge (phones).
 * `p` is how far the leaf has turned: 0 = lying flat on the right, 1 = lying flat on the left.
 * Forward turns go 0 → 1, backward turns 1 → 0.
 */
type Turn = { fromPage: number; toPage: number; dir: 1 | -1; source: 'auto' | 'drag' }

type Drag = {
  id: number
  x: number
  y: number
  t: number
  active: boolean
  lastX: number
  lastT: number
  vx: number
}

const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3)
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v))

export function JournalBook({ onOpenSources, animate }: { onOpenSources: () => void; animate: boolean }) {
  const wide = useMediaQuery('(min-width: 960px) and (min-height: 560px)')

  // `page` is where the reader asked to be (from the URL); `shownPage` is what the
  // book currently shows at rest. A turn animates from one to the other.
  const [page, setPage] = useState(() => pageFromHash(window.location.hash))
  const [shownPage, setShownPage] = useState(page)
  const [turn, setTurn] = useState<Turn | null>(null)
  const [announcement, setAnnouncement] = useState('')
  const [size, setSize] = useState<{ w: number; h: number } | null>(null)

  const bookRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const leafRef = useRef<HTMLDivElement>(null)
  const progress = useRef(0)
  const raf = useRef(0)
  const drag = useRef<Drag | null>(null)
  const suppressClick = useRef(false)

  /* URL is the single source of truth, so browser back/forward stays in sync. */
  useEffect(() => {
    const onHash = () => setPage(pageFromHash(window.location.hash))
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  /* Size the pages to the space the stage actually has. */
  useLayoutEffect(() => {
    const el = stageRef.current
    if (!el) return
    const measure = () => setSize({ w: el.clientWidth, h: el.clientHeight })
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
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
  const atStart = currentView === 0
  const atEnd = currentView === lastView

  /* Paint the leaf at progress p: rotation, light, shadow, and the book sliding open off the cover. */
  const paint = useCallback(
    (p: number) => {
      progress.current = p
      const lift = Math.sin(p * Math.PI)
      const leaf = leafRef.current
      if (leaf) {
        leaf.style.setProperty('--p', p.toFixed(4))
        leaf.style.setProperty('--lift', lift.toFixed(4))
      }
      const book = bookRef.current
      if (book && wide && turn) {
        const touchesCover = viewIndexForPage(turn.fromPage, wide) === 0 || viewIndexForPage(turn.toPage, wide) === 0
        if (touchesCover) book.style.setProperty('--closed', (1 - p).toFixed(4))
      }
    },
    [turn, wide],
  )

  /* At rest the book is closed only on the cover. */
  useLayoutEffect(() => {
    if (turn) return
    bookRef.current?.style.setProperty('--closed', wide && atStart ? '1' : '0')
  }, [turn, wide, atStart])

  const finish = useCallback((t: Turn, completed: boolean) => {
    cancelAnimationFrame(raf.current)
    if (completed) {
      setPage(t.toPage)
      setShownPage(t.toPage)
      const hash = hashForPage(t.toPage)
      if (window.location.hash !== hash) window.location.hash = hash
    }
    setTurn(null)
  }, [])

  const animateTo = useCallback(
    (to: number, ms: number, ease: (t: number) => number, done: () => void) => {
      cancelAnimationFrame(raf.current)
      const from = progress.current
      const start = performance.now()
      const step = (now: number) => {
        const k = ms <= 0 ? 1 : clamp((now - start) / ms, 0, 1)
        paint(from + (to - from) * ease(k))
        if (k < 1) raf.current = requestAnimationFrame(step)
        else done()
      }
      raf.current = requestAnimationFrame(step)
    },
    [paint],
  )

  useEffect(() => () => cancelAnimationFrame(raf.current), [])

  /* Start a turn whenever the requested page is on a different view (queued until the current turn ends). */
  useEffect(() => {
    if (turn || targetView === currentView) return
    if (!animate) {
      setShownPage(page)
      return
    }
    setTurn({ fromPage: shownPage, toPage: page, dir: targetView > currentView ? 1 : -1, source: 'auto' })
  }, [page, shownPage, turn, targetView, currentView, animate])

  /* Run an automatic turn, or place a dragged leaf where the pointer already is. */
  useLayoutEffect(() => {
    if (!turn) return
    if (turn.source === 'drag') {
      paint(progress.current)
      return
    }
    paint(turn.dir === 1 ? 0 : 1)
    animateTo(turn.dir === 1 ? 1 : 0, TURN_MS, easeInOut, () => finish(turn, true))
  }, [turn, paint, animateTo, finish])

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

  /* ── Drag to turn: the page follows the pointer (mouse, pen or finger). ── */

  const pageW = size ? pageSize(size, wide).w : 400

  const progressForDrag = (dir: 1 | -1, dx: number) => {
    if (wide) {
      // The leaf's free edge tracks the pointer: edge = spine + W·cos(πp).
      const e = clamp((dir === 1 ? 1 : -1) + dx / pageW, -1, 1)
      return Math.acos(e) / Math.PI
    }
    const k = clamp(Math.abs(dx) / (pageW * 0.85), 0, 1)
    return dir === 1 ? k : 1 - k
  }

  const onPointerDown = (e: ReactPointerEvent) => {
    suppressClick.current = false
    if (turn || e.button !== 0 || document.querySelector('dialog[open]')) return
    drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, t: e.timeStamp, active: false, lastX: e.clientX, lastT: e.timeStamp, vx: 0 }
  }

  const onPointerMove = (e: ReactPointerEvent) => {
    const d = drag.current
    if (!d || d.id !== e.pointerId) return
    const dx = e.clientX - d.x
    const dy = e.clientY - d.y
    if (!d.active) {
      if (Math.abs(dx) < 10 || Math.abs(dx) < Math.abs(dy) * 1.2) {
        if (Math.abs(dy) > 14) drag.current = null // a vertical scroll, not a turn
        return
      }
      const dir: 1 | -1 = dx < 0 ? 1 : -1
      if ((dir === 1 && atEnd) || (dir === -1 && atStart)) {
        drag.current = null
        return
      }
      d.active = true
      suppressClick.current = true
      try {
        ;(e.currentTarget as Element).setPointerCapture(e.pointerId)
      } catch {
        /* pointer already gone */
      }
      if (!animate) return // without animation a drag acts as a plain swipe
      progress.current = progressForDrag(dir, dx)
      setTurn({ fromPage: shownPage, toPage: firstPageOfView(currentView + dir, wide), dir, source: 'drag' })
      return
    }
    const dt = e.timeStamp - d.lastT
    if (dt > 0) d.vx = 0.7 * ((e.clientX - d.lastX) / dt) + 0.3 * d.vx
    d.lastX = e.clientX
    d.lastT = e.timeStamp
    if (turn?.source === 'drag') paint(progressForDrag(turn.dir, dx))
  }

  const endDrag = (e: ReactPointerEvent, cancelled: boolean) => {
    const d = drag.current
    if (!d || d.id !== e.pointerId) return
    drag.current = null
    if (!d.active) return
    const dx = e.clientX - d.x
    if (!animate) {
      if (!cancelled && Math.abs(dx) > 50) (dx < 0 ? next : prev)()
      return
    }
    const t = turn
    if (!t || t.source !== 'drag') return
    const p = progress.current
    const flick = Math.abs(d.vx) > 0.45 && Math.sign(d.vx) === -t.dir
    const turned = t.dir === 1 ? p : 1 - p
    const complete = !cancelled && (turned > 0.4 || (flick && turned > 0.05))
    const end = complete === (t.dir === 1) ? 1 : 0
    const ms = Math.max(220, TURN_MS * 0.8 * Math.abs(end - p))
    animateTo(end, ms, easeOut, () => finish(t, complete))
  }

  /* A drag that started on a photo must not also open it. */
  const onClickCapture = (e: ReactMouseEvent) => {
    if (suppressClick.current) {
      e.preventDefault()
      e.stopPropagation()
    }
    suppressClick.current = false
  }

  /* ── What sits under the turning leaf, and what is printed on its two faces. ── */

  const base = viewAt(currentView, wide)
  let under: View = base
  let leaf: { front: Slot; back: Slot; single: boolean } | null = null
  if (turn) {
    const from = viewAt(viewIndexForPage(turn.fromPage, wide), wide)
    const to = viewAt(viewIndexForPage(turn.toPage, wide), wide)
    if ('single' in from && 'single' in to) {
      under = turn.dir === 1 ? to : from
      leaf = { front: turn.dir === 1 ? from.single : to.single, back: null, single: true }
    } else if (!('single' in from) && !('single' in to)) {
      if (turn.dir === 1) {
        under = { left: from.left, right: to.right }
        leaf = { front: from.right, back: to.left, single: false }
      } else {
        under = { left: to.left, right: from.right }
        leaf = { front: to.right, back: from.left, single: false }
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

  const dims = size ? pageSize(size, wide) : null
  const bookStyle = dims ? ({ '--page-w': `${dims.w}px`, '--page-h': `${dims.h}px` } as CSSProperties) : undefined

  return (
    <div className="reader" style={bookStyle}>
      {!wide && <Bookmarks wide={wide} currentView={currentView} onGoTo={goToPage} />}

      <div
        ref={stageRef}
        className="stage"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={(e) => endDrag(e, false)}
        onPointerCancel={(e) => endDrag(e, true)}
        onClickCapture={onClickCapture}
        onDragStart={(e) => e.preventDefault()}
      >
        <div
          ref={bookRef}
          className={`book ${wide ? 'book--spread' : 'book--single'} ${turn ? 'is-turning' : ''} ${turn?.source === 'drag' ? 'is-dragging' : ''} ${animate ? '' : 'reduced'}`}
          role="region"
          aria-roledescription="book"
          aria-label="Photo journal"
        >
          <div className="book__base" key={animate ? undefined : currentView}>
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
            <div ref={leafRef} className={`leaf ${leaf.single ? 'leaf--single' : 'leaf--spread'}`} aria-hidden="true" inert>
              <div className={`leaf__face leaf__front paper ${paperClass(leaf.front)} ${leaf.single ? 'half--single' : 'half--right'}`}>
                {renderSlot(leaf.front, true)}
              </div>
              <div className={`leaf__face leaf__back paper ${paperClass(leaf.back ?? -1)} half--left`}>
                {leaf.back !== null ? renderSlot(leaf.back, true) : null}
              </div>
            </div>
          )}

          {wide && <Bookmarks wide={wide} currentView={currentView} onGoTo={goToPage} />}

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
        hint={atStart ? (wide ? 'Drag the page or press →' : 'Swipe or drag the page') : undefined}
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

/** Largest page that fits the stage, kept within a paper-like aspect ratio. */
function pageSize({ w, h }: { w: number; h: number }, wide: boolean) {
  if (wide) {
    const availW = (w - 200) / 2 // room for the bookmark tabs on the right, mirrored for balance
    const availH = h - 24
    let ph = Math.min(availH, 1000)
    let pw = Math.min(availW, ph * 0.8)
    if (pw < ph * 0.66) ph = pw / 0.66
    return { w: Math.floor(pw), h: Math.floor(ph) }
  }
  const availW = w - 16
  const availH = h - 12
  let pw = Math.min(availW, 680)
  let ph = Math.min(availH, pw / 0.5)
  if (pw > ph * 0.86) pw = ph * 0.86
  return { w: Math.floor(pw), h: Math.floor(ph) }
}

function slotsOf(v: View): Slot[] {
  return 'single' in v ? [v.single] : [v.left, v.right]
}
