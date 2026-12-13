'use client'

import {useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode} from 'react'

import {Reveal} from '@/components/motion/Reveal'

const STEP_MS = 5000

// Fine grain over the glow, as an inline SVG so no extra request is needed.
const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .6 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")"

interface WorkflowTabsProps {
  items: {key: string; title: string; description: string}[]
  /** Server-rendered images, in the same order as `items`. */
  images: ReactNode[]
}

/**
 * Cards on the left, the active card's image on the right. Advances by itself every
 * five seconds (paused while hovered, focused or off screen, and never with reduced motion).
 */
export function WorkflowTabs({items, images}: WorkflowTabsProps) {
  const [active, setActive] = useState(0)
  const [reduced, setReduced] = useState(true)
  const id = useId()
  const rootRef = useRef<HTMLDivElement>(null)
  const barRef = useRef<HTMLSpanElement>(null)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const holdRef = useRef({hover: false, focus: false, hidden: false})
  const count = items.length

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  // Not playing while the block is scrolled out of view.
  useEffect(() => {
    const root = rootRef.current
    if (!root || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver((entries) => {
      holdRef.current.hidden = !entries[entries.length - 1].isIntersecting
    })
    observer.observe(root)
    return () => observer.disconnect()
  }, [])

  // The timer. Restarts whenever the active card changes.
  useEffect(() => {
    if (reduced || count < 2) return
    let frame = 0
    let last = performance.now()
    let elapsed = 0
    const tick = (now: number) => {
      const hold = holdRef.current
      if (!hold.hover && !hold.focus && !hold.hidden) elapsed += Math.min(now - last, 100)
      last = now
      if (barRef.current) barRef.current.style.transform = `scaleY(${Math.min(elapsed / STEP_MS, 1)})`
      if (elapsed >= STEP_MS) {
        setActive((current) => (current + 1) % count)
        return
      }
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [active, reduced, count])

  const select = (index: number, focus = false) => {
    setActive(index)
    if (focus) tabRefs.current[index]?.focus()
  }

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const next =
      event.key === 'ArrowDown' || event.key === 'ArrowRight'
        ? (index + 1) % count
        : event.key === 'ArrowUp' || event.key === 'ArrowLeft'
          ? (index - 1 + count) % count
          : event.key === 'Home'
            ? 0
            : event.key === 'End'
              ? count - 1
              : -1
    if (next < 0) return
    event.preventDefault()
    select(next, true)
  }

  return (
    <div
      ref={rootRef}
      className="grid items-center gap-6 md:grid-cols-2"
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse') holdRef.current.hover = true
      }}
      onPointerLeave={() => (holdRef.current.hover = false)}
      onFocus={(event) => (holdRef.current.focus = event.target.matches(':focus-visible'))}
      onBlur={() => (holdRef.current.focus = false)}
    >
      <Reveal role="tablist" aria-orientation="vertical" className="flex flex-col">
        {items.map((item, index) => {
          const isActive = index === active
          return (
            <button
              key={item.key}
              ref={(element) => {
                tabRefs.current[index] = element
              }}
              type="button"
              role="tab"
              id={`${id}-tab-${index}`}
              aria-selected={isActive}
              aria-controls={`${id}-panel`}
              tabIndex={isActive ? 0 : -1}
              onClick={() => select(index)}
              onKeyDown={(event) => onKeyDown(event, index)}
              className={`relative cursor-pointer overflow-hidden rounded-lg border px-[26px] py-6 text-left transition-colors duration-300 motion-reduce:transition-none ${
                isActive
                  ? 'border-white/15 bg-surface'
                  : 'border-transparent border-t-hairline bg-transparent hover:bg-surface/50'
              }`}
            >
              <span className="block text-[10px] leading-[1.5] tracking-[0.15em] text-fg-subtle">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="mt-[10px] block text-[16px] leading-[1.6] text-fg">{item.title}</span>
              {item.description ? (
                <span className="mt-[6px] block text-[13px] leading-[1.6] text-fg-subtle">{item.description}</span>
              ) : null}
              {isActive && !reduced && count > 1 ? (
                <span aria-hidden="true" className="absolute inset-y-4 right-4 w-0.5 rounded-full bg-white/15">
                  <span
                    ref={barRef}
                    className="absolute inset-0 origin-top rounded-full bg-fg"
                    style={{transform: 'scaleY(0)'}}
                  />
                </span>
              ) : null}
            </button>
          )
        })}
      </Reveal>

      <div
        id={`${id}-panel`}
        role="tabpanel"
        aria-labelledby={`${id}-tab-${active}`}
        aria-live="polite"
        className="bg-glow relative aspect-square w-full overflow-hidden rounded-[24px] max-md:order-first"
      >
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-br from-transparent via-black/10 to-black/70" />
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-30 mix-blend-overlay"
          style={{backgroundImage: GRAIN, backgroundSize: '220px 220px'}}
        />
        {images.map((image, index) => (
          <div
            key={items[index]?.key ?? index}
            aria-hidden={index !== active}
            className={`absolute inset-0 transition-[opacity,filter] duration-1000 ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none ${
              index === active ? 'opacity-100 blur-none' : 'pointer-events-none opacity-0 blur-[20px]'
            }`}
          >
            {image}
          </div>
        ))}
      </div>
    </div>
  )
}
