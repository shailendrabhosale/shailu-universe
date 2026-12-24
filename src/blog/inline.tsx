import type { ReactNode } from 'react'

/** Tiny, safe inline formatter: **bold**, `code`, [text](https://...). Builds React nodes, never HTML strings. */
export function Inline({ text }: { text: string }) {
  const out: ReactNode[] = []
  const re = /\*\*(.+?)\*\*|`([^`]+)`|\[([^\]]+)\]\((https:\/\/[^)\s]+)\)/g
  let last = 0
  let m: RegExpExecArray | null
  let k = 0
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index))
    if (m[1] !== undefined) out.push(<strong key={k++}>{m[1]}</strong>)
    else if (m[2] !== undefined) out.push(<code key={k++}>{m[2]}</code>)
    else if (m[3] !== undefined && m[4]) out.push(<a key={k++} href={m[4]} target="_blank" rel="noopener noreferrer" className="underline decoration-2 underline-offset-2">{m[3]}</a>)
    last = re.lastIndex
  }
  if (last < text.length) out.push(text.slice(last))
  return <>{out}</>
}

export const plain = (text: string) => text.replace(/\*\*(.+?)\*\*/g, '$1').replace(/`([^`]+)`/g, '$1').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
