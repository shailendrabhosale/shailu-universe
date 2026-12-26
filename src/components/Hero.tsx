import { useEffect, useRef } from 'react'
import { SITE, PLATFORMS, type Platform } from '../data/site'
import { Topo } from '../art/Topo'
import { WorldMap } from '../art/WorldMap'
import { BrandIcon, GlyphIcon } from './Icon'
import { SHOW_PLACEHOLDERS } from './ui'

/** Cloud = a few soft overlapping puffs. Sizes are in % of the cloud box. */
const PUFFS = [[0, 30, 46], [26, 6, 54], [52, 22, 46], [74, 34, 34], [16, 44, 40], [44, 46, 42]] as const
function Cloud({ className, style }: { className: string; style?: React.CSSProperties }) {
  return (
    <div className={className} style={style} aria-hidden="true">
      {PUFFS.map(([x, y, s], i) => (
        <span key={i} style={{ left: `${x}%`, top: `${y}%`, width: `${s}%`, aspectRatio: '1' }} />
      ))}
    </div>
  )
}

const CLOUDS = [
  { top: '14%', w: 'min(36vw, 460px)', dur: 70, delay: -12 },
  { top: '46%', w: 'min(28vw, 360px)', dur: 95, delay: -60 },
  { top: '70%', w: 'min(42vw, 520px)', dur: 82, delay: -35 },
  { top: '2%', w: 'min(24vw, 300px)', dur: 110, delay: -88 },
]

function PlatformButton({ p, strong }: { p: Platform; strong?: boolean }) {
  if (!p.url) return <span className="btn btn-ghost bg-paper/80"><BrandIcon name={p.icon} size={18} /> Add {p.label} link</span>
  return (
    <a href={p.url} target="_blank" rel="noopener noreferrer me" className={`btn ${strong ? 'btn-signal' : ''}`}>
      <BrandIcon name={p.icon} size={18} /> {p.label}
    </a>
  )
}

/** Terminal mode only (CSS shows it): range rings, bearings and a sweeping beam over the contours. */
function Radar() {
  const rings = [110, 220, 330, 440, 550, 660, 770]
  const ticks = Array.from({ length: 72 }, (_, i) => i * 5)
  return (
    <div className="layer radar" aria-hidden="true">
      <svg viewBox="-800 -800 1600 1600">
        <g fill="none" stroke="rgba(198,255,61,.32)" strokeWidth="1.2" vectorEffect="non-scaling-stroke">
          {rings.map(r => <circle key={r} r={r} strokeDasharray={r % 220 ? '3 7' : undefined} />)}
          <path d="M-800 0H800M0-800V800" />
          <path d="M-566-566 566 566M-566 566 566-566" strokeDasharray="2 10" opacity=".6" />
        </g>
        <g stroke="rgba(198,255,61,.5)" strokeWidth="1.2">
          {ticks.map(a => {
            const t = (a * Math.PI) / 180, r0 = a % 30 ? 545 : 528
            return <line key={a} x1={Math.sin(t) * r0} y1={-Math.cos(t) * r0} x2={Math.sin(t) * 550} y2={-Math.cos(t) * 550} />
          })}
        </g>
        <g fill="rgba(198,255,61,.65)" fontFamily="var(--mono)" fontSize="15" textAnchor="middle">
          {ticks.filter(a => a % 30 === 0).map(a => {
            const t = (a * Math.PI) / 180
            return <text key={a} x={Math.sin(t) * 508} y={-Math.cos(t) * 508 + 5}>{String(a).padStart(3, '0')}</text>
          })}
          {[220, 440, 660].map((r, i) => <text key={r} className="radar-km" x={8} y={-r + 20} textAnchor="start">{(i + 1) * 5}km</text>)}
        </g>
      </svg>
      <div className="sweep" />
    </div>
  )
}

/**
 * Full-screen landing: the world seen from above. Layers (back to front):
 * terrain, cloud shadows, route map, floating headline, clouds.
 * Pointer and scroll move the layers at different speeds for depth; all motion
 * stops under prefers-reduced-motion.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const primary = PLATFORMS.filter(p => p.primary && (SHOW_PLACEHOLDERS || p.url))

  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    let px = 0, py = 0, sy = 0
    const paint = () => {
      raf = 0
      el.style.setProperty('--px', px.toFixed(3))
      el.style.setProperty('--py', py.toFixed(3))
      el.style.setProperty('--sy', sy.toFixed(1))
    }
    const queue = () => { if (!raf) raf = requestAnimationFrame(paint) }
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      px = ((e.clientX - r.left) / r.width) * 2 - 1
      py = ((e.clientY - r.top) / r.height) * 2 - 1
      queue()
    }
    const onScroll = () => { sy = Math.min(window.scrollY, 1200); queue() }
    el.addEventListener('pointermove', onMove)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => { el.removeEventListener('pointermove', onMove); window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf) }
  }, [])

  const words = SITE.headline.split(' ')

  return (
    <section id="top" ref={ref} className="hero relative overflow-hidden border-b-2 border-ink">
      <div className="layer terrain"><Topo className="h-full w-full" /></div>
      <div className="layer moon" />
      <Radar />
      <div className="layer cloud-shadows">
        {CLOUDS.map((c, i) => (
          <Cloud key={i} className="cloud shadow" style={{ top: `calc(${c.top} + 70px)`, width: c.w, animationDuration: `${c.dur}s`, animationDelay: `${c.delay}s` }} />
        ))}
      </div>

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-8 pt-24 pb-16 md:pt-28 min-h-[100svh] grid gap-4 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] items-center">
        <div className="layer-text relative z-20">
          <p className="hand text-[28px] sm:text-[34px] leading-none text-ink halo-text -rotate-2 origin-left">hey, I'm {SITE.name}</p>
          <h1 className="headline mt-4" aria-label={SITE.headline}>
            {words.map((w, i) => (
              <span key={i} className="word" style={{ animationDelay: `${0.15 + i * 0.09}s, ${1.2 + i * 0.3}s` }} aria-hidden="true">{w}</span>
            ))}
          </h1>
          <p className="mt-6 max-w-[44ch] text-[17px] sm:text-[19px] font-semibold text-ink halo-text">{SITE.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {primary.map((p, i) => <PlatformButton key={p.id} p={p} strong={i === 0} />)}
            <a href="#links" className="btn">All links <GlyphIcon name="hub" size={18} /></a>
          </div>
        </div>
        <div className="layer-map relative z-10 md:-mr-6"><WorldMap /></div>
      </div>

      <div className="layer clouds">
        {CLOUDS.map((c, i) => (
          <Cloud key={i} className="cloud" style={{ top: c.top, width: c.w, animationDuration: `${c.dur}s`, animationDelay: `${c.delay}s` }} />
        ))}
      </div>

      <a href="#main" className="scroll-cue hand halo-text absolute z-20 left-1/2 -translate-x-1/2 bottom-4 text-[22px] no-underline text-ink">
        scroll to explore <span aria-hidden="true">↓</span>
      </a>
    </section>
  )
}
