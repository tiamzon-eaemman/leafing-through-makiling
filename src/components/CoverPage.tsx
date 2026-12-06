import { cover } from '../data/journal.ts'
import { Copy } from './Copy.tsx'
import { FernCorner } from './Ornaments.tsx'
import { PhotoFrame } from './PhotoFrame.tsx'

export function CoverPage({ onOpen, decorative }: { onOpen?: () => void; decorative?: boolean }) {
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
        <p className="cover__subtitle">{cover.subtitle}</p>
        </div>
        <PhotoFrame photo={cover.photo} className="cover__photo" slotLabel="Cover photo" decorative={decorative} sizes="(min-width: 960px) 26vw, 70vw" />
        <div className="cover__foot">
        <p className="cover__tagline">{cover.tagline}</p>
        <div className="cover__meta">
          <Copy as="p" className="cover__author" text={cover.authors} />
          <p>{cover.institution}</p>
          <Copy as="p" text={cover.date} />
        </div>
        {onOpen && !decorative && (
          <button type="button" className="cover__open" onClick={onOpen}>
            Open the journal
            <span className="cover__open-arrow" aria-hidden="true">
              →
            </span>
          </button>
        )}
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
