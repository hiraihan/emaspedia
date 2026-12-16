import { useEffect, useRef, useState } from 'react'
import { useInView, useReducedMotion } from 'framer-motion'
import { formatNumber } from '../../utils/format'

export default function StatCounter({
  value,
  prefix = '',
  suffix = '',
  decimals = 0,
  duration = 1600,
  className = '',
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })
  const reduceMotion = useReducedMotion()
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!isInView || reduceMotion) return undefined

    let frame
    const start = performance.now()

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(value * eased)
      if (progress < 1) frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [isInView, value, duration, reduceMotion])

  return (
    <span ref={ref} className={className}>
      {prefix}
      {formatNumber(reduceMotion ? value : display, decimals)}
      {suffix}
    </span>
  )
}
