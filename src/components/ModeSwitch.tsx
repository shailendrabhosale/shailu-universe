import { useEffect, useId, useRef, useState } from 'react'
import { MODES, MODE_INFO, setMode, useMode } from '../theme/mode'

/**
 * Colour mode picker: a button with the four modes as one tile, opening a small panel of radios.
 * Native radios give arrow keys; Escape and a click outside close it. Each option is drawn in its own palette.
 */
export function ModeSwitch() {
  const mode = useMode()
  const [open, setOpen] = useState(false)
  const wrap = useRef<HTMLDivElement>(null)
  const btn = useRef<HTMLButtonElement>(null)
  const panelId = useId()

  useEffect(() => {
    if (!open) return
    wrap.current?.querySelector<HTMLInputElement>('input:checked')?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setOpen(false); btn.current?.focus() }
    }
    const onDown = (e: PointerEvent) => {
      if (wrap.current && !wrap.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onDown)
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('pointerdown', onDown) }
  }, [open])

  return (
    <div ref={wrap} className="mode-switch relative shrink-0">
      <button ref={btn} type="button" className="mode-btn" aria-expanded={open} aria-controls={panelId}
        aria-label={`Colour mode: ${MODE_INFO[mode].label}`} onClick={() => setOpen(o => !o)}>
        <span className="chip4" aria-hidden="true">{MODES.map(m => <i key={m} data-mode={m} />)}</span>
        <span className="mode-name" aria-hidden="true">{MODE_INFO[mode].label}</span>
      </button>
      <div id={panelId} className="mode-panel" hidden={!open}>
        <fieldset>
          <legend>Colour mode</legend>
          {MODES.map(m => (
            <label key={m} data-mode={m}>
              <input type="radio" name="colour-mode" value={m} checked={mode === m}
                onChange={e => setMode(m, e.currentTarget.closest('label'))} />
              <span className="swatches" aria-hidden="true"><i /><i /><i /></span>
              <span className="grid leading-tight">
                <span className="font-semibold">{MODE_INFO[m].label}</span>
                <span className="mode-hint">{MODE_INFO[m].hint}</span>
              </span>
            </label>
          ))}
        </fieldset>
      </div>
    </div>
  )
}
