/** Small botanical line drawings. Generic foliage, not any identified species. */

export function LeafSprig({ className = 'sprig' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 24" aria-hidden="true" focusable="false">
      <path d="M2 20C12 18 24 12 38 4" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M12 17c-1-5 2-9 7-10-1 5-3 8-7 10zM22 12c0-5 3-8 8-8-1 4-4 7-8 8zM18 15c4 1 8 3 9 7-4 0-8-2-9-7z" fill="currentColor" opacity=".55" />
    </svg>
  )
}

export function FernCorner({ className = '' }: { className?: string }) {
  return (
    <svg className={`fern ${className}`} viewBox="0 0 120 120" aria-hidden="true" focusable="false">
      <path d="M8 112C30 80 58 50 112 8" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      {Array.from({ length: 9 }, (_, i) => {
        const t = 0.12 + i * 0.095
        const x = 8 + (112 - 8) * t
        const y = 112 - (112 - 8) * t - Math.sin(t * Math.PI) * 6
        const len = 22 - i * 1.8
        return (
          <g key={i} transform={`translate(${x} ${y}) rotate(-42)`}>
            <path d={`M0 0 q ${len / 2} ${-len / 3} ${len} 0 q ${-len / 2} ${len / 4} ${-len} 0z`} fill="currentColor" opacity=".5" />
            <path d={`M0 0 q ${-len / 3} ${len / 2} 0 ${len} q ${len / 5} ${-len / 2} 0 ${-len}z`} fill="currentColor" opacity=".35" />
          </g>
        )
      })}
    </svg>
  )
}
