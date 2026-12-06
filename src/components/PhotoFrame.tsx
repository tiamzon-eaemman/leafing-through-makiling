import type { Photo } from '../data/types.ts'
import { Copy, plain } from './Copy.tsx'
import { useLightbox } from './PhotoLightbox.tsx'

export const PHOTO_WIDTHS = [640, 1280, 1920] as const
export const photoSrc = (file: string, w: number) => `/photos/${file}-${w}.webp`

type Props = {
  photo: Photo
  className?: string
  /** Shown on the empty frame while the photo is still to be chosen. */
  slotLabel?: string
  sizes?: string
  /** Copies inside the turning leaf are decorative: no buttons. */
  decorative?: boolean
  /** Lazy-load only in the long reading view; in the book only two pages exist at once. */
  lazy?: boolean
}

export function PhotoFrame({ photo, className = '', slotLabel, sizes = '(min-width: 960px) 22vw, 60vw', decorative, lazy = false }: Props) {
  const openLightbox = useLightbox()
  const ratio = photo.frame
    ? `${photo.frame[0]} / ${photo.frame[1]}`
    : photo.width && photo.height
      ? `${photo.width} / ${photo.height}`
      : '4 / 3'

  const image = photo.file ? (
    <img
      src={photoSrc(photo.file, 1280)}
      srcSet={PHOTO_WIDTHS.map((w) => `${photoSrc(photo.file!, w)} ${w}w`).join(', ')}
      sizes={sizes}
      alt={plain(photo.alt)}
      width={photo.width}
      height={photo.height}
      loading={lazy ? 'lazy' : 'eager'}
      decoding="async"
      style={{ objectPosition: photo.focal }}
      draggable={false}
    />
  ) : (
    <div className="photo__empty" role="img" aria-label={`Photo to be added: ${slotLabel ?? 'MBG photo'}`}>
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path d="M24 40c0-11 3-20 12-28-11 1-18 9-18 20 0 3 1 6 2 8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
      <span>{slotLabel ?? 'Photo to be added'}</span>
    </div>
  )

  return (
    <figure className={`photo ${className}`}>
      <div className="photo__mat" style={{ aspectRatio: ratio }}>
        {photo.file && !decorative ? (
          <button
            type="button"
            className="photo__open"
            aria-label={`Enlarge photo${plain(photo.alt) ? `: ${plain(photo.alt)}` : ''}`}
            onClick={(e) => openLightbox(photo, e.currentTarget)}
          >
            {image}
          </button>
        ) : (
          image
        )}
      </div>
      <figcaption className="photo__caption">
        <Copy text={photo.caption} />
        {photo.credit && <span className="credit"> · {photo.credit}</span>}
      </figcaption>
    </figure>
  )
}
