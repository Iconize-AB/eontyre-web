'use client'

import {stegaClean} from 'next-sanity'
import {useEffect, useRef} from 'react'

import {useLocale} from '@/i18n/LocaleProvider'

const DURATION = 1400

/**
 * Counts from zero to a number like "04" or "120+" when it scrolls into view. Other text is shown as is.
 * `grouped` shows whole numbers with the language's thousands separator ("2 400 000", "2,400,000").
 */
export function CountUp({value, grouped = false}: {value: string; grouped?: boolean}) {
  const ref = useRef<HTMLSpanElement>(null)
  const locale = useLocale()
  const format = (number: number) => (grouped ? new Intl.NumberFormat(locale).format(number) : String(number))
  const clean = stegaClean(value).replace(/[\s\u00a0,.]/g, '')
  const shown = grouped && /^\d{1,12}$/.test(clean) ? format(Number(clean)) : value

  useEffect(() => {
    const element = ref.current
    const match = /^(\d{1,12})(\D.*)?$/.exec(grouped ? clean : stegaClean(value))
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
          element.textContent = progress < 1 ? (grouped ? format(current) : String(current).padStart(width, '0')) + suffix : shown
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
      element.textContent = shown
    }
    // `format` follows `locale` and `grouped`.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, shown, grouped, clean, locale])

  return <span ref={ref}>{shown}</span>
}
