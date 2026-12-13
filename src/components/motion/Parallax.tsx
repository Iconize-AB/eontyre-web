'use client'

import {useEffect, useRef, type ComponentProps} from 'react'

/** Moves its element down by a fraction of the page's scroll, so it seems further away. */
export function Parallax({speed = 0.2, ...props}: ComponentProps<'div'> & {speed?: number}) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = ref.current
    if (!element || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame = 0
    const update = () => {
      frame = 0
      element.style.transform = `translateY(${window.scrollY * speed}px)`
    }
    const onScroll = () => {
      // Nothing to see once the page has scrolled well past the hero.
      if (!frame && window.scrollY < window.innerHeight * 2) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, {passive: true})
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [speed])

  return <div ref={ref} {...props} />
}
