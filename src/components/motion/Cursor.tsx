'use client'

import {useEffect, useRef, useState} from 'react'

/** Set with `data-cursor` on an element: a button that leads on, the newsletter button, or a draggable row. */
type Mode = 'idle' | 'cta' | 'plus' | 'drag'

const STIFFNESS = 450
const DAMPING = 38
const MASS = 0.55

const icons: Record<Exclude<Mode, 'idle'>, string> = {
  cta: 'M7 17 17 7M9 7h8v8',
  plus: 'M5 12h14M12 5v14',
  drag: 'M4 12h16M8 8l-4 4 4 4M16 8l4 4-4 4',
}

/**
 * A dot that trails the mouse and turns into a small icon over buttons and draggable rows.
 * Decorative: the normal cursor stays, and touch screens and reduced motion don't get it.
 */
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null)
  const [mode, setMode] = useState<Mode>('idle')
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (
      !element ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches
    )
      return

    const position = {x: 0, y: 0, vx: 0, vy: 0}
    const target = {x: 0, y: 0}
    let pointer: {x: number; y: number} | null = null
    let frame = 0
    let last = 0

    const tick = (now: number) => {
      // Small fixed steps keep the spring steady when frames are late.
      const steps = Math.min(Math.max(Math.round((now - last) / 4), 1), 12)
      last = now
      for (let i = 0; i < steps; i++) {
        position.vx += ((STIFFNESS * (target.x - position.x) - DAMPING * position.vx) / MASS) * 0.004
        position.vy += ((STIFFNESS * (target.y - position.y) - DAMPING * position.vy) / MASS) * 0.004
        position.x += position.vx * 0.004
        position.y += position.vy * 0.004
      }
      element.style.transform = `translate(${position.x}px, ${position.y}px)`
      const moving = Math.hypot(target.x - position.x, target.y - position.y) > 0.1 || Math.hypot(position.vx, position.vy) > 1
      frame = moving ? requestAnimationFrame(tick) : 0
    }

    const follow = () => {
      if (!pointer) return
      const hovered = document.elementFromPoint(pointer.x, pointer.y)?.closest<HTMLElement>('[data-cursor]')
      const next = (hovered?.dataset.cursor as Mode | undefined) ?? 'idle'
      setMode(next)
      if (hovered && (next === 'cta' || next === 'plus')) {
        const rect = hovered.getBoundingClientRect()
        target.x = rect.right - 3
        target.y = rect.top + 3
      } else {
        target.x = pointer.x
        target.y = pointer.y + (next === 'drag' ? -30 : 20)
      }
      if (!frame) {
        last = performance.now()
        frame = requestAnimationFrame(tick)
      }
    }

    const onMove = (event: PointerEvent) => {
      const first = !pointer
      pointer = {x: event.clientX, y: event.clientY}
      if (first) Object.assign(position, {x: event.clientX, y: event.clientY + 20})
      setVisible(true)
      follow()
    }
    const onLeave = () => setVisible(false)

    window.addEventListener('pointermove', onMove, {passive: true})
    window.addEventListener('scroll', follow, {passive: true})
    document.documentElement.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('scroll', follow)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  const onButton = mode === 'cta' || mode === 'plus'
  const size = onButton ? 34 : mode === 'drag' ? 48 : 14

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none fixed top-0 left-0 z-[60] ${onButton ? '' : 'mix-blend-difference'}`}
    >
      <div
        className={`flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border transition-[width,height,opacity] duration-250 ${
          onButton ? 'border-[#eef0f2] bg-black text-white' : 'border-transparent bg-white text-black'
        }`}
        style={{width: size, height: size, opacity: visible ? 1 : 0}}
      >
        {mode !== 'idle' && (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d={icons[mode]} />
          </svg>
        )}
      </div>
    </div>
  )
}
