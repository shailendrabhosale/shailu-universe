import { line, curveCatmullRom } from 'd3-shape'
import { GLYPH, type Glyph } from '../components/Icon'

const stroke = { fill: 'none', stroke: 'var(--ink)', strokeWidth: 2.5, strokeLinecap: 'round', strokeLinejoin: 'round' } as const

/** Hand-drawn game controller floating over a tiny world. Decorative, no hardware details. */
export function Controller() {
  return (
    <svg viewBox="0 0 640 400" className="w-full h-auto" aria-hidden="true">
      <ellipse cx="320" cy="350" rx="220" ry="26" fill="var(--shadow-soft)" className="float-shadow" />
      <g className="float">
        <path d="M150 140c40-40 120-30 170-30s130-10 170 30c40 40 60 150 40 190-18 36-70 34-96-2l-30-40H236l-30 40c-26 36-78 38-96 2-20-40 0-150 40-190z"
          {...stroke} fill="var(--card)" />
        <path d="M150 140c40-40 120-30 170-30s130-10 170 30" fill="none" stroke="var(--gaming)" strokeWidth="10" strokeLinecap="round" opacity=".9" />
        <rect x="196" y="176" width="26" height="78" rx="6" fill="var(--ink)" />
        <rect x="170" y="202" width="78" height="26" rx="6" fill="var(--ink)" />
        <circle cx="426" cy="186" r="15" fill="var(--streams)" stroke="var(--ink)" strokeWidth="2.5" />
        <circle cx="458" cy="216" r="15" fill="var(--wins)" stroke="var(--ink)" strokeWidth="2.5" />
        <circle cx="394" cy="216" r="15" fill="var(--vlogs)" stroke="var(--ink)" strokeWidth="2.5" />
        <circle cx="426" cy="246" r="15" fill="var(--trails)" stroke="var(--ink)" strokeWidth="2.5" />
        <circle cx="270" cy="270" r="24" fill="var(--gaming-tint)" stroke="var(--ink)" strokeWidth="2.5" />
        <circle cx="370" cy="270" r="24" fill="var(--gaming-tint)" stroke="var(--ink)" strokeWidth="2.5" />
        <rect x="296" y="182" width="48" height="12" rx="6" fill="var(--links)" stroke="var(--ink)" strokeWidth="2" />
      </g>
      <g className="hand" fontSize="26" fill="var(--gaming-ink)">
        <text x="40" y="70">press start</text>
        <text x="470" y="70">one more round</text>
      </g>
      <path d="M70 80c10 30 40 50 90 66" fill="none" stroke="var(--gaming)" strokeWidth="2" strokeDasharray="2 7" strokeLinecap="round" />
      <path d="M560 82c-8 26-30 44-66 58" fill="none" stroke="var(--gaming)" strokeWidth="2" strokeDasharray="2 7" strokeLinecap="round" />
    </svg>
  )
}

/** Sketched elevation profile: one peak per trail. Decorative, not to scale. */
export function Profile({ count }: { count: number }) {
  const n = Math.max(count, 2)
  const heights = [150, 104, 182, 126, 166, 92]
  const pts: [number, number][] = [[0, 230]]
  for (let i = 0; i < n; i++) {
    const x = ((i + 0.5) * 1000) / n
    pts.push([x - 500 / n + 30, 210 - (i % 2) * 20])
    pts.push([x, 240 - heights[i % heights.length]!])
  }
  pts.push([1000, 220])
  const d = line().curve(curveCatmullRom.alpha(0.5))(pts) ?? ''
  return (
    <svg viewBox="0 0 1000 260" preserveAspectRatio="none" className="w-full h-[150px] sm:h-[220px]" aria-hidden="true">
      <defs>
        <linearGradient id="elev" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="var(--b5)" /><stop offset=".35" stopColor="var(--b6)" /><stop offset=".55" stopColor="var(--b7)" />
          <stop offset=".75" stopColor="var(--b8)" /><stop offset="1" stopColor="var(--b10)" />
        </linearGradient>
      </defs>
      <rect width="1000" height="260" fill="var(--sky)" />
      <path d={`${d} L1000 260 L0 260 Z`} fill="url(#elev)" />
      <path d={d} fill="none" stroke="var(--ink)" strokeWidth="3" vectorEffect="non-scaling-stroke" />
      {Array.from({ length: n }, (_, i) => {
        const x = ((i + 0.5) * 1000) / n
        const y = 240 - heights[i % heights.length]!
        return (
          <g key={i}>
            <line x1={x} y1={y} x2={x} y2={y - 46} stroke="var(--ink)" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
            <path d={`M${x} ${y - 46}h30l-8 9 8 9h-30z`} fill="var(--signal)" stroke="var(--ink)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
          </g>
        )
      })}
    </svg>
  )
}

const KIND_FILL = { tech: 'var(--gaming)', creator: 'var(--streams)', sport: 'var(--trails)', outdoors: 'var(--trails)' } as const
const KIND_GLYPH: Record<keyof typeof KIND_FILL, Glyph> = { tech: 'hub', creator: 'live', sport: 'trophy', outdoors: 'peak' }

/** Medal badge for a milestone. Dashed and grey when it's a placeholder. */
export function Badge({ kind, placeholder }: { kind: keyof typeof KIND_FILL; placeholder?: boolean }) {
  const teeth = Array.from({ length: 28 }, (_, i) => {
    const a = (i / 28) * Math.PI * 2
    const r = i % 2 ? 40 : 46
    return `${(60 + r * Math.cos(a)).toFixed(1)},${(56 + r * Math.sin(a)).toFixed(1)}`
  }).join(' ')
  const fill = placeholder ? 'var(--card)' : KIND_FILL[kind]
  return (
    <svg viewBox="0 0 120 130" className="w-[92px] h-auto shrink-0" aria-hidden="true">
      <path d="M40 88 30 126l16-8 10 12 8-40M80 88l10 38-16-8-10 12-8-40" fill={placeholder ? 'var(--card)' : 'var(--wins)'}
        stroke="var(--ink)" strokeWidth="2.5" strokeLinejoin="round" strokeDasharray={placeholder ? '5 5' : undefined} />
      <polygon points={teeth} fill={fill} stroke="var(--ink)" strokeWidth="2.5" strokeLinejoin="round" strokeDasharray={placeholder ? '5 5' : undefined} />
      <circle cx="60" cy="56" r="27" fill="var(--card)" stroke="var(--ink)" strokeWidth="2.5" strokeDasharray={placeholder ? '5 5' : undefined} />
      <svg x="44" y="40" width="32" height="32" viewBox="0 0 24 24" {...stroke} strokeWidth={1.9}
        stroke={placeholder ? 'var(--muted)' : 'var(--ink)'}>
        <path d={GLYPH[KIND_GLYPH[kind]]} />
      </svg>
    </svg>
  )
}
