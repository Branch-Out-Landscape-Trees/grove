/**
 * Bare branches growing up from the bottom edge, drawn in code. Each tree splits again and again, a nod to the name
 * "Branch Out". The shape comes from a fixed seed, so it looks the same on every visit.
 */
function mulberry32(seed: number) {
  return () => {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const WIDTH = 1200
const HEIGHT = 520
const MAX_DEPTH = 8

function buildTrees() {
  const random = mulberry32(2026)
  // One list of segments per depth, so thinner branches can be drawn with a thinner line
  const byDepth: string[][] = Array.from({ length: MAX_DEPTH }, () => [])

  function grow(x: number, y: number, angle: number, length: number, depth: number) {
    if (depth >= MAX_DEPTH || length < 5) return
    const x2 = x + Math.cos(angle) * length
    const y2 = y - Math.sin(angle) * length
    byDepth[depth].push(`M${x.toFixed(1)} ${y.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}`)
    const count = depth < 2 ? 2 : random() > 0.3 ? 2 : 3
    for (let i = 0; i < count; i++) {
      const spread = (i - (count - 1) / 2) * (0.5 + random() * 0.3) + (random() - 0.5) * 0.25
      grow(x2, y2, angle + spread, length * (0.7 + random() * 0.1), depth + 1)
    }
  }

  for (const [x, length] of [
    [140, 70],
    [560, 84],
    [1000, 76],
  ] as const) {
    grow(x, HEIGHT, Math.PI / 2 + (random() - 0.5) * 0.15, length, 0)
  }
  return byDepth.map(segments => segments.join(""))
}

const TREES = buildTrees()

export default function Branches({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      preserveAspectRatio="xMidYMax slice"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
    >
      {TREES.map((d, depth) => (
        <path key={depth} d={d} strokeWidth={Math.max(0.8, 5 - depth * 0.6)} vectorEffect="non-scaling-stroke" />
      ))}
    </svg>
  )
}
