'use client'

import {useEffect, useRef, useState, type ComponentProps, type ElementType} from 'react'

type RevealProps<T extends ElementType> = Omit<ComponentProps<T>, 'as' | 'effect' | 'delay'> & {
  as?: T
  /** `scale`: settles from slightly larger. `rise`: fades in while moving up. */
  effect?: 'scale' | 'rise'
  /** Milliseconds. */
  delay?: number
}

/**
 * Animates its element in, once, when it scrolls into view. The starting look is in globals.css
 * and only applies with JavaScript on and reduced motion off, so content is never left hidden.
 */
export function Reveal<T extends ElementType = 'div'>({as, effect = 'scale', delay, style, ...props}: RevealProps<T>) {
  const Tag = (as ?? 'div') as ElementType
  const ref = useRef<HTMLElement>(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return
    const observer = new IntersectionObserver(
      (entries) => {
        // Updates can arrive together, so any of them counts.
        if (!entries.some((entry) => entry.isIntersecting)) return
        setShown(true)
        observer.disconnect()
      },
      {threshold: effect === 'rise' ? 0.08 : 0},
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [effect])

  return (
    <Tag
      ref={ref}
      data-reveal={effect}
      data-shown={shown || undefined}
      style={delay ? {...style, transitionDelay: `${delay}ms`} : style}
      {...props}
    />
  )
}
