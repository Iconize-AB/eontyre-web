'use client'

import {useCallback, useEffect, useRef, useState, type KeyboardEvent, type ReactNode} from 'react'

interface CarouselProps {
  /** One server-rendered element per slide. */
  slides: ReactNode[]
  /** Screen reader name of the carousel (the section heading). */
  ariaLabel?: string
  previousLabel?: string
  nextLabel?: string
  /** Classes for each slide: its width and snapping. */
  slideClassName: string
  /** `header`: arrows sit to the right of `header`. `footer`: a thin progress line sits under the track. */
  controls: 'header' | 'footer'
  /** Heading row, rendered left of the arrows when `controls` is `header`. */
  header?: ReactNode
  /** Classes for the track, such as the gap between slides. */
  trackClassName?: string
}

function Arrow({direction}: {direction: 'previous' | 'next'}) {
  return (
    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none" className={direction === 'previous' ? '' : 'rotate-180'}>
      <path d="M16 10H4m0 0 5-5m-5 5 5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/**
 * Horizontally scrolling row with CSS scroll-snap. The track is focusable, so the arrow keys scroll it;
 * the buttons move one slide at a time. Nothing animates when the visitor prefers reduced motion.
 */
export function Carousel({
  slides,
  ariaLabel,
  previousLabel,
  nextLabel,
  slideClassName,
  controls,
  header,
  trackClassName = 'gap-4',
}: CarouselProps) {
  const trackRef = useRef<HTMLUListElement>(null)
  const [state, setState] = useState({canPrevious: false, canNext: slides.length > 1, start: 0, size: 1})

  const measure = useCallback(() => {
    const track = trackRef.current
    if (!track) return
    const max = track.scrollWidth - track.clientWidth
    const size = track.scrollWidth > 0 ? Math.min(1, track.clientWidth / track.scrollWidth) : 1
    const progress = max > 0 ? track.scrollLeft / max : 0
    setState({
      canPrevious: track.scrollLeft > 4,
      canNext: track.scrollLeft < max - 4,
      start: progress * (1 - size),
      size,
    })
  }, [])

  useEffect(() => {
    measure()
    const track = trackRef.current
    if (!track) return
    const observer = new ResizeObserver(measure)
    observer.observe(track)
    return () => observer.disconnect()
  }, [measure])

  const scrollByOne = (direction: 1 | -1) => {
    const track = trackRef.current
    if (!track) return
    const items = Array.from(track.children) as HTMLElement[]
    // The slide nearest the left edge is the current one.
    const current = items.reduce(
      (best, item, index) => (Math.abs(item.offsetLeft - track.scrollLeft) < Math.abs(items[best].offsetLeft - track.scrollLeft) ? index : best),
      0,
    )
    const target = items[Math.min(items.length - 1, Math.max(0, current + direction))]
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    track.scrollTo({left: target.offsetLeft - items[0].offsetLeft, behavior: reduce ? 'auto' : 'smooth'})
  }

  const onKeyDown = (event: KeyboardEvent<HTMLUListElement>) => {
    if (event.key === 'Home' || event.key === 'End') {
      event.preventDefault()
      trackRef.current?.scrollTo({left: event.key === 'Home' ? 0 : trackRef.current.scrollWidth, behavior: 'auto'})
    }
  }

  const buttonClass =
    'flex size-12 flex-none items-center justify-center rounded-full transition-[opacity,background-color] duration-150 disabled:cursor-default disabled:opacity-30'

  const arrows = (
    <div className="flex flex-none gap-3">
      <button
        type="button"
        aria-label={previousLabel}
        disabled={!state.canPrevious}
        onClick={() => scrollByOne(-1)}
        className={`${buttonClass} bg-accent text-on-accent hover:bg-accent-hover`}
      >
        <Arrow direction="previous" />
      </button>
      <button
        type="button"
        aria-label={nextLabel}
        disabled={!state.canNext}
        onClick={() => scrollByOne(1)}
        className={`${buttonClass} bg-accent text-on-accent hover:bg-accent-hover`}
      >
        <Arrow direction="next" />
      </button>
    </div>
  )

  return (
    <div>
      {controls === 'header' && (
        <div className="mb-10 flex flex-wrap items-end justify-between gap-x-8 gap-y-6">
          <div className="min-w-0 flex-1 basis-[420px]">{header}</div>
          {arrows}
        </div>
      )}
      <ul
        ref={trackRef}
        tabIndex={0}
        aria-label={ariaLabel}
        aria-roledescription="carousel"
        onScroll={measure}
        onKeyDown={onKeyDown}
        className={`relative m-0 flex list-none snap-x snap-mandatory overflow-x-auto overscroll-x-contain p-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${trackClassName}`}
      >
        {slides.map((slide, index) => (
          <li key={index} className={`flex-none snap-start ${slideClassName}`}>
            {slide}
          </li>
        ))}
      </ul>
      {controls === 'footer' && state.size < 1 && (
        <div className="mt-8 flex items-center justify-center gap-6">
          <button
            type="button"
            aria-label={previousLabel}
            disabled={!state.canPrevious}
            onClick={() => scrollByOne(-1)}
            className="flex size-9 items-center justify-center rounded-full text-fg-muted transition-opacity duration-150 hover:text-fg disabled:cursor-default disabled:opacity-30"
          >
            <Arrow direction="previous" />
          </button>
          <div aria-hidden="true" className="relative h-[3px] w-[min(520px,50vw)] overflow-hidden rounded-full bg-white/10">
            <div
              className="absolute inset-y-0 rounded-full bg-[#3b3b3b] [@media(prefers-reduced-motion:no-preference)]:transition-[left] [@media(prefers-reduced-motion:no-preference)]:duration-150"
              style={{left: `${state.start * 100}%`, width: `${state.size * 100}%`}}
            />
          </div>
          <button
            type="button"
            aria-label={nextLabel}
            disabled={!state.canNext}
            onClick={() => scrollByOne(1)}
            className="flex size-9 items-center justify-center rounded-full text-fg-muted transition-opacity duration-150 hover:text-fg disabled:cursor-default disabled:opacity-30"
          >
            <Arrow direction="next" />
          </button>
        </div>
      )}
    </div>
  )
}
