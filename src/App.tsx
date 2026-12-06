import { useCallback, useRef, useState } from 'react'
import { JournalBook } from './components/JournalBook.tsx'
import { LightboxProvider } from './components/PhotoLightbox.tsx'
import { ReadingView } from './components/ReadingView.tsx'
import { SourcesDialog } from './components/SourcesDialog.tsx'
import { LeafSprig } from './components/Ornaments.tsx'

type Mode = 'book' | 'read'
const STORAGE_KEY = 'ltm-view'

export default function App() {
  const [mode, setMode] = useState<Mode>(() => (localStorage.getItem(STORAGE_KEY) === 'read' ? 'read' : 'book'))
  const sourcesRef = useRef<HTMLDialogElement>(null)
  const sourcesTrigger = useRef<HTMLElement | null>(null)

  const openSources = useCallback(() => {
    sourcesTrigger.current = document.activeElement as HTMLElement | null
    sourcesRef.current?.showModal()
  }, [])

  const switchMode = (next: Mode) => {
    setMode(next)
    localStorage.setItem(STORAGE_KEY, next)
  }

  return (
    <LightboxProvider>
      <a className="skip-link" href="#journal">
        Skip to the journal
      </a>
      <header className="site-header">
        <p className="site-title">
          <LeafSprig />
          <span>Leafing Through Makiling</span>
        </p>
        <div className="view-toggle" role="group" aria-label="How to read">
          <button type="button" aria-pressed={mode === 'book'} onClick={() => switchMode('book')}>
            Book
          </button>
          <button type="button" aria-pressed={mode === 'read'} onClick={() => switchMode('read')}>
            Reading view
          </button>
        </div>
      </header>

      <main id="journal" tabIndex={-1}>
        {mode === 'book' ? <JournalBook onOpenSources={openSources} /> : <ReadingView onOpenSources={openSources} />}
      </main>

      <footer className="site-footer">
        <p>
          A HUME 100 photo journal · University of the Philippines Los Baños ·{' '}
          <button type="button" className="text-button" onClick={openSources}>
            Sources &amp; Credits
          </button>
        </p>
      </footer>

      <SourcesDialog ref={sourcesRef} onClose={() => sourcesTrigger.current?.focus()} />
    </LightboxProvider>
  )
}
