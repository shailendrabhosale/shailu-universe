import { useEffect, useState } from 'react'
import { line, curveCatmullRom } from 'd3-shape'
import { GLYPH } from '../components/Icon'
import { REGIONS, type RegionKey } from './regions'

export interface Waypoint { region: RegionKey; href: string; note: string; x: number; y: number; tilt?: number }

/** Where each part of the world sits on the hand-drawn map (viewBox 640 x 560). */
export const WAYPOINTS: Waypoint[] = [
  { region: 'wins', href: '#wins', note: 'wins', x: 150, y: 330, tilt: -4 },
  { region: 'gaming', href: '#gaming', note: 'what I play', x: 120, y: 150, tilt: 3 },
  { region: 'streams', href: '#streams', note: 'streams', x: 330, y: 96, tilt: -2 },
  { region: 'vlogs', href: '#vlogs', note: 'videos', x: 548, y: 200, tilt: 4 },
  { region: 'trails', href: '#trails', note: 'hikes', x: 462, y: 364, tilt: -3 },
  { region: 'blog', href: '#blog', note: 'field notes', x: 290, y: 300, tilt: -2 },
  { region: 'links', href: '#links', note: 'every link', x: 300, y: 474, tilt: 2 },
]

const START = { x: 52, y: 500 }
export const ROUTE_D = line<{ x: number; y: number }>().x(p => p.x).y(p => p.y).curve(curveCatmullRom.alpha(0.5))([START, ...WAYPOINTS]) ?? ''

export function useReducedMotion() {
  const [reduced, setReduced] = useState(true)
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const on = () => setReduced(mq.matches)
    on(); mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return reduced
}

function Peaks({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke="var(--ink)" strokeWidth={2.2} strokeLinejoin="round" strokeLinecap="round">
      <path d="M0 40 28 4l16 20 12-12 30 28z" fill="var(--b10)" />
      <path d="M20 14 28 4l8 10-4 3-4-3-4 3z" fill="var(--snow)" />
      <path d="M50 18l6-6 6 6-3 2-3-2-3 2z" fill="var(--snow)" />
    </g>
  )
}

function Waves({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`} fill="none" stroke="var(--vlogs-ink)" strokeWidth={2.4} strokeLinecap="round">
      <path d="M0 0c8-8 16-8 24 0s16 8 24 0 16-8 24 0" />
      <path d="M12 14c8-8 16-8 24 0s16 8 24 0" opacity=".6" />
    </g>
  )
}

function Tower({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`} fill="none" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
      <path d="M0 40 10 0l10 40M4 24h12M2 32h16" stroke="var(--ink)" />
      <path d="M-6 -4a14 14 0 0 1 32 0" stroke="var(--streams)" />
      <path d="M-14 -10a24 24 0 0 1 48 0" stroke="var(--streams)" opacity=".6" />
    </g>
  )
}

function Compass({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`} aria-hidden="true">
      <circle r="30" fill="var(--paper)" stroke="var(--ink)" strokeWidth="2" />
      <circle r="22" fill="none" stroke="var(--ink)" strokeWidth="1" strokeDasharray="2 4" />
      <path d="M0-24 7 0 0 24-7 0z" fill="var(--ink)" />
      <path d="M0-24 7 0H-7z" fill="var(--signal)" />
      <text y="-37" textAnchor="middle" className="hand halo" fontSize="22" fill="var(--ink)">N</text>
    </g>
  )
}

function Legend({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`} aria-hidden="true" className="map-legend">
      <rect width="150" height="104" rx="10" fill="var(--paper)" stroke="var(--ink)" strokeWidth="2" />
      <text x="12" y="24" className="hand" fontSize="21" fill="var(--ink)">legend</text>
      <path d="M14 44h26" stroke="var(--signal)" strokeWidth="4" strokeLinecap="round" strokeDasharray="1 7" />
      <text x="50" y="49" fontSize="13" fill="var(--ink)" fontFamily="var(--body)">the route</text>
      <circle cx="27" cy="66" r="8" fill="var(--gaming)" stroke="var(--ink)" strokeWidth="1.5" />
      <text x="50" y="71" fontSize="13" fill="var(--ink)" fontFamily="var(--body)">a stop</text>
      <circle cx="27" cy="88" r="7" fill="var(--token)" stroke="var(--ink)" strokeWidth="2" />
      <circle cx="27" cy="88" r="3.5" fill="var(--signal)" />
      <text x="50" y="93" fontSize="13" fill="var(--ink)" fontFamily="var(--body)">you, exploring</text>
    </g>
  )
}

/** The hero picture: a hand-drawn map of everything Shailu does. Each pin jumps to its section. */
export function WorldMap() {
  const reduced = useReducedMotion()
  return (
    <svg viewBox="0 0 640 560" className="w-full h-auto" role="group" aria-label="Map of this site's sections">
      <Peaks x={470} y={424} />
      <Peaks x={540} y={444} s={0.8} />
      <Waves x={540} y={286} />
      <Tower x={392} y={44} />
      <Compass x={56} y={58} />
      <Legend x={474} y={10} />

      <path d={ROUTE_D} fill="none" stroke="var(--paper)" strokeWidth={13} strokeLinecap="round" strokeOpacity={0.9} />
      <path d={ROUTE_D} fill="none" stroke="var(--signal)" strokeWidth={5} strokeLinecap="round" className="route" />

      <g transform={`translate(${START.x} ${START.y})`}>
        <path d="M0-14 4-4 15-4 6 3 9 14 0 7-9 14-6 3-15-4-4-4z" fill="var(--signal)" stroke="var(--ink)" strokeWidth="2" strokeLinejoin="round" />
        <text x="20" y="30" className="hand halo" fontSize="24" fill="var(--ink)">start here</text>
      </g>

      {WAYPOINTS.map(w => {
        const r = REGIONS[w.region]
        return (
          <a key={w.href} href={w.href} className="pin" aria-label={`${r.name}: ${w.note}`}>
            <g transform={`translate(${w.x} ${w.y})`}>
              <circle className="ping" r="31" fill="none" stroke={r.color} strokeWidth="2.5" />
              <g className="lift">
                <circle cx="4" cy="4" r="31" fill="var(--shadow-c)" />
                <circle className="face" r="31" fill={r.color} stroke="var(--ink)" strokeWidth="2.5" />
                <svg x={-16} y={-16} width={32} height={32} viewBox="0 0 24 24" fill="none" stroke="var(--on-region)"
                  strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={GLYPH[r.glyph]} />
                </svg>
              </g>
              <g transform={`rotate(${w.tilt ?? 0})`}>
                <text y="60" textAnchor="middle" className="hand halo" fontSize="27" fill="var(--ink)">{r.name}</text>
              </g>
            </g>
          </a>
        )
      })}

      {/* the player: a game token walking the route */}
      {!reduced && (
        <g aria-hidden="true">
          <circle r="12" fill="var(--token)" stroke="var(--ink)" strokeWidth="2.5" />
          <circle r="6" fill="var(--signal)" />
          <animateMotion dur="18s" repeatCount="indefinite" path={ROUTE_D} />
        </g>
      )}
    </svg>
  )
}
