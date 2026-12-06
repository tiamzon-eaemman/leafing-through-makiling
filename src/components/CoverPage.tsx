import { cover } from '../data/journal.ts'
import { Copy } from './Copy.tsx'
import { FernCorner } from './Ornaments.tsx'
import { PhotoFrame } from './PhotoFrame.tsx'

/**
 * The cover is laid out in three bands (title, photo, byline) sized from the cover itself,
 * so it never scrolls. Opening the journal is the primary button under the book.
 */
export function CoverPage({ decorative }: { decorative?: boolean }) {
  return (
    <article className="cover" aria-labelledby={decorative ? undefined : 'cover-title'}>
      <FernCorner className="fern--tl" />
      <FernCorner className="fern--br" />
      <div className="cover__inner">
        <div className="cover__head">
          <p className="cover__course">{cover.course}</p>
          <h1 id={decorative ? undefined : 'cover-title'} className="cover__title" tabIndex={-1} data-page-heading>
            <span>Leafing</span> <span className="cover__through">Through</span> <span>Makiling</span>
          </h1>
          <span className="cover__rule" aria-hidden="true" />
          <p className="cover__subtitle">{cover.subtitle}</p>
        </div>

        <PhotoFrame photo={cover.photo} className="cover__photo" slotLabel="Cover photo" decorative={decorative} sizes="(min-width: 960px) 24vw, 60vw" />

        <div className="cover__foot">
          <p className="cover__tagline">{cover.tagline}</p>
          <Copy as="p" className="cover__author" text={cover.authors} />
          <p className="cover__meta">
            <span className="nowrap">{cover.institution}</span> · <Copy className="nowrap" text={cover.date} />
          </p>
        </div>
      </div>
    </article>
  )
}

export function BackEndpaper({ onBackToCover, decorative }: { onBackToCover?: () => void; decorative?: boolean }) {
  return (
    <div className="endpaper">
      <FernCorner className="fern--tl" />
      <div className="endpaper__inner">
        <p className="endpaper__title">Leafing Through Makiling</p>
        <p className="endpaper__tag">{cover.tagline}</p>
        {onBackToCover && !decorative && (
          <button type="button" className="ghost-button" onClick={onBackToCover}>
            ← Back to cover
          </button>
        )}
      </div>
    </div>
  )
}
