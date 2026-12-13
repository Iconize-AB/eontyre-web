'use client'

import {useEffect, useRef, useState} from 'react'

import type {SvgLetters} from '@/lib/svg-letters'

/** The footer logo. Its letters rise one after another each time it comes into view. */
export function Wordmark({viewBox, letters, title}: SvgLetters & {title: string}) {
  const ref = useRef<SVGSVGElement>(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return
    const observer = new IntersectionObserver(
      (entries) => {
        // Updates can arrive together; the last one is current.
        const entry = entries[entries.length - 1]
        if (!entry.isIntersecting) setShown(false)
        else if (entry.intersectionRatio >= 0.15) setShown(true)
      },
      {threshold: [0, 0.15]},
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <svg ref={ref} role="img" aria-label={title} viewBox={viewBox} fill="#fff" data-shown={shown || undefined} className="wordmark block h-auto w-full overflow-hidden">
      {letters.map((d, index) => (
        <path key={index} d={d} style={{transitionDelay: shown ? `${index * 35}ms` : undefined}} />
      ))}
    </svg>
  )
}
