import { useMemo } from 'react'
import { contours } from 'd3-contour'
import { line, curveBasisClosed } from 'd3-shape'

/**
 * Hypsometric (height-tinted) contour map, generated once from a fixed seed so
 * every visitor and every build sees the same terrain. Pure decoration.
 * Sea sits along the bottom-right; peaks rise toward snow.
 */
const W = 160
const H = 84
const SCALE = 10 // output viewBox is 1600 x 840

// Sea -> shore -> meadows -> sand -> clay -> rock -> snow. Index 0 is the sea (background).
export const BANDS = [
  '#9fd8e6', '#c4ebef', '#f4ecc9', '#d3ecc4', '#b5e0aa', '#97d19b',
  '#c9e29a', '#f1d98b', '#f5c07e', '#eda274', '#e08a6f', '#cdb3dd', '#e3d6f0', '#f4eef9',
] as const

function rng(seed: number) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function field(seed: number) {
  const r = rng(seed)
  const peaks = Array.from({ length: 18 }, () => ({
    x: 4 + r() * (W - 24), y: r() * H, h: 0.35 + r() * 0.9, s: 5 + r() * 11,
  }))
  const v = new Float64Array(W * H)
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      let z = 0.55 + 0.16 * Math.sin(x / 11 + y / 19) + 0.12 * Math.cos(y / 8 - x / 23)
        + 0.07 * Math.sin(x / 4.3 - y / 6.1) + 0.05 * Math.cos(x / 3.1 + y / 5.7)
      for (const p of peaks) z += p.h * Math.exp(-((x - p.x) ** 2 + (y - p.y) ** 2) / (2 * p.s * p.s))
      // sea: falls away toward the bottom-right corner
      const d = Math.hypot((x - W) / W, (y - H) / H)
      z -= 1.15 * Math.max(0, 0.42 - d) / 0.42
      v[y * W + x] = z
    }
  }
  return v
}

const toPath = line<[number, number]>().x(p => p[0] * SCALE).y(p => p[1] * SCALE).curve(curveBasisClosed)

export function Topo({ seed = 11, className, tinted = true }: { seed?: number; className?: string; tinted?: boolean }) {
  const layers = useMemo(() => {
    const values = Array.from(field(seed))
    const sorted = [...values].sort((a, b) => a - b)
    // thresholds by quantile so each colour band gets a fair share of the map
    const n = BANDS.length - 1
    const q = (p: number) => sorted[Math.min(sorted.length - 1, Math.floor(p * sorted.length))]!
    const thresholds = Array.from({ length: n }, (_, i) => q(0.1 + (i * 0.89) / n))
    return contours().size([W, H]).thresholds(thresholds)(values).map((mp, i) => ({
      fill: BANDS[i + 1]!,
      major: i % 3 === 2,
      d: mp.coordinates.flatMap(poly => poly.map(ring => toPath(ring as [number, number][]) ?? '')).join(''),
    }))
  }, [seed])

  return (
    <svg className={className} viewBox={`0 0 ${W * SCALE} ${H * SCALE}`} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {tinted && <rect width={W * SCALE} height={H * SCALE} fill={BANDS[0]} />}
      {tinted && layers.map((l, i) => <path key={`f${i}`} d={l.d} fill={l.fill} fillRule="evenodd" />)}
      {layers.map((l, i) => (
        <path key={`s${i}`} d={l.d} fill="none" stroke={tinted ? 'rgba(22,36,27,.22)' : 'var(--contour)'}
          strokeWidth={l.major ? 1.8 : 0.9} vectorEffect="non-scaling-stroke" />
      ))}
    </svg>
  )
}
