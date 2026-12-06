import { forwardRef } from 'react'
import { credits, sources } from '../data/journal.ts'
import { Copy } from './Copy.tsx'

export const SourcesDialog = forwardRef<HTMLDialogElement, { onClose: () => void }>(function SourcesDialog({ onClose }, ref) {
  return (
    <dialog ref={ref} className="sources" aria-labelledby="sources-title" onClose={onClose}>
      <h2 id="sources-title">Sources &amp; Credits</h2>
      <h3>Course sources</h3>
      <dl>
        {sources.map((s) => (
          <div key={s.label}>
            <dt>{s.label}</dt>
            <dd>
              <Copy text={s.detail} />
            </dd>
          </div>
        ))}
      </dl>
      <h3>Credits</h3>
      <dl>
        {credits.map((c) => (
          <div key={c.label}>
            <dt>{c.label}</dt>
            <dd>
              <Copy text={c.detail} />
            </dd>
          </div>
        ))}
      </dl>
      <p className="sources__note">
        Course ideas are paraphrased from HUME 100 materials. Module files are not reproduced here.
      </p>
      <form method="dialog">
        <button className="ghost-button" autoFocus>
          Close
        </button>
      </form>
    </dialog>
  )
})
