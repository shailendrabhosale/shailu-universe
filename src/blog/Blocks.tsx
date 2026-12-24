import { useState } from 'react'
import type { Block } from '../data/blog'
import { Inline } from './inline'
import { WIDGETS } from './widgets'

const TONES = {
  tip: { bg: 'var(--trails-tint)', label: 'Tip' },
  warn: { bg: 'var(--streams-tint)', label: 'Careful' },
  note: { bg: 'var(--wins-tint)', label: 'Note' },
} as const

function Code({ lang, code, caption }: { lang: string; code: string; caption?: string }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try { await navigator.clipboard.writeText(code); setCopied(true); setTimeout(() => setCopied(false), 1500) } catch { /* refused */ }
  }
  return (
    <figure className="my-6 rounded-2xl border-2 border-ink overflow-hidden shadow-[4px_4px_0_var(--shadow-c)]">
      <div className="flex items-center justify-between gap-3 bg-ink text-paper px-4 py-2 text-[13px]">
        <span className="font-semibold">{caption ?? lang}</span>
        <button type="button" onClick={copy} className="rounded-full border border-paper/50 px-3 min-h-9 font-semibold hover:bg-card/10">{copied ? 'Copied' : 'Copy'}</button>
      </div>
      <pre className="m-0 overflow-x-auto bg-[var(--code-bg)] text-[var(--code-ink)] p-4 text-[14px] leading-relaxed"><code className="!bg-transparent !p-0">{code}</code></pre>
    </figure>
  )
}

function Quiz({ question, options, answer, explain }: { question: string; options: string[]; answer: number; explain: string }) {
  const [pick, setPick] = useState<number | null>(null)
  const done = pick !== null
  return (
    <div className="my-6 sticker bg-[var(--gaming-tint)] p-5" role="group" aria-label="Quick check">
      <p className="hand text-[24px] text-[var(--gaming-ink)] leading-none">quick check</p>
      <p className="mt-2 font-semibold text-[17px]"><Inline text={question} /></p>
      <div className="mt-4 grid gap-2">
        {options.map((o, i) => {
          const state = !done ? '' : i === answer ? 'bg-[var(--good)]' : i === pick ? 'bg-[var(--bad)]' : 'opacity-60'
          return (
            <button key={i} type="button" disabled={done} onClick={() => setPick(i)}
              className={`text-left rounded-xl border-2 border-ink bg-card px-4 min-h-11 font-medium ${state}`}>
              {o}{done && i === answer ? ' ✓' : ''}
            </button>
          )
        })}
      </div>
      <div aria-live="polite">
        {done && (
          <p className="mt-4 text-[15px]">
            <strong>{pick === answer ? 'Nailed it. ' : 'Not quite. '}</strong><Inline text={explain} />
          </p>
        )}
      </div>
      {done && <button type="button" className="mt-3 text-[14px] underline" onClick={() => setPick(null)}>Try again</button>}
    </div>
  )
}

function Reveal({ prompt, answer }: { prompt: string; answer: string }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="my-6 rounded-2xl border-2 border-dashed border-ink p-5 bg-card">
      <p className="font-semibold"><Inline text={prompt} /></p>
      {open ? <p className="mt-3 text-ink/85"><Inline text={answer} /></p>
        : <button type="button" className="btn mt-4" aria-expanded={open} onClick={() => setOpen(true)}>Think, then reveal</button>}
    </div>
  )
}

function Steps({ title, steps }: { title: string; steps: { title: string; text: string }[] }) {
  const [i, setI] = useState(0)
  const s = steps[i]!
  return (
    <div className="my-6 sticker bg-card p-5">
      <p className="hand text-[24px] text-[var(--wins-ink)] leading-none">{title}</p>
      <ol className="mt-4 flex gap-2" aria-label="Progress">
        {steps.map((st, j) => (
          <li key={st.title} className="flex-1">
            <button type="button" onClick={() => setI(j)} aria-current={j === i ? 'step' : undefined} aria-label={`Step ${j + 1}: ${st.title}`}
              className="block w-full h-3 rounded-full border-2 border-ink" style={{ background: j <= i ? 'var(--wins)' : 'var(--card)' }} />
          </li>
        ))}
      </ol>
      <div className="mt-4 min-h-[96px]" aria-live="polite">
        <p className="font-display font-extrabold text-[20px]">{s.title}</p>
        <p className="mt-1"><Inline text={s.text} /></p>
      </div>
      <div className="mt-3 flex gap-3">
        <button type="button" className="btn" disabled={i === 0} onClick={() => setI(i - 1)}>Back</button>
        <button type="button" className="btn btn-signal" disabled={i === steps.length - 1} onClick={() => setI(i + 1)}>Next step</button>
      </div>
    </div>
  )
}

function Flip({ cards }: { cards: { front: string; back: string }[] }) {
  const [open, setOpen] = useState<Set<number>>(new Set())
  const toggle = (i: number) => setOpen(s => { const n = new Set(s); n.has(i) ? n.delete(i) : n.add(i); return n })
  return (
    <div className="my-6">
      <p className="hand text-[22px] text-ink/70">tap a card to flip it</p>
      <ul className="mt-2 grid gap-4 sm:grid-cols-3">
        {cards.map((c, i) => (
          <li key={c.front}>
            <button type="button" onClick={() => toggle(i)} aria-pressed={open.has(i)} className={`flip ${open.has(i) ? 'is-open' : ''}`}>
              <span className="flip-inner">
                <span className="flip-face front">{c.front}</span>
                <span className="flip-face back"><Inline text={c.back} /></span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) => {
        switch (b.type) {
          case 'p': return <p key={i} className="my-4 text-[18px] leading-[1.7]"><Inline text={b.text} /></p>
          case 'h': return <h3 key={i} className="mt-10 mb-2 text-[26px] font-extrabold">{b.text}</h3>
          case 'code': return <Code key={i} {...b} />
          case 'callout': return (
            <aside key={i} className="my-6 rounded-2xl border-2 border-ink px-5 py-4" style={{ background: TONES[b.tone].bg }}>
              <strong>{TONES[b.tone].label}: </strong><Inline text={b.text} />
            </aside>
          )
          case 'quiz': return <Quiz key={i} {...b} />
          case 'reveal': return <Reveal key={i} {...b} />
          case 'steps': return <Steps key={i} {...b} />
          case 'flip': return <Flip key={i} {...b} />
          case 'widget': { const W = WIDGETS[b.name]; return <W key={i} /> }
        }
      })}
    </>
  )
}
