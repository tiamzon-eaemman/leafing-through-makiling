import { pages } from '../data/journal.ts'
import { CoverPage } from './CoverPage.tsx'
import { JournalPage } from './JournalPage.tsx'

/** All eight pages in one scrolling column: same content and order as the book, no animation. */
export function ReadingView({ onOpenSources }: { onOpenSources: () => void }) {
  return (
    <div className="reading">
      <div className="reading__cover paper is-cover">
        <CoverPage />
      </div>
      {pages.map((p) => (
        <div key={p.slug} id={`read-${p.slug}`} className="reading__page paper is-page">
          <JournalPage page={p} mode="flow" onOpenSources={onOpenSources} />
        </div>
      ))}
    </div>
  )
}
