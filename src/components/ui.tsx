import { useEffect, useRef, type ReactNode } from 'react'
import { REGIONS, type RegionKey } from '../art/regions'
import { GLYPH, GlyphIcon } from './Icon'

/**
 * Placeholders show in dev and previews, and are hidden in production builds,
 * so you can ship before every handle exists. Force them on with
 * VITE_SHOW_PLACEHOLDERS=true.
 */
export const SHOW_PLACEHOLDERS: boolean =
  import.meta.env.DEV || import.meta.env.VITE_SHOW_PLACEHOLDERS === 'true'

/** Small round map marker in a region's colour. */
export function RegionPin({ region, size = 44 }: { region: RegionKey; size?: number }) {
  const r = REGIONS[region]
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" className="shrink-0">
      <circle cx="26" cy="26" r="20" fill="var(--shadow-c)" />
      <circle cx="23" cy="23" r="20" fill={r.color} stroke="var(--ink)" strokeWidth="2.5" />
      <svg x="11" y="11" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--on-region)" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
        <path d={GLYPH[r.glyph]} />
      </svg>
    </svg>
  )
}

export function Section({ id, region, kicker, title, lead, tinted = true, children }: {
  id: string; region: RegionKey; kicker: string; title: string; lead?: string; tinted?: boolean; children: ReactNode
}) {
  const r = REGIONS[region]
  return (
    <section id={id} aria-labelledby={`${id}-h`} data-region={region}
      className="relative px-4 sm:px-8 py-16 sm:py-24 border-b-2 border-ink overflow-hidden"
      style={{ background: tinted ? r.tint : 'var(--paper)', ['--r' as string]: r.color, ['--r-ink' as string]: r.ink }}>
      <svg aria-hidden="true" className="absolute -right-24 -top-24 w-[420px] h-[420px] opacity-60 pointer-events-none" viewBox="0 0 200 200">
        {[90, 74, 58, 42, 26].map((rad, i) => (
          <path key={rad} d={`M${100 - rad} 100a${rad} ${rad * 0.82} 12 1 0 ${rad * 2} 0a${rad} ${rad * 0.82} 12 1 0 ${-rad * 2} 0`}
            fill="none" stroke={r.color} strokeOpacity={0.18 + i * 0.06} strokeWidth="1.5" />
        ))}
      </svg>
      <div ref={useReveal()} className="reveal relative mx-auto max-w-[1400px]">
        <div className="flex items-center gap-3">
          <RegionPin region={region} />
          <p className="hand text-[26px] leading-none -rotate-1 origin-left" style={{ color: r.ink }}>{kicker}</p>
        </div>
        <h2 id={`${id}-h`} className="mt-4 text-[34px] sm:text-[52px] font-extrabold">{title}</h2>
        {lead && <p className="mt-4 max-w-[60ch] text-[17px] text-ink/75">{lead}</p>}
        <div className="mt-10">{children}</div>
      </div>
    </section>
  )
}

export function PlaceholderTag({ children = 'Placeholder' }: { children?: ReactNode }) {
  return <span className="ph-tag">{children}</span>
}

/** Adds .in once the element scrolls into view. CSS does the motion (and skips it under reduced motion). */
function useReveal<T extends HTMLElement = HTMLDivElement>() {
  const ref = useRef<T>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!('IntersectionObserver' in window)) { el.classList.add('in'); return }
    const io = new IntersectionObserver(([e]) => {
      if (e?.isIntersecting) { el.classList.add('in'); io.disconnect() }
    }, { rootMargin: '0px 0px -60px 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return ref
}

/** Shown in production when a section has nothing real in it yet, so map pins never lead nowhere. */
export function ComingSoon({ what }: { what: string }) {
  return (
    <div className="sticker inline-flex flex-wrap items-center gap-4 bg-card px-6 py-5">
      <span className="hand text-[28px]">{what}.</span>
      <a href="#links" className="btn">Follow along <GlyphIcon name="hub" size={18} /></a>
    </div>
  )
}

