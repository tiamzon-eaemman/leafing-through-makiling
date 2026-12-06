import type { Text } from '../data/types.ts'
import { isPending } from '../data/types.ts'

/** Renders finished copy as-is, and a pending item as a visible "to write" note. */
export function Copy({ text, as: Tag = 'span', className }: { text: Text; as?: 'span' | 'p' | 'h3'; className?: string }) {
  if (isPending(text)) {
    return (
      <Tag className={`pending ${className ?? ''}`}>
        <span className="pending__tag">To write</span> {text.pending}
      </Tag>
    )
  }
  return <Tag className={className}>{text}</Tag>
}

/** Plain-string version, e.g. for alt attributes. */
export const plain = (text: Text): string => (isPending(text) ? '' : text)
