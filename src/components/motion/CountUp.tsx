'use client'

import {stegaClean} from 'next-sanity'
import {useEffect, useRef} from 'react'

const DURATION = 1400

/** Counts from zero to a number like "04" or "120+" when it scrolls into view. Other text is shown as is. */
export function CountUp({value}: {value: string}) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const element = ref.current
    const match = /^(\d{1,8})(\D.*)?$/.exec(stegaClean(value))
    if (!element || !match || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const [, digits, suffix = ''] = match
    const width = digits.startsWith('0') ? digits.length : 1
    let frame = 0

    const observer = new IntersectionObserver(
      (entries) => {
        // Updates can arrive together, so any of them counts.
        if (!entries.some((entry) => entry.isIntersecting)) return
        observer.disconnect()
        const start = performance.now()
        const tick = (now: number) => {
          const progress = Math.min(Math.max(now - start, 0) / DURATION, 1)
          const current = Math.round(Number(digits) * (1 - (1 - progress) ** 3))
          element.textContent = progress < 1 ? String(current).padStart(width, '0') + suffix : value
          if (progress < 1) frame = requestAnimationFrame(tick)
        }
        frame = requestAnimationFrame(tick)
      },
      {threshold: 0.6},
    )
    observer.observe(element)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      element.textContent = value
    }
  }, [value])

  return <span ref={ref}>{value}</span>
}
