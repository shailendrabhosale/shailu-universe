import { useState } from 'react'
import { SITE, PLATFORMS, GAMING, STREAM, VIDEOS, TRAILS, MILESTONES, HOBBIES, type Platform, type Video } from './data/site'
import { BrandIcon, GlyphIcon } from './components/Icon'
import { Hive, type HiveCell } from './components/Hive'
import { Section, PlaceholderTag, SHOW_PLACEHOLDERS, card } from './components/ui'

const NAV: HiveCell[] = [
  { href: '#gaming', label: 'Gaming', glyph: 'game' },
  { href: '#streams', label: 'Streams', glyph: 'live' },
  { href: '#vlogs', label: 'Vlogs', glyph: 'camera' },
  { href: '#trails', label: 'Trails', glyph: 'peak' },
  { href: '#wins', label: 'Wins', glyph: 'trophy' },
  { href: '#links', label: 'Links', glyph: 'hub' },
]

const fmtDate = (iso: string | null) => {
  if (!iso) return null
  const [y, m, d] = iso.split('-').map(Number)
  if (!y || !m) return null
  return new Intl.DateTimeFormat('en-IN', { day: d ? 'numeric' : undefined, month: 'short', year: 'numeric' })
    .format(new Date(y, m - 1, d || 1))
}

const visible = <T,>(items: T[], isPlaceholder: (t: T) => boolean) =>
  items.filter(t => SHOW_PLACEHOLDERS || !isPlaceholder(t))

const btn = 'inline-flex items-center gap-2 min-h-11 rounded-full px-5 font-semibold transition-colors'

function PlatformButton({ p }: { p: Platform }) {
  if (!p.url) {
    return (
      <span className={`${btn} border-2 border-dashed border-night-ink/40 text-night-ink/70`}>
        <BrandIcon name={p.icon} size={18} /> Add {p.label} link
      </span>
    )
  }
  return (
    <a href={p.url} target="_blank" rel="noopener noreferrer me"
      className={`${btn} bg-honey text-night hover:bg-white`}>
      <BrandIcon name={p.icon} size={18} /> {p.label}
    </a>
  )
}

function Header() {
  return (
    <header className="sticky top-0 z-20 bg-night/95 text-night-ink backdrop-blur border-b border-white/10">
      <div className="mx-auto max-w-[1180px] px-4 sm:px-6 h-16 flex items-center gap-4">
        <a href="#top" className="font-display font-bold text-[20px] no-underline shrink-0">
          {SITE.name}<span className="text-honey">.</span>
        </a>
        <nav aria-label="Sections" className="scroll flex-1 flex gap-1 justify-end">
          {NAV.map(n => (
            <a key={n.href} href={n.href}
              className="shrink-0 px-3 py-2 rounded-full text-[15px] no-underline text-night-ink/80 hover:text-white hover:bg-white/10">
              {n.label}
            </a>
          ))}
          <a href={SITE.careerUrl} target="_blank" rel="noopener noreferrer"
            className="shrink-0 px-3 py-2 rounded-full text-[15px] no-underline text-honey hover:bg-white/10 inline-flex items-center gap-1">
            Career <GlyphIcon name="arrow" size={14} />
          </a>
        </nav>
      </div>
    </header>
  )
}

function Hero() {
  const primary = visible(PLATFORMS.filter(p => p.primary), p => !p.url)
  return (
    <section id="top" className="relative bg-night text-night-ink overflow-hidden">
      <div className="relative z-10 mx-auto max-w-[1180px] px-4 sm:px-6 pt-12 pb-28 sm:pt-16 sm:pb-36 grid gap-10 md:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] items-center">
        <div>
          <p className="inline-flex items-center gap-2 text-[14px] font-semibold text-night-ink/85">
            <span className="h-2.5 w-2.5 rounded-full bg-live pulse" aria-hidden="true" />
            Gamer, streamer, vlogger and hiker from {SITE.location}
          </p>
          <h1 className="mt-5 text-[40px] sm:text-[52px] font-bold text-white">{SITE.headline}</h1>
          <p className="mt-5 max-w-[52ch] text-[17px] text-night-ink/85">{SITE.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {primary.map(p => <PlatformButton key={p.id} p={p} />)}
            <a href="#links" className={`${btn} border-2 border-white/25 hover:border-white`}>
              All links <GlyphIcon name="hub" size={18} />
            </a>
          </div>
        </div>
        <Hive cells={NAV} />
      </div>
      {/* Ridge line: the outdoors half of the brand. */}
      <svg aria-hidden="true" viewBox="0 0 1440 160" preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-0 w-full h-[90px] sm:h-[130px]">
        <path d="M0 160V96l120-38 90 30 150-70 110 52 80-26 160 64 140-82 120 56 90-24 150 60 120-44 110 30v56Z" fill="#0b2e2f" />
        <path d="M0 160v-30l160-24 140 18 170-40 150 30 130-22 170 34 160-30 150 20 210-22v66Z" fill="var(--bg)" />
      </svg>
    </section>
  )
}

function About() {
  return (
    <section aria-label="About" className="px-4 sm:px-6 pt-4 pb-6">
      <div className="mx-auto max-w-[1180px] grid gap-6 md:grid-cols-[minmax(0,1fr)_auto] items-center">
        <ul className="flex flex-wrap gap-2" aria-label="What I do">
          {HOBBIES.map(h => (
            <li key={h} className="rounded-full border border-line px-4 py-2 text-[15px] font-medium">{h}</li>
          ))}
        </ul>
        <a href={SITE.careerUrl} target="_blank" rel="noopener noreferrer"
          className="text-[15px] text-muted hover:text-ink inline-flex items-center gap-1">
          Looking for my engineering work? It lives at {new URL(SITE.careerUrl).host}
          <GlyphIcon name="arrow" size={14} />
        </a>
      </div>
    </section>
  )
}

function Gaming() {
  const games = visible(GAMING.games, g => !!g.placeholder)
  return (
    <Section id="gaming" title="Gaming" lead="What I play, how I play it, and the rig it runs on.">
      <div className="grid gap-5 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <div className="grid gap-4 sm:grid-cols-3">
          {games.map(g => (
            <article key={g.title} className={`${card} ${g.placeholder ? 'ph' : ''}`}>
              <GlyphIcon name="game" size={28} className="text-honey-ink" />
              <h3 className="mt-4 text-[20px] font-semibold">{g.title}</h3>
              <p className="mt-1 text-muted">{g.vibe}</p>
              {g.stat && <p className="mt-3 font-display text-[22px] font-bold">{g.stat}</p>}
              {g.placeholder && <div className="mt-4"><PlaceholderTag /></div>}
            </article>
          ))}
        </div>
        <aside className="rounded-2xl bg-night text-night-ink p-6">
          <h3 className="text-[18px] font-semibold text-honey">Setup</h3>
          <ul className="mt-4 grid gap-3">
            {GAMING.setup.map(s => (
              <li key={s} className="flex items-center gap-3 border-b border-white/10 pb-3 last:border-0">
                <span className="h-2 w-2 rotate-45 bg-honey shrink-0" aria-hidden="true" />{s}
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </Section>
  )
}

function Streams() {
  const live = PLATFORMS.find(p => p.id === STREAM.primaryPlatformId)
  return (
    <Section id="streams" band="night" title="Streams" lead="Catch me live. Same squad, same chaos, set times.">
      <div className="grid gap-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
        <div className="rounded-2xl border border-white/15 p-6 flex flex-col gap-5">
          <p className="inline-flex items-center gap-2 font-semibold">
            <span className="h-3 w-3 rounded-full bg-live pulse" aria-hidden="true" />
            Live on {live?.label ?? 'your stream platform'}
          </p>
          {live?.url ? (
            <a href={live.url} target="_blank" rel="noopener noreferrer me"
              className={`${btn} self-start bg-live text-white hover:brightness-110`}>
              <GlyphIcon name="play" size={18} /> Watch live
            </a>
          ) : SHOW_PLACEHOLDERS ? (
            <p className="text-night-ink/75">Add your {live?.label ?? 'stream'} link in <code>src/data/site.ts</code> and this turns into a Watch live button.</p>
          ) : null}
        </div>
        <div className="rounded-2xl border border-white/15 p-6">
          <h3 className="text-[18px] font-semibold text-honey">Schedule</h3>
          {STREAM.schedule.length > 0 ? (
            <ul className="mt-4 grid gap-2">
              {STREAM.schedule.map(s => (
                <li key={s.day + s.time} className="grid grid-cols-[6.5rem_6rem_minmax(0,1fr)] gap-3 border-b border-white/10 pb-2">
                  <span className="font-semibold">{s.day}</span><span>{s.time}</span><span className="text-night-ink/80">{s.what}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 text-night-ink/75">
              {SHOW_PLACEHOLDERS ? 'Add two or three slots you will really keep, like "Fri 9:30 PM IST, ranked". ' : ''}
              Follow on the platforms below to get go-live alerts.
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
    <article className={`${card} p-0! overflow-hidden ${v.youtubeId ? '' : 'ph'}`}>
      <div className="relative aspect-video bg-night">
        {v.youtubeId && playing ? (
          <iframe className="absolute inset-0 h-full w-full" title={v.title} loading="lazy"
            src={`https://www.youtube-nocookie.com/embed/${v.youtubeId}?autoplay=1`}
            allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
        ) : v.youtubeId ? (
          <button type="button" onClick={() => setPlaying(true)} aria-label={`Play ${v.title}`}
            className="group absolute inset-0 grid place-items-center">
            <img src={`https://i.ytimg.com/vi/${v.youtubeId}/hqdefault.jpg`} alt="" loading="lazy"
              className="absolute inset-0 h-full w-full object-cover" />
            <span className="relative grid h-14 w-14 place-items-center rounded-full bg-live text-white group-hover:scale-110 transition-transform">
              <GlyphIcon name="play" size={24} />
            </span>
          </button>
        ) : (
          <div className="absolute inset-0 grid place-items-center text-honey/80">
            <GlyphIcon name={v.tag === 'hike' ? 'peak' : v.tag === 'gaming' ? 'game' : 'camera'} size={44} />
          </div>
        )}
      </div>
      <div className="p-5">
        <p className="text-[13px] font-semibold text-honey-ink capitalize">{v.tag}{date ? ` · ${date}` : ''}</p>
        <h3 className="mt-1 text-[18px] font-semibold">{v.title}</h3>
        {!v.youtubeId && <div className="mt-3"><PlaceholderTag>Add a YouTube video id</PlaceholderTag></div>}
      </div>
    </article>
  )
}

function Vlogs() {
  const vids = visible(VIDEOS, v => !v.youtubeId)
  if (vids.length === 0) return null
  return (
    <Section id="vlogs" title="Vlogs and videos" lead="Trips, gameplay and the days in between. Click to play; nothing loads from YouTube until you do.">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {vids.map(v => <VideoCard key={v.title} v={v} />)}
      </div>
    </Section>
  )
}

function Trails() {
  const trails = visible(TRAILS, t => !!t.placeholder)
  if (trails.length === 0) return null
  return (
    <Section id="trails" title="Trails" lead="Treks logged, summits reached, and what is next on the list.">
      <ol className="grid gap-3">
        {trails.map((t, i) => (
          <li key={t.name} className={`${card} ${t.placeholder ? 'ph' : ''} grid gap-4 sm:grid-cols-[3rem_minmax(0,1fr)_auto] items-center`}>
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-honey-soft text-honey-ink font-display font-bold">{i + 1}</span>
            <div>
              <h3 className="text-[19px] font-semibold">{t.name}</h3>
              <p className="text-muted">{t.region}{t.detail ? ` · ${t.detail}` : ''}</p>
            </div>
            <div className="flex items-center gap-3 text-muted">
              {fmtDate(t.date)}
              {t.placeholder && <PlaceholderTag />}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}

function Wins() {
  const items = visible(MILESTONES, m => !!m.placeholder)
  const kindLabel = { tech: 'Tech', creator: 'Creator', sport: 'Sport', outdoors: 'Outdoors' } as const
  return (
    <Section id="wins" title="Wins" lead="Things I have actually done. The list grows as the channel does.">
      <ul className="grid gap-3 md:grid-cols-2">
        {items.map(m => (
          <li key={m.title} className={`${card} ${m.placeholder ? 'ph' : ''} flex gap-4`}>
            <GlyphIcon name="trophy" size={28} className={m.placeholder ? 'text-muted' : 'text-honey-ink'} />
            <div>
              <p className="text-[13px] font-semibold text-muted">{kindLabel[m.kind]}{m.year ? ` · ${m.year}` : ''}</p>
              <h3 className="mt-1 text-[18px] font-semibold">{m.title}</h3>
              <p className="text-muted">{m.detail}</p>
              {m.placeholder && <div className="mt-3"><PlaceholderTag /></div>}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}

function Links() {
  const list = visible(PLATFORMS, p => !p.url)
  const [copied, setCopied] = useState<string | null>(null)
  const copy = async (id: string, url: string) => {
    try { await navigator.clipboard.writeText(url); setCopied(id); setTimeout(() => setCopied(null), 1600) }
    catch { /* clipboard refused: the link itself still works */ }
  }
  return (
    <Section id="links" band="honey" title="Every link, one place" lead="Pick your platform. Each one gets different stuff.">
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {list.map(p => (
          <li key={p.id} className={`${card} ${p.url ? '' : 'ph'} flex items-center gap-4`}>
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-night text-honey">
              <BrandIcon name={p.icon} size={22} />
            </span>
            <div className="flex-1">
              {p.url ? (
                <a href={p.url} target="_blank" rel="noopener noreferrer me" className="font-semibold text-[17px] no-underline hover:underline">
                  {p.label}
                </a>
              ) : <span className="font-semibold text-[17px]">{p.label}</span>}
              <p className="text-[14px] text-muted">{p.handle ? `@${p.handle.replace(/^@/, '')} · ` : ''}{p.blurb}</p>
            </div>
            {p.url ? (
              <button type="button" onClick={() => copy(p.id, p.url!)}
                className="min-h-11 shrink-0 rounded-full border border-line px-3 text-[14px] font-medium hover:border-ink"
                aria-label={`Copy ${p.label} link`}>
                {copied === p.id ? 'Copied' : 'Copy'}
              </button>
            ) : <PlaceholderTag>Add handle</PlaceholderTag>}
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
    <Section id="contact" title="Collabs and hellos" lead={SITE.openToCollabs ? 'Open to collabs, brand work and squad invites. One email is enough.' : 'Say hi any time.'}>
      {email ? (
        <div className="flex flex-wrap items-center gap-4">
          <a href={`mailto:${email}`} className={`${btn} bg-live text-white hover:brightness-110`}>
            <GlyphIcon name="mail" size={18} /> Email me
          </a>
          <span className="font-medium select-all">{email}</span>
        </div>
      ) : (
        <div className={`${card} ph max-w-xl`}>
          <p>Set <code>contactEmail</code> in <code>src/data/site.ts</code>. A separate creator inbox keeps brand mail out of your job-hunt mail.</p>
          <div className="mt-3"><PlaceholderTag /></div>
        </div>
      )}
    </Section>
  )
}

export default function App() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-honey focus:text-night focus:px-4 focus:py-2 focus:rounded-full">
        Skip to content
      </a>
      <Header />
      <Hero />
      <main id="main">
        <About />
        <Gaming />
        <Streams />
        <Vlogs />
        <Trails />
        <Wins />
        <Links />
        <Contact />
      </main>
      <footer className="bg-night text-night-ink/75 px-4 sm:px-6 py-10">
        <div className="mx-auto max-w-[1180px] flex flex-wrap justify-between gap-4 text-[14px]">
          <p>© {new Date().getFullYear()} {SITE.fullName}</p>
          <p>
            Engineering portfolio:{' '}
            <a href={SITE.careerUrl} className="text-honey" target="_blank" rel="noopener noreferrer">{new URL(SITE.careerUrl).host}</a>
          </p>
        </div>
      </footer>
    </>
  )
}
