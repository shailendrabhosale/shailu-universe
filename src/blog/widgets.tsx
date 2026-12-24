import { useMemo, useState } from 'react'

/** Backoff visualiser: delay per attempt, with and without full jitter. */
function Backoff() {
  const [base, setBase] = useState(200)
  const [attempts, setAttempts] = useState(6)
  const [jitter, setJitter] = useState(true)
  const [seed, setSeed] = useState(1)
  const CAP = 10_000
  const rows = useMemo(() => {
    let s = seed * 9301 + 49297
    const rand = () => ((s = (s * 9301 + 49297) % 233280) / 233280)
    return Array.from({ length: attempts }, (_, i) => {
      const delay = Math.min(CAP, base * 2 ** i)
      return { i, delay, sleep: jitter ? Math.round(rand() * delay) : delay }
    })
  }, [base, attempts, jitter, seed])
  const max = Math.max(...rows.map(r => r.delay))
  return (
    <figure className="sticker p-5 my-6 bg-card">
      <figcaption className="hand text-[24px] text-[var(--vlogs-ink)]">play with it</figcaption>
      <div className="mt-3 grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1 text-[15px] font-semibold">Base delay: {base} ms
          <input type="range" min={50} max={1000} step={50} value={base} onChange={e => setBase(+e.target.value)} className="accent-[var(--vlogs)]" />
        </label>
        <label className="grid gap-1 text-[15px] font-semibold">Attempts: {attempts}
          <input type="range" min={2} max={8} value={attempts} onChange={e => setAttempts(+e.target.value)} className="accent-[var(--vlogs)]" />
        </label>
      </div>
      <div className="mt-3 flex flex-wrap gap-3 items-center">
        <label className="inline-flex items-center gap-2 font-semibold min-h-11">
          <input type="checkbox" checked={jitter} onChange={e => setJitter(e.target.checked)} className="h-5 w-5 accent-[var(--vlogs)]" /> Full jitter
        </label>
        {jitter && <button type="button" className="btn min-h-10 py-0" onClick={() => setSeed(s => s + 1)}>Roll the dice</button>}
      </div>
      <ol className="mt-4 grid gap-2">
        {rows.map(r => (
          <li key={r.i} className="grid grid-cols-[5.5rem_minmax(0,1fr)_5rem] items-center gap-3 text-[14px]">
            <span className="font-semibold">Retry {r.i + 1}</span>
            <span className="relative h-5 rounded-full bg-[var(--vlogs-tint)] border-2 border-ink overflow-hidden">
              <span className="absolute inset-y-0 left-0 bg-[var(--b0)]" style={{ width: `${(r.delay / max) * 100}%` }} />
              <span className="absolute inset-y-0 left-0 bg-[var(--vlogs)] transition-[width] duration-300" style={{ width: `${(r.sleep / max) * 100}%` }} />
            </span>
            <span className="text-right tabular-nums">{r.sleep >= 1000 ? `${(r.sleep / 1000).toFixed(1)} s` : `${r.sleep} ms`}</span>
          </li>
        ))}
      </ol>
      <p className="mt-3 text-[14px] text-ink/70">Light bar: the backoff ceiling, capped at 10 s. Dark bar: how long this client actually waits.</p>
    </figure>
  )
}

export const WIDGETS = { backoff: Backoff } as const
