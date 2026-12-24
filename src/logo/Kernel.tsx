import { useEffect, useRef } from 'react'
import { LEFT, TILES, flat, flatB } from './tiles'
import { playIntro } from './intro'
import './kernel.css'

/** The Kernel mark. The finished logo is plain markup; with play="load" it builds itself once per visit. */
export function Kernel({ play, label, className = '' }: { play?: 'load'; label?: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    if (play !== 'load' || !ref.current) return
    return playIntro(ref.current)
  }, [play])
  return (
    <span ref={ref} className={`kernel ${className}`} data-state="done" data-play={play}
      role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      {TILES.map((id) => (
        <span key={id} className="k-cell" data-id={id}>
          <span className="k-s"><svg viewBox="0 0 100 100" aria-hidden="true"><path className="k-i" d={flat(id)} /></svg></span>
          {LEFT.includes(id) && <span className="k-b"><svg viewBox="0 0 100 100" aria-hidden="true"><path className="k-i" d={flatB} /></svg></span>}
        </span>
      ))}
      <span className="k-cell" data-id="11"><i className="k-core" /></span>
    </span>
  )
}
