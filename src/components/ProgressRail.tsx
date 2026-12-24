import { useEffect, useState } from 'react'
import { REGIONS, type RegionKey } from '../art/regions'

const STOPS: { id: string; region: RegionKey }[] = [
  { id: 'gaming', region: 'gaming' }, { id: 'streams', region: 'streams' }, { id: 'vlogs', region: 'vlogs' },
  { id: 'trails', region: 'trails' }, { id: 'wins', region: 'wins' }, { id: 'blog', region: 'blog' }, { id: 'links', region: 'links' },
]

/** Desktop-only side trail: one dot per stop, the player marker sits on the section you're reading. */
export function ProgressRail() {
  const [active, setActive] = useState<string | null>(null)
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(entries => {
      for (const e of entries) if (e.isIntersecting) setActive(e.target.id)
    }, { rootMargin: '-45% 0px -50% 0px' })
    for (const s of STOPS) { const el = document.getElementById(s.id); if (el) io.observe(el) }
    return () => io.disconnect()
  }, [])
  const idx = STOPS.findIndex(s => s.id === active)
  return (
    <nav aria-label="Trail progress" className="hidden 2xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-10 flex-col items-center">
      <span aria-hidden="true" className="absolute top-3 bottom-3 left-1/2 -translate-x-1/2 border-l-[3px] border-dotted border-ink/40" />
      <span aria-hidden="true" className="absolute top-3 left-1/2 -translate-x-1/2 border-l-[3px] border-dotted border-signal transition-[height] duration-300"
        style={{ height: idx < 0 ? 0 : `calc(${(idx / (STOPS.length - 1)) * 100}% - 12px)` }} />
      {STOPS.map((s, i) => {
        const r = REGIONS[s.region]
        const on = s.id === active
        return (
          <a key={s.id} href={`#${s.id}`} aria-label={r.name} aria-current={on ? 'location' : undefined}
            className="group relative grid place-items-center h-11 w-11 my-1">
            <span className="block rounded-full border-2 border-ink transition-transform"
              style={{ width: on ? 22 : 14, height: on ? 22 : 14, background: i <= idx ? r.color : 'var(--paper)' }} />
            <span className={`hand absolute right-12 whitespace-nowrap rounded-md border-2 border-ink bg-paper px-2 text-[19px] ${on ? 'opacity-100' : 'opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100'}`}>
              {r.name}
            </span>
          </a>
        )
      })}
    </nav>
  )
}
