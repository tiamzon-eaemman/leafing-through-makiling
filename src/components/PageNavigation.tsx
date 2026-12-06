import { chapters, viewIndexForPage } from './bookModel.ts'

type Props = {
  wide: boolean
  currentView: number
  label: string
  hint?: string
  atStart: boolean
  atEnd: boolean
  onPrev: () => void
  onNext: () => void
  onGoTo: (page: number) => void
}

export function Bookmarks({ wide, currentView, onGoTo }: Pick<Props, 'wide' | 'currentView' | 'onGoTo'>) {
  // The active bookmark is the latest chapter that starts on or before the current view.
  const active = chapters.filter((c) => viewIndexForPage(c.page, wide) <= currentView).at(-1)?.label
  return (
    <nav className="bookmarks" aria-label="Chapters">
      <ul>
        {chapters.map((c) => (
          <li key={c.label}>
            <button
              type="button"
              className="bookmark"
              aria-current={active === c.label ? 'true' : undefined}
              onClick={() => onGoTo(c.page)}
            >
              {c.label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export function PageControls({ label, hint, atStart, atEnd, onPrev, onNext, onGoTo }: Omit<Props, 'wide' | 'currentView'>) {
  return (
    <div className="controls" role="group" aria-label="Page controls">
      <button type="button" className="control" onClick={onPrev} disabled={atStart}>
        <span aria-hidden="true">←</span> Previous
      </button>
      <p className="indicator" aria-hidden="true">
        <span className="indicator__label">{label}</span>
        {hint && <span className="indicator__hint">{hint}</span>}
      </p>
      {atEnd ? (
        <button type="button" className="control control--primary" onClick={() => onGoTo(0)}>
          Back to cover
        </button>
      ) : (
        <button type="button" className="control control--primary" onClick={onNext}>
          {atStart ? 'Open the journal' : 'Next'} <span aria-hidden="true">→</span>
        </button>
      )}
    </div>
  )
}
