import { useEffect, useRef, useState } from 'react'
import type { JournalPageData } from '../data/types.ts'
import { TOTAL_PAGES } from '../data/journal.ts'
import { Copy } from './Copy.tsx'
import { PhotoFrame } from './PhotoFrame.tsx'
import { LeafSprig } from './Ornaments.tsx'

type Props = {
  page: JournalPageData
  decorative?: boolean
  /** 'book' = fixed-size page that scrolls inside; 'flow' = reading view. */
  mode?: 'book' | 'flow'
}

const PHOTO_CLASSES: Record<JournalPageData['layout'], string[]> = {
  establishing: ['anchor', 'inset'],
  focal: ['anchor', 'support', 'support'],
  strip: ['strip-item', 'strip-item', 'strip-item'],
  'takeaway-tall': ['anchor tall', 'support'],
  'takeaway-contrast': ['pair', 'pair'],
  'takeaway-prints': ['anchor print', 'support print'],
  'closing-collage': ['anchor', 'support', 'support'],
}

export function JournalPage({ page, decorative, mode = 'book' }: Props) {
  const headingId = `${decorative ? 'leaf-' : ''}${mode}-h-${page.slug}`
  const classes = PHOTO_CLASSES[page.layout]

  // In the book a page can hold more than fits: show a cue until the reader reaches the end.
  const scrollRef = useRef<HTMLDivElement>(null)
  const [moreBelow, setMoreBelow] = useState(false)
  useEffect(() => {
    const el = scrollRef.current
    if (!el || mode !== 'book' || decorative) return
    const check = () => setMoreBelow(el.scrollHeight - el.scrollTop - el.clientHeight > 40)
    check()
    el.addEventListener('scroll', check, { passive: true })
    const ro = new ResizeObserver(check)
    ro.observe(el)
    if (el.firstElementChild) ro.observe(el.firstElementChild)
    return () => {
      el.removeEventListener('scroll', check)
      ro.disconnect()
    }
  }, [mode, decorative])
  const scrollDown = () => {
    const el = scrollRef.current
    el?.scrollBy({ top: el.clientHeight * 0.75, behavior: 'smooth' })
  }

  return (
    <article className={`jpage layout-${page.layout} jpage--${mode}`} aria-labelledby={headingId}>
      {moreBelow && (
        <button type="button" className="more-below" onClick={scrollDown}>
          {page.lesson || page.number === 1 ? 'Scroll to keep reading' : 'Scroll for my reflection'} <span aria-hidden="true">↓</span>
        </button>
      )}
      <div className="jpage__scroll" ref={scrollRef}>
        <header className="jpage__head">
          <p className="kicker">{page.kicker}</p>
          <h2 id={headingId} tabIndex={-1} data-page-heading>
            {page.title}
          </h2>
        </header>

        <div className="jpage__photos">
          {page.photos.map((photo, i) => (
            <PhotoFrame
              key={i}
              photo={photo}
              className={classes[i] ?? 'support'}
              slotLabel={`Page ${page.number}, photo ${i + 1}`}
              decorative={decorative}
              lazy={mode === 'flow'}
            />
          ))}
          {page.layout === 'takeaway-contrast' && <span className="pair-divider" aria-hidden="true" />}
        </div>

        {page.lesson && (
          <section className="takeaway" aria-label={page.lesson.label}>
            <p className="takeaway__label">{page.lesson.label}</p>
            <Copy as="h3" className="takeaway__theme" text={page.lesson.theme} />
            <dl className="takeaway__lesson">
              <div>
                <dt>From class</dt>
                <dd>
                  <Copy text={page.lesson.module} />
                </dd>
              </div>
              <div>
                <dt>The idea</dt>
                <dd>
                  <Copy text={page.lesson.concept} />
                </dd>
              </div>
            </dl>
          </section>
        )}

        <div className="jpage__prose">
          {page.lesson && <p className="prose-label">What I made of it</p>}
          {page.paragraphs.map((p, i) => (
            <Copy key={i} as="p" text={p} />
          ))}
        </div>

        {page.classLink && (
          <aside className="class-link" aria-label="Link to class">
            <p className="class-link__label">From class · {page.classLink.source}</p>
            <p>{page.classLink.note}</p>
          </aside>
        )}

        {page.fieldNote && (
          <p className="field-note">
            <LeafSprig />
            <Copy text={page.fieldNote} />
          </p>
        )}

        <footer className="jpage__foot" aria-hidden="true">
          <span>{page.section}</span>
          <span>
            {page.number} / {TOTAL_PAGES}
          </span>
        </footer>
      </div>
    </article>
  )
}
