import { useEffect, useRef, type ReactNode } from 'react'

/**
 * Placeholders show in dev and previews, and are hidden in production builds,
 * so you can ship before every handle exists. Force them on with
 * VITE_SHOW_PLACEHOLDERS=true.
 */
export const SHOW_PLACEHOLDERS: boolean =
  import.meta.env.DEV || import.meta.env.VITE_SHOW_PLACEHOLDERS === 'true'

export function Section({ id, title, lead, band, children }: {
  id: string; title: string; lead?: string; band?: 'honey' | 'night'; children: ReactNode
}) {
  const bg = band === 'honey' ? 'bg-honey-soft' : band === 'night' ? 'bg-night text-night-ink' : ''
  return (
    <section id={id} aria-labelledby={`${id}-h`} className={`${bg} px-4 sm:px-6 py-16 sm:py-24`}>
      <div ref={useReveal()} className="reveal mx-auto max-w-[1180px]">
        <h2 id={`${id}-h`} className="text-[32px] sm:text-[44px] font-bold">{title}</h2>
        {lead && <p className={`mt-3 max-w-[62ch] text-[17px] ${band === 'night' ? 'text-night-ink/80' : 'text-muted'}`}>{lead}</p>}
        <div className="mt-10">{children}</div>
      </div>
    </section>
  )
}

export function PlaceholderTag({ children = 'Placeholder' }: { children?: ReactNode }) {
  return <span className="ph-tag">{children}</span>
}

export const card = 'rounded-2xl border border-line bg-card p-5 sm:p-6'

/** Adds .in once the element scrolls into view. CSS does the motion (and skips it under reduced motion). */
function useReveal<T extends HTMLElement = HTMLDivElement>() {
  const ref = useRef<T>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!('IntersectionObserver' in window)) { el.classList.add('in'); return }
    const io = new IntersectionObserver(([e]) => {
      if (e?.isIntersecting) { el.classList.add('in'); io.disconnect() }
    }, { rootMargin: '0px 0px -80px 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return ref
}
