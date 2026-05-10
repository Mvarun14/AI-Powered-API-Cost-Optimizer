import { seedFromString } from '@/lib/data.js'

function mulberry32(a) {
  return function () {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const COLORS = ['#ff5b1f', '#0a0a0a', '#2d4a32', '#c9a961', '#1a1626', '#d63e0a']

export default function Avatar({ seed = 'x', size = 40, name = '' }) {
  const rnd = mulberry32(seedFromString(seed))
  const c1 = COLORS[Math.floor(rnd() * COLORS.length)]
  const c2 = COLORS[Math.floor(rnd() * COLORS.length)]
  const angle = Math.floor(rnd() * 360)
  const initials = (name || seed).slice(0, 2).toUpperCase()

  return (
    <div
      className="rounded-sm overflow-hidden grid place-items-center font-display font-semibold relative"
      style={{
        width: size,
        height: size,
        background: `linear-gradient(${angle}deg, ${c1}, ${c2})`,
      }}
    >
      <span
        className="text-paper relative z-10"
        style={{ fontSize: Math.floor(size * 0.4) }}
      >
        {initials}
      </span>
    </div>
  )
}
