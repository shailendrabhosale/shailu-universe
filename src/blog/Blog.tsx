import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { POSTS, type Grade, type Post, type Block } from '../data/blog'
import { REGIONS } from '../art/regions'
import { Topo } from '../art/Topo'
import { Section, PlaceholderTag, SHOW_PLACEHOLDERS, ComingSoon } from '../components/ui'
import { Blocks } from './Blocks'
import { plain } from './inline'

const posts = POSTS.filter(p => SHOW_PLACEHOLDERS || !p.placeholder)
  .sort((a, b) => (b.date ?? '').localeCompare(a.date ?? ''))

const blockText = (b: Block): string => {
  switch (b.type) {
    case 'p': case 'h': case 'callout': return b.text
    case 'code': return b.code
    case 'quiz': return [b.question, ...b.options, b.explain].join(' ')
    case 'reveal': return `${b.prompt} ${b.answer}`
    case 'steps': return b.steps.map(s => `${s.title} ${s.text}`).join(' ')
    case 'flip': return b.cards.map(c => `${c.front} ${c.back}`).join(' ')
    case 'widget': return ''
  }
}
export const minutes = (p: Post) => Math.max(1, Math.round(p.blocks.map(blockText).join(' ').split(/\s+/).length / 200))
const seedOf = (s: string) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7) % 997
const fmt = (iso: string | null) => {
  if (!iso) return 'Draft'
  const [y, m, d] = iso.split('-').map(Number)
  return new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(y!, (m ?? 1) - 1, d ?? 1))
}

/** Trail-sign difficulty marks: green circle, blue square, black diamond. */
export function GradeMark({ grade }: { grade: Grade }) {
  const label = { easy: 'Easy read', moderate: 'Moderate read', hard: 'Hard read' }[grade]
  return (
    <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold">
      <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
        {grade === 'easy' && <circle cx="8" cy="8" r="6.5" fill="var(--trails)" stroke="var(--ink)" strokeWidth="1.5" />}
        {grade === 'moderate' && <rect x="1.5" y="1.5" width="13" height="13" fill="var(--blue)" stroke="var(--ink)" strokeWidth="1.5" />}
        {grade === 'hard' && <path d="M8 1 15 8 8 15 1 8z" fill="var(--ink)" />}
      </svg>
      {label}
    </span>
  )
}

function Cover({ post, className = '' }: { post: Post; className?: string }) {
  const r = REGIONS[post.hue]
  return (
    <div className={`relative overflow-hidden ${className}`} aria-hidden="true">
      <Topo seed={seedOf(post.slug)} className="absolute inset-0 h-full w-full" />
      <div className="cover-tint absolute inset-0 mix-blend-multiply" style={{ background: r.tint }} />
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice">
        <path d={`M20 ${150 - (seedOf(post.slug) % 40)} C 100 ${40 + (seedOf(post.slug) % 60)}, 200 170, 300 40`} fill="none" stroke="var(--paper)" strokeWidth="9" strokeLinecap="round" />
        <path d={`M20 ${150 - (seedOf(post.slug) % 40)} C 100 ${40 + (seedOf(post.slug) % 60)}, 200 170, 300 40`} fill="none" stroke={r.color} strokeWidth="4" strokeLinecap="round" strokeDasharray="1 9" />
        <circle cx="300" cy="40" r="10" fill={r.color} stroke="var(--ink)" strokeWidth="2.5" />
      </svg>
    </div>
  )
}

function Reader({ post, onClose }: { post: Post; onClose: () => void }) {
  const box = useRef<HTMLDivElement>(null)
  const closeBtn = useRef<HTMLButtonElement>(null)
  const [progress, setProgress] = useState(0)
  const [copied, setCopied] = useState(false)
  const r = REGIONS[post.hue]
  const i = posts.findIndex(p => p.slug === post.slug)
  const next = posts[(i + 1) % posts.length]

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null
    closeBtn.current?.focus()
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey); prev?.focus?.() }
  }, [onClose])

  useEffect(() => { box.current?.scrollTo({ top: 0 }) }, [post.slug])

  const onScroll = () => {
    const el = box.current
    if (!el) return
    setProgress(Math.min(1, el.scrollTop / Math.max(1, el.scrollHeight - el.clientHeight)))
  }
  const copyLink = async () => {
    try { await navigator.clipboard.writeText(`${location.origin}${location.pathname}#note-${post.slug}`); setCopied(true); setTimeout(() => setCopied(false), 1500) } catch { /* refused */ }
  }

  return (
    <div role="dialog" aria-modal="true" aria-labelledby="reader-title" className="fixed inset-0 z-50 bg-paper">
      <div ref={box} onScroll={onScroll} className="h-full overflow-y-auto">
        <div className="sticky top-0 z-10 bg-paper/95 backdrop-blur border-b-2 border-ink">
          <div className="mx-auto max-w-[900px] px-4 h-16 flex items-center gap-4">
            <button ref={closeBtn} type="button" onClick={onClose} className="btn min-h-10 py-0 shrink-0" aria-label="Close and go back to the blog">← Back</button>
            <div className="relative flex-1 h-6" aria-hidden="true">
              <span className="absolute top-1/2 inset-x-0 border-t-[3px] border-dotted border-ink/30" />
              <span className="absolute top-1/2 left-0 border-t-[3px] border-dotted" style={{ width: `${progress * 100}%`, borderColor: r.color }} />
              <span className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 h-5 w-5 rounded-full border-2 border-ink bg-card grid place-items-center" style={{ left: `${progress * 100}%` }}>
                <span className="h-2 w-2 rounded-full" style={{ background: 'var(--signal)' }} />
              </span>
              <svg className="absolute right-0 top-1/2 -translate-y-[85%]" width="18" height="22" viewBox="0 0 18 22"><path d="M2 21V2h13l-3 4 3 4H2" fill={progress > 0.98 ? r.color : 'var(--card)'} stroke="var(--ink)" strokeWidth="2" /></svg>
            </div>
            <span className="text-[13px] font-semibold tabular-nums w-10 text-right">{Math.round(progress * 100)}%</span>
          </div>
        </div>

        <article className="mx-auto max-w-[760px] px-4 pb-24">
          <Cover post={post} className="mt-6 h-[200px] sm:h-[280px] rounded-3xl border-2 border-ink" />
          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-[14px]">
            <GradeMark grade={post.grade} />
            <span>{minutes(post)} min climb</span>
            <span>{fmt(post.date)}</span>
            {post.placeholder && <PlaceholderTag>Sample post</PlaceholderTag>}
          </div>
          <h2 id="reader-title" className="mt-3 text-[34px] sm:text-[48px] font-black">{post.title}</h2>
          <p className="mt-3 text-[19px] text-ink/75">{post.dek}</p>
          <ul className="mt-4 flex flex-wrap gap-2">{post.tags.map(t => <li key={t} className="rounded-full border-2 border-ink px-3 py-0.5 text-[13px] font-semibold" style={{ background: r.tint }}>{t}</li>)}</ul>
          <div className="mt-6"><Blocks blocks={post.blocks} /></div>

          <div className="mt-12 sticker p-6 text-center" style={{ background: r.tint }}>
            <svg width="44" height="54" viewBox="0 0 18 22" className="mx-auto" aria-hidden="true"><path d="M2 21V2h13l-3 4 3 4H2" fill={r.color} stroke="var(--ink)" strokeWidth="1.6" /></svg>
            <p className="hand text-[30px]">summit reached</p>
            <div className="mt-4 flex flex-wrap justify-center gap-3">
              <button type="button" className="btn" onClick={copyLink}>{copied ? 'Link copied' : 'Copy link to this note'}</button>
              {next && next.slug !== post.slug && <a className="btn btn-signal" href={`#note-${next.slug}`}>Next note: {next.title}</a>}
            </div>
          </div>
        </article>
      </div>
    </div>
  )
}

export function Blog() {
  const [q, setQ] = useState('')
  const [tag, setTag] = useState<string | null>(null)
  const [open, setOpen] = useState<Post | null>(null)
  const tags = useMemo(() => [...new Set(posts.flatMap(p => p.tags))].sort(), [])
  const shown = posts.filter(p =>
    (!tag || p.tags.includes(tag)) &&
    (!q || `${p.title} ${p.dek} ${p.tags.join(' ')} ${p.blocks.map(blockText).map(plain).join(' ')}`.toLowerCase().includes(q.toLowerCase())))

  useEffect(() => {
    const sync = () => {
      const h = decodeURIComponent(location.hash.slice(1))
      setOpen(h.startsWith('note-') ? posts.find(p => `note-${p.slug}` === h) ?? null : null)
    }
    sync()
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])

  const close = useCallback(() => { location.hash = 'blog' }, [])
  if (posts.length === 0) return (
    <Section id="blog" region="blog" kicker="stop six: the lookout point" title="Field notes">
      <ComingSoon what="The first note is being written" />
    </Section>
  )
  return (
    <Section id="blog" region="blog" kicker="stop six: the lookout point" title="Field notes"
      lead="Tech notes from the lookout. Not just reading: each one has things to play with, quizzes and demos you can poke.">
      <div className="flex flex-wrap items-center gap-3">
        <label className="relative flex-1 min-w-[220px] max-w-[420px]">
          <span className="sr-only">Search notes</span>
          <input type="search" value={q} onChange={e => setQ(e.target.value)} placeholder="Search notes"
            className="w-full min-h-11 rounded-full border-2 border-ink bg-card px-5 text-[16px] shadow-[3px_3px_0_var(--shadow-c)]" />
        </label>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by tag">
          <button type="button" onClick={() => setTag(null)} aria-pressed={tag === null}
            className={`rounded-full border-2 border-ink px-4 min-h-11 text-[14px] font-semibold ${tag === null ? 'bg-ink text-paper' : 'bg-card'}`}>All</button>
          {tags.map(t => (
            <button key={t} type="button" onClick={() => setTag(tag === t ? null : t)} aria-pressed={tag === t}
              className={`rounded-full border-2 border-ink px-4 min-h-11 text-[14px] font-semibold ${tag === t ? 'bg-ink text-paper' : 'bg-card'}`}>{t}</button>
          ))}
        </div>
      </div>

      <ul className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {shown.map(p => (
          <li key={p.slug}>
            <a href={`#note-${p.slug}`} className="note-card block sticker overflow-hidden bg-card no-underline h-full">
              <Cover post={p} className="h-[170px] border-b-2 border-ink" />
              <div className="p-5">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px]">
                  <GradeMark grade={p.grade} /><span>{minutes(p)} min climb</span>
                  {p.placeholder && <PlaceholderTag>Sample</PlaceholderTag>}
                </div>
                <h3 className="mt-2 text-[23px] font-extrabold leading-tight">{p.title}</h3>
                <p className="mt-2 text-ink/75">{p.dek}</p>
                <p className="mt-3 hand text-[22px]" style={{ color: REGIONS[p.hue].ink }}>open the trail →</p>
              </div>
            </a>
          </li>
        ))}
        {shown.length === 0 && <li className="text-ink/75">No notes match that yet.</li>}
      </ul>

      {open && <Reader post={open} onClose={close} />}
    </Section>
  )
}
