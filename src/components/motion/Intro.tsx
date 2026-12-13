'use client'

import {useEffect, useState} from 'react'

import type {SvgLetters} from '@/lib/svg-letters'

/** Only the first visit to the home page in a page load plays the intro. Stays false on the server. */
let played = false

/** Opening curtain: the logo's letters rise, the logo shrinks into place, then the curtain lifts. CSS only. */
export function Intro({viewBox, letters}: SvgLetters) {
  const [playing, setPlaying] = useState(() => !played)

  useEffect(() => {
    played = true
  }, [])

  if (!playing) return null
  return (
    <div
      aria-hidden="true"
      className="intro"
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget) setPlaying(false)
      }}
    >
      <div className="intro-mark">
        <svg viewBox={viewBox} fill="#fff" className="mx-auto block h-auto w-full max-w-[calc((100vw-64px)/4)] overflow-hidden">
          {letters.map((d, index) => (
            <path key={index} d={d} style={{animationDelay: `${index * 35}ms`}} />
          ))}
        </svg>
      </div>
    </div>
  )
}
