import { GLYPH, type Glyph } from './Icon'
import { SITE } from '../data/site'

const R = 58 // hex radius
const STEP = Math.sqrt(3) * R // centre-to-centre distance for pointy-top hexes

const corners = (r: number) =>
  Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 180) * (60 * i - 90)
    return `${(r * Math.cos(a)).toFixed(1)},${(r * Math.sin(a)).toFixed(1)}`
  }).join(' ')

const at = (deg: number, dist = STEP) => {
  const a = (Math.PI / 180) * deg
  return { x: dist * Math.cos(a), y: dist * Math.sin(a) }
}

export interface HiveCell { href: string; label: string; glyph: Glyph }

/** The hero picture: the "sorted hive". Every outer cell jumps to its section. */
export function Hive({ cells }: { cells: HiveCell[] }) {
  const ring = cells.slice(0, 6)
  const deco = [at(30, STEP * 1.75), at(150, STEP * 1.75), at(270, STEP * 2), at(-30, STEP * 2), at(90, STEP * 2)]
  return (
    <svg viewBox="-215 -215 430 430" className="w-full h-auto max-w-[520px] mx-auto"
      role="group" aria-label="Sections of this site">
      {deco.map((p, i) => (
        <polygon key={i} points={corners(R * 0.9)} transform={`translate(${p.x} ${p.y})`}
          fill="none" stroke="var(--honey)" strokeOpacity={0.35} strokeWidth={2} />
      ))}
      {ring.map((c, i) => {
        const p = at(60 * i)
        return (
          <a key={c.href} href={c.href} className="hex" aria-label={c.label}>
            <g transform={`translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`}>
              <polygon points={corners(R * 0.94)} fill={i % 2 ? '#f2b33d' : '#f6c463'} />
              <svg x={-15} y={-27} width={30} height={30} viewBox="0 0 24 24" fill="none"
                stroke="#0e3b3c" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d={GLYPH[c.glyph]} />
              </svg>
              <text y={22} textAnchor="middle" fill="#0e3b3c"
                style={{ font: '600 13px var(--body)' }}>{c.label}</text>
            </g>
          </a>
        )
      })}
      <g>
        <polygon points={corners(R * 0.94)} fill="#0b2e2f" stroke="#f2b33d" strokeWidth={3} />
        {SITE.avatar ? (
          <>
            <clipPath id="hexclip"><polygon points={corners(R * 0.86)} /></clipPath>
            <image href={SITE.avatar} x={-R} y={-R} width={R * 2} height={R * 2}
              clipPath="url(#hexclip)" preserveAspectRatio="xMidYMid slice">
              <title>{SITE.name}</title>
            </image>
          </>
        ) : (
          <text y={14} textAnchor="middle" fill="#f2b33d" style={{ font: '700 42px var(--display)' }}>
            {SITE.name.charAt(0)}
          </text>
        )}
      </g>
    </svg>
  )
}
