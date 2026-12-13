'use client'

import {useCallback, useEffect, useRef, useState, type KeyboardEvent, type ReactNode} from 'react'

import {Reveal} from '@/components/motion/Reveal'

import {useDragScroll} from './useDragScroll'

interface CarouselProps {
  /** One server-rendered element per slide. */
  slides: ReactNode[]
  /** Screen reader name of the carousel (the section heading). */
  ariaLabel?: string
  previousLabel?: string
  nextLabel?: string
  /** Classes for each slide: its width and snapping. */
  slideClassName: string
  /** Classes for the track, such as the gap between slides. */
  trackClassName?: string
}

export function Arrow({direction}: {direction: 'previous' | 'next'}) {
  return (
    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none" className={direction === 'previous' ? '' : 'rotate-180'}>
      <path d="M16 10H4m0 0 5-5m-5 5 5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/**
 * Horizontally scrolling row. A mouse can drag it (it keeps gliding when let go); touch screens scroll and
 * snap natively. The track is focusable, so the arrow keys scroll it, and the buttons move one slide at a time.
 */
export function Carousel({
  slides,
  ariaLabel,
  previousLabel,
  nextLabel,
  slideClassName,
  trackClassName = 'gap-4',
}: CarouselProps) {
  const trackRef = useRef<HTMLUListElement>(null)
  const glideTo = useDragScroll(trackRef)
  const [state, setState] = useState({canPrevious: false, canNext: slides.length > 1, start: 0, size: 1})

  const measure = useCallback(() => {
    const track = trackRef.current
    if (!track) return
    const max = track.scrollWidth - track.clientWidth
    const size = track.scrollWidth > 0 ? Math.min(1, track.clientWidth / track.scrollWidth) : 1
    const progress = max > 0 ? track.scrollLeft / max : 0
    const canPrevious = track.scrollLeft > 4
    const canNext = track.scrollLeft < max - 4
    track.style.setProperty('--fade-left', canPrevious ? '7%' : '0%')
    track.style.setProperty('--fade-right', canNext ? '90%' : '100%')
    setState({canPrevious, canNext, start: progress * (1 - size), size})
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
    glideTo(target.offsetLeft - items[0].offsetLeft)
  }

  const onKeyDown = (event: KeyboardEvent<HTMLUListElement>) => {
    if (event.key === 'Home' || event.key === 'End') {
      event.preventDefault()
      glideTo(event.key === 'Home' ? 0 : (trackRef.current?.scrollWidth ?? 0))
    }
  }

  const button = (direction: 'previous' | 'next') => (
    <button
      type="button"
      aria-label={direction === 'previous' ? previousLabel : nextLabel}
      disabled={direction === 'previous' ? !state.canPrevious : !state.canNext}
      onClick={() => scrollByOne(direction === 'previous' ? -1 : 1)}
      className="flex size-9 cursor-pointer items-center justify-center rounded-full text-fg-muted transition-opacity duration-150 hover:text-fg disabled:cursor-default disabled:opacity-30"
    >
      <Arrow direction={direction} />
    </button>
  )

  return (
    <div>
      <ul
        ref={trackRef}
        tabIndex={0}
        aria-label={ariaLabel}
        aria-roledescription="carousel"
        data-cursor={state.size < 1 ? 'drag' : undefined}
        onScroll={measure}
        onKeyDown={onKeyDown}
        className={`drag-row relative m-0 flex list-none snap-x snap-mandatory overflow-x-auto overscroll-x-contain p-0 select-none [scrollbar-width:none] pointer-fine:snap-none [&::-webkit-scrollbar]:hidden ${trackClassName}`}
      >
        {slides.map((slide, index) => (
          <Reveal as="li" key={index} className={`flex-none snap-start ${slideClassName}`}>
            {slide}
          </Reveal>
        ))}
      </ul>
      {state.size < 1 && (
        <div className="mt-8 flex items-center justify-center gap-6">
          {button('previous')}
          <div aria-hidden="true" className="relative h-[3px] w-[min(520px,50vw)] overflow-hidden rounded-full bg-white/10">
            <div
              className="absolute inset-y-0 rounded-full bg-fg-subtle"
              style={{left: `${state.start * 100}%`, width: `${state.size * 100}%`}}
            />
          </div>
          {button('next')}
        </div>
      )}
    </div>
  )
}
