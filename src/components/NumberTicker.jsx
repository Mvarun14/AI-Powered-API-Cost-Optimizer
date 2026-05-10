import { useEffect, useRef, useState } from 'react'

export default function NumberTicker({
  value,
  prefix = '',
  suffix = '',
  decimals = 0,
  duration = 900,
}) {
  const [shown, setShown] = useState(0)
  const fromRef = useRef(0)

  useEffect(() => {
    let raf
    let start = null
    const from = fromRef.current
    const to = Number(value) || 0

    const step = (t) => {
      if (!start) start = t
      const k = Math.min(1, (t - start) / duration)
      const eased = 1 - Math.pow(1 - k, 3)
      const next = from + (to - from) * eased
      setShown(next)
      if (k < 1) raf = requestAnimationFrame(step)
      else fromRef.current = to
    }

    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [value, duration])

  return (
    <span>
      {prefix}
      {shown.toLocaleString(undefined, {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })}
      {suffix}
    </span>
  )
}
