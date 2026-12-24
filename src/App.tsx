import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { SITE, PLATFORMS, GAMING, STREAM, VIDEOS, TRAILS, MILESTONES, HOBBIES, type Platform, type Video } from './data/site'
import { BrandIcon, GlyphIcon } from './components/Icon'
import { Section, PlaceholderTag, SHOW_PLACEHOLDERS, ComingSoon } from './components/ui'
import { Hero } from './components/Hero'
import { Blog } from './blog/Blog'
import { Controller, Profile, Badge } from './art/Sketches'
import { REGIONS, type RegionKey } from './art/regions'
import { ProgressRail } from './components/ProgressRail'

const fmtDate = (iso: string | null) => {
  if (!iso) return null
  const [y, m, d] = iso.split('-').map(Number)
  if (!y || !m) return null
  return new Intl.DateTimeFormat('en-IN', { day: d ? 'numeric' : undefined, month: 'short', year: 'numeric' })
    .format(new Date(y, m - 1, d || 1))
}

const visible = <T,>(items: readonly T[], isPlaceholder: (t: T) => boolean) =>
  items.filter(t => SHOW_PLACEHOLDERS || !isPlaceholder(t))

const host = (u: string) => new URL(u).host

const TAG_BG: Record<Video['tag'], string> = { vlog: '#c4ebef', gaming: '#e9e5ff', hike: '#dbf1dd', short: '#ffe1e5' }

const NAV = [['#gaming', 'Gaming'], ['#streams', 'Streams'], ['#vlogs', 'Vlogs'], ['#trails', 'Trails'], ['#wins', 'Wins'], ['#blog', 'Blog'], ['#links', 'Links']] as const

function Header() {
  const [top, setTop] = useState(true)
  useEffect(() => {
    const on = () => setTop(window.scrollY < 40)
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <header className={`site-header fixed top-0 inset-x-0 z-30 border-b-2 ${top ? 'at-top' : 'bg-paper/90 backdrop-blur border-ink'}`}>
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 h-16 flex items-center gap-4">
        <a href="#top" className="flex items-center gap-2 no-underline shrink-0">
          <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true">
            <rect x="2" y="2" width="22" height="22" rx="6" fill="var(--signal)" stroke="var(--ink)" strokeWidth="2" />
            <path d="M6 18 11 9l3 5 2-3 4 7" fill="none" stroke="var(--ink)" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
          </svg>
          <span className={`font-display font-extrabold text-[20px] wide ${top ? 'halo-text' : ''}`}>{SITE.name}</span>
        </a>
        <nav aria-label="Sections" className="scroll flex-1 flex gap-1 justify-start md:justify-end">
          {NAV.map(([href, label]) => (
            <a key={href} href={href}
              className={`shrink-0 px-3 py-2 rounded-full text-[15px] font-semibold no-underline hover:bg-paper/80 ${top ? 'halo-text' : ''}`}>{label}</a>
          ))}
          <a href={SITE.careerUrl} target="_blank" rel="noopener noreferrer"
            className={`shrink-0 px-3 py-2 rounded-full text-[15px] font-bold no-underline text-signal-ink hover:bg-paper/80 inline-flex items-center gap-1 ${top ? 'halo-text' : ''}`}>
            Career <GlyphIcon name="arrow" size={14} />
          </a>
        </nav>
      </div>
    </header>
  )
}

function About() {
  const tilts = ['-rotate-2', 'rotate-1', '-rotate-1', 'rotate-2', 'rotate-0', '-rotate-2']
  return (
    <section aria-label="What I do" className="px-4 sm:px-8 py-10 border-b-2 border-ink bg-paper">
      <div className="mx-auto max-w-[1400px] flex flex-wrap items-center gap-x-8 gap-y-5">
        <p className="hand text-[26px] leading-none">off the clock:</p>
        <ul className="flex flex-wrap gap-3">
          {HOBBIES.map((h, i) => (
            <li key={h} className={`${tilts[i % tilts.length]} rounded-lg border-2 border-ink px-4 py-1.5 text-[16px] font-semibold shadow-[2px_2px_0_var(--ink)]`}
              style={{ background: Object.values(REGIONS)[i % 6]!.tint }}>{h}</li>
          ))}
        </ul>
        <a href={SITE.careerUrl} target="_blank" rel="noopener noreferrer"
          className="ml-auto text-[15px] text-muted hover:text-ink inline-flex items-center gap-1">
          Engineering work lives at {host(SITE.careerUrl)} <GlyphIcon name="arrow" size={14} />
        </a>
      </div>
    </section>
  )
}

function Gaming() {
  const games = visible(GAMING.games, g => !!g.placeholder)
  return (
    <Section id="gaming" region="gaming" kicker="stop one: gaming grounds" title="What I'm playing" lead="The games on rotation and how I play them.">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] items-center">
        {games.length === 0 ? <div><ComingSoon what="The game list drops soon" /></div> : <ol className="grid">
          {games.map(g => (
            <li key={g.title} className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-4 gap-y-1 items-baseline border-b-2 border-dashed border-ink/30 py-5 first:pt-0">
              <h3 className="text-[26px] sm:text-[30px] font-extrabold">{g.title}</h3>
              {g.stat ? <span className="font-display font-black text-[22px]" style={{ color: REGIONS.gaming.ink }}>{g.stat}</span> : <span />}
              <p className="text-muted flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-white border-2 border-ink px-3 py-0.5 text-[14px] font-semibold text-ink">{g.vibe}</span>
                {g.placeholder && <PlaceholderTag />}
              </p>
            </li>
          ))}
        </ol>}
        <figure className="m-0">
          <Controller />
        </figure>
      </div>
    </Section>
  )
}

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] as const

function Streams() {
  const live = PLATFORMS.find(p => p.id === STREAM.primaryPlatformId)
  const slotsFor = (d: string) => STREAM.schedule.filter(s => s.day.slice(0, 3).toLowerCase() === d.toLowerCase())
  const empty = STREAM.schedule.length === 0
  return (
    <Section id="streams" region="streams" kicker="stop two: the live stage" title="Catch me live" lead="Same squad, same chaos, set times. Follow to get the go-live ping.">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.6fr)] items-start">
        <div className="sticker p-6">
          <p className="inline-flex items-center gap-2 font-display font-extrabold text-[22px] wide">
            <span className="h-3.5 w-3.5 rounded-full pulse border-2 border-ink" style={{ background: REGIONS.streams.color }} aria-hidden="true" /> On air
          </p>
          <p className="mt-2 text-ink/75">Streaming on {live?.label ?? 'your stream platform'}.</p>
          <div className="mt-5">
            {live?.url ? (
              <a href={live.url} target="_blank" rel="noopener noreferrer me" className="btn btn-signal">
                <GlyphIcon name="play" size={18} /> Watch live
              </a>
            ) : SHOW_PLACEHOLDERS ? (
              <p className="text-[15px]">Add your {live?.label ?? 'stream'} link in <code>src/data/site.ts</code> and this becomes a Watch live button.</p>
            ) : null}
          </div>
        </div>
        <div>
          <ol className="grid grid-cols-4 sm:grid-cols-7 gap-2 sm:gap-3" aria-label="Weekly stream schedule">
            {DAYS.map(d => {
              const slots = slotsFor(d)
              return (
                <li key={d} className={`rounded-xl border-2 border-ink p-1.5 sm:p-3 min-h-[96px] sm:min-h-[150px] ${slots.length ? 'bg-white shadow-[3px_3px_0_var(--ink)]' : 'border-dashed bg-white/40'}`}>
                  <p className="font-display font-extrabold text-[13px] sm:text-[16px]">{d}</p>
                  {slots.map(s => (
                    <div key={s.time} className="mt-2">
                      <p className="text-[12px] sm:text-[14px] font-semibold" style={{ color: REGIONS.streams.ink }}>{s.time}</p>
                      <p className="text-[12px] sm:text-[14px] leading-snug">{s.what}</p>
                    </div>
                  ))}
                </li>
              )
            })}
          </ol>
          {empty && SHOW_PLACEHOLDERS && (
            <p className="mt-4 flex flex-wrap items-center gap-3 text-[15px]">
              <PlaceholderTag>Add 2 slots</PlaceholderTag>
              <span>Add two times you'll really keep to <code>STREAM.schedule</code> in <code>src/data/site.ts</code>.</span>
            </p>
          )}
        </div>
      </div>
    </Section>
  )
}

function VideoCard({ v }: { v: Video }) {
  const [playing, setPlaying] = useState(false)
  const date = fmtDate(v.date)
  return (
    <article className="rounded-xl bg-paper overflow-hidden">
      <div className="relative aspect-video" style={{ background: TAG_BG[v.tag] }}>
        {v.youtubeId && playing ? (
          <iframe className="absolute inset-0 h-full w-full" title={v.title} loading="lazy"
            src={`https://www.youtube-nocookie.com/embed/${v.youtubeId}?autoplay=1`}
            allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
        ) : v.youtubeId ? (
          <button type="button" onClick={() => setPlaying(true)} aria-label={`Play ${v.title}`}
            className="group absolute inset-0 grid place-items-center">
            <img src={`https://i.ytimg.com/vi/${v.youtubeId}/hqdefault.jpg`} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
            <span className="relative grid h-14 w-14 place-items-center rounded-full bg-signal border-2 border-ink group-hover:scale-110 transition-transform">
              <GlyphIcon name="play" size={24} />
            </span>
          </button>
        ) : (
          <div className="absolute inset-0 grid place-items-center text-ink/60">
            <GlyphIcon name={v.tag === 'hike' ? 'peak' : v.tag === 'gaming' ? 'game' : 'camera'} size={46} />
          </div>
        )}
      </div>
      <div className="p-4">
        <p className="hand text-[22px] leading-none" style={{ color: REGIONS.vlogs.ink }}>{v.tag}{date ? ` · ${date}` : ''}</p>
        <h3 className="mt-1 text-[19px] font-bold">{v.title}</h3>
        {!v.youtubeId && <div className="mt-3"><PlaceholderTag>Add a YouTube id</PlaceholderTag></div>}
      </div>
    </article>
  )
}

function Vlogs() {
  const vids = visible(VIDEOS, v => !v.youtubeId)
  const reel = useRef<HTMLDivElement>(null)
  if (vids.length === 0) return (
    <Section id="vlogs" region="vlogs" tinted={false} kicker="stop three: vlog coast" title="Films and clips">
      <ComingSoon what="The first film is in the edit" />
    </Section>
  )
  const move = (dir: 1 | -1) => {
    const el = reel.current
    if (!el) return
    const card = el.firstElementChild as HTMLElement | null
    el.scrollBy({ left: dir * ((card?.offsetWidth ?? 320) + 18), behavior: 'smooth' })
  }
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); move(1) }
    if (e.key === 'ArrowLeft') { e.preventDefault(); move(-1) }
  }
  return (
    <Section id="vlogs" region="vlogs" tinted={false} kicker="stop three: vlog coast" title="Films and clips" lead="Trips, gameplay and the days in between. Nothing loads from YouTube until you press play.">
      <div className="film">
        <div ref={reel} className="reel" tabIndex={0} onKeyDown={onKey} aria-label="Videos, use arrow keys to scroll">
          {vids.map(v => <VideoCard key={v.title} v={v} />)}
        </div>
      </div>
      <div className="mt-5 flex gap-3">
        <button type="button" className="btn" onClick={() => move(-1)} aria-label="Previous videos">←</button>
        <button type="button" className="btn" onClick={() => move(1)} aria-label="Next videos">→</button>
      </div>
    </Section>
  )
}

function Trails() {
  const trails = visible(TRAILS, t => !!t.placeholder)
  if (trails.length === 0) return (
    <Section id="trails" region="trails" kicker="stop four: the trailhead" title="Trails and summits">
      <ComingSoon what="The first trek log is on its way" />
    </Section>
  )
  return (
    <Section id="trails" region="trails" kicker="stop four: the trailhead" title="Trails and summits" lead="Treks logged, summits reached, and the next climb on the list.">
      <div className="sticker overflow-hidden">
        <div className="relative">
          <Profile count={trails.length} />
          <p className="hand absolute right-4 top-3 text-[20px] text-ink/70">sketch, not to scale</p>
        </div>
        <ol className="grid border-t-2 border-ink" style={{ gridTemplateColumns: `repeat(auto-fit, minmax(220px, 1fr))` }}>
          {trails.map(t => (
            <li key={t.name} className="p-5 border-b-2 sm:border-b-0 sm:border-r-2 last:border-0 border-ink/15">
              <h3 className="text-[21px] font-extrabold">{t.name}</h3>
              <p className="text-muted">{t.region}{t.detail ? ` · ${t.detail}` : ''}{t.date ? ` · ${fmtDate(t.date)}` : ''}</p>
              {t.placeholder && <div className="mt-3"><PlaceholderTag /></div>}
            </li>
          ))}
        </ol>
      </div>
    </Section>
  )
}

function Wins() {
  const items = visible(MILESTONES, m => !!m.placeholder)
  const kindLabel = { tech: 'Tech', creator: 'Creator', sport: 'Sport', outdoors: 'Outdoors' } as const
  return (
    <Section id="wins" region="wins" kicker="stop five: trophy ridge" title="Wins so far" lead="Real ones only. The shelf fills up as the channel grows.">
      <ul className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {items.map(m => (
          <li key={m.title} className="flex items-center gap-4">
            <Badge kind={m.kind} placeholder={m.placeholder} />
            <div>
              <p className="hand text-[21px] leading-none" style={{ color: REGIONS.wins.ink }}>{kindLabel[m.kind]}{m.year ? ` · ${m.year}` : ''}</p>
              <h3 className="mt-1 text-[18px] font-bold leading-snug">{m.title}</h3>
              <p className="text-[15px] text-ink/75">{m.detail}</p>
              {m.placeholder && <div className="mt-2"><PlaceholderTag /></div>}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}

const KIND_REGION: Record<Platform['kind'], RegionKey> = { video: 'vlogs', stream: 'streams', social: 'links', community: 'gaming', gaming: 'gaming', outdoors: 'trails', career: 'wins' }

function Links() {
  const list = visible(PLATFORMS, p => !p.url)
  const [copied, setCopied] = useState<string | null>(null)
  const copy = async (id: string, url: string) => {
    try { await navigator.clipboard.writeText(url); setCopied(id); setTimeout(() => setCopied(null), 1600) }
    catch { /* clipboard refused: the link itself still works */ }
  }
  return (
    <Section id="links" region="links" tinted={false} kicker="last stop: link junction" title="Every link, one signpost" lead="Pick a direction. Each platform gets something different.">
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {list.map(p => (
          <li key={p.id} className={`plaque-wrap ${p.url ? '' : 'is-ph'}`}>
            <div className={`plaque ${p.url ? '' : 'plaque-ph'} flex items-center gap-3`} style={p.url ? { background: REGIONS[KIND_REGION[p.kind]].tint } : undefined}>
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg border-2 border-ink text-white" style={{ background: REGIONS[KIND_REGION[p.kind]].color }}>
                <BrandIcon name={p.icon} size={21} />
              </span>
              <div className="flex-1">
                {p.url ? (
                  <a href={p.url} target="_blank" rel="noopener noreferrer me" className="font-display font-extrabold text-[18px] no-underline hover:underline">{p.label}</a>
                ) : <span className="font-display font-extrabold text-[18px]">{p.label}</span>}
                <p className="text-[14px] text-muted leading-snug">{p.handle ? (p.kind === 'career' && p.icon === 'globe' ? p.handle : `@${p.handle.replace(/^@/, '')}`) : p.blurb}</p>
              </div>
              {p.url ? (
                <button type="button" onClick={() => copy(p.id, p.url!)} aria-label={`Copy ${p.label} link`}
                  className="min-h-11 shrink-0 rounded-full border-2 border-ink bg-paper px-3 text-[13px] font-semibold hover:bg-white">
                  {copied === p.id ? 'Copied' : 'Copy'}
                </button>
              ) : <PlaceholderTag>Add</PlaceholderTag>}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}

function Contact() {
  const email = SITE.contactEmail
  if (!email && !SHOW_PLACEHOLDERS) return null
  return (
    <Section id="contact" region="links" kicker="write to me" title="Collabs and hellos"
      lead={SITE.openToCollabs ? 'Open to collabs, brand work and squad invites. One email is enough.' : 'Say hi any time.'}>
      <div className={`sticker ${email ? '' : 'ph'} grid md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] overflow-hidden max-w-[900px]`}>
        <div className="p-6 sm:p-8">
          <p className="hand text-[30px] leading-tight">Hi {SITE.name},<br />I've got an idea for us...</p>
          <p className="mt-4 text-muted text-[15px]">Tell me who you are, what you have in mind, and when.</p>
        </div>
        <div className="relative p-6 sm:p-8 border-t-2 md:border-t-0 md:border-l-2 border-dashed border-ink/40">
          <svg className="absolute right-5 top-5" width="132" height="84" viewBox="0 0 132 84" aria-hidden="true">
            <g fill="none" stroke="var(--signal-ink)" strokeWidth="2" opacity=".75">
              <circle cx="38" cy="42" r="30" /><circle cx="38" cy="42" r="22" />
              <path d="M4 30c10-6 20 6 30 0s20 6 30 0M4 42c10-6 20 6 30 0s20 6 30 0M4 54c10-6 20 6 30 0s20 6 30 0" />
            </g>
            <rect x="72" y="6" width="56" height="70" rx="3" fill="var(--sun)" stroke="var(--ink)" strokeWidth="2" strokeDasharray="3 3" />
            <path d="M80 62 94 38l7 10 5-6 15 20z" fill="var(--sage)" stroke="var(--ink)" strokeWidth="2" strokeLinejoin="round" />
            <circle cx="114" cy="24" r="6" fill="var(--signal)" stroke="var(--ink)" strokeWidth="2" />
          </svg>
          <div className="mt-20 md:mt-24 grid gap-3">
            {email ? (
              <>
                <a href={`mailto:${email}`} className="btn btn-signal self-start"><GlyphIcon name="mail" size={18} /> Email me</a>
                <p className="border-b-2 border-ink/20 pb-1 font-semibold select-all">{email}</p>
              </>
            ) : (
              <>
                <p className="border-b-2 border-ink/20 pb-1 text-muted">Set <code>contactEmail</code> in <code>src/data/site.ts</code></p>
                <div><PlaceholderTag /></div>
              </>
            )}
            <p className="border-b-2 border-ink/20 pb-1 text-muted">{SITE.location}</p>
          </div>
        </div>
      </div>
    </Section>
  )
}

export default function App() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-signal focus:text-ink focus:px-4 focus:py-2 focus:rounded-full">
        Skip to content
      </a>
      <Header />
      <ProgressRail />
      <Hero />
      <main id="main">
        <About />
        <Gaming />
        <Streams />
        <Vlogs />
        <Trails />
        <Wins />
        <Blog />
        <Links />
        <Contact />
      </main>
      <footer className="relative text-paper" style={{ background: '#2b2350' }}>
        <svg aria-hidden="true" viewBox="0 0 1440 200" preserveAspectRatio="none" className="block w-full h-[120px] sm:h-[170px]">
          <defs>
            <linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#ffe3cf" /><stop offset=".55" stopColor="#ffc2a8" /><stop offset="1" stopColor="#f59f8f" />
            </linearGradient>
          </defs>
          <rect width="1440" height="200" fill="url(#dusk)" />
          <circle cx="1120" cy="62" r="38" fill="#fff4c2" />
          <path d="M0 200V96l120-40 110 34 170-62 130 52 120-26 170 48 160-66 140 46 110-22 210 58v80Z" fill="#e08a6f" />
          <path d="M0 200v-60l140-30 160 32 150-44 170 40 140-26 180 36 150-34 170 26 180-28v88Z" fill="#8a5a9e" />
          <path d="M0 200v-30l160-22 190 20 170-26 200 24 160-14 190 18 180-20 190 14v36Z" fill="#2b2350" />
        </svg>
        <div className="mx-auto max-w-[1400px] px-4 sm:px-8 pb-10 pt-2 flex flex-wrap justify-between gap-4 text-[15px]">
          <p>© {new Date().getFullYear()} {SITE.fullName}. Mapped by hand.</p>
          <p>
            Engineering portfolio:{' '}
            <a href={SITE.careerUrl} className="font-semibold text-[#ffd84d]" target="_blank" rel="noopener noreferrer">{host(SITE.careerUrl)}</a>
          </p>
        </div>
      </footer>
    </>
  )
}
