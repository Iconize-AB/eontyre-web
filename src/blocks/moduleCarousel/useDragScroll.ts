import {useCallback, useEffect, useRef, type RefObject} from 'react'

/**
 * Lets a mouse drag a horizontally scrolling row, with a short glide after letting go.
 * Returns a function that eases the row to a position. Touch scrolling is left to the browser.
 */
export function useDragScroll(ref: RefObject<HTMLElement | null>) {
  const glide = useRef<(left: number) => void>(() => {})

  useEffect(() => {
    const track = ref.current
    if (!track) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    let target = 0
    let dragging = false
    let moved = false
    let startX = 0
    let startLeft = 0
    let lastX = 0
    let lastTime = 0
    let speed = 0

    const step = () => {
      const distance = target - track.scrollLeft
      if (reduced.matches || Math.abs(distance) < 1) {
        track.scrollLeft = target
        track.style.scrollSnapType = ''
        frame = 0
        return
      }
      // scrollLeft rounds to whole pixels, so always move at least one.
      const move = distance * (dragging ? 0.24 : 0.12)
      track.scrollLeft += Math.abs(move) < 1 ? Math.sign(distance) : move
      frame = requestAnimationFrame(step)
    }
    const glideTo = (left: number) => {
      target = Math.round(Math.max(0, Math.min(track.scrollWidth - track.clientWidth, left)))
      // Snapping would fight the glide on touch screens; it comes back at the end.
      track.style.scrollSnapType = 'none'
      if (!frame) frame = requestAnimationFrame(step)
    }
    const stop = () => {
      cancelAnimationFrame(frame)
      frame = 0
      track.style.scrollSnapType = ''
    }
    glide.current = glideTo

    const onDown = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || event.button !== 0) return
      stop()
      dragging = true
      moved = false
      speed = 0
      startX = lastX = event.clientX
      startLeft = track.scrollLeft
      lastTime = performance.now()
      track.style.cursor = 'grabbing'
    }
    const onMove = (event: PointerEvent) => {
      if (!dragging) return
      const distance = event.clientX - startX
      if (!moved && Math.abs(distance) > 4) {
        moved = true
        track.setPointerCapture(event.pointerId)
      }
      if (!moved) return
      const now = performance.now()
      speed = (lastX - event.clientX) / Math.max(8, now - lastTime)
      lastX = event.clientX
      lastTime = now
      glideTo(startLeft - distance)
    }
    const onUp = () => {
      if (!dragging) return
      dragging = false
      track.style.cursor = ''
      if (moved) glideTo(target + (performance.now() - lastTime < 100 ? speed * 160 : 0))
    }
    // A drag that ends on a link must not open it.
    const onClick = (event: MouseEvent) => {
      if (!moved) return
      event.preventDefault()
      event.stopPropagation()
      moved = false
    }
    const onDragStart = (event: DragEvent) => event.preventDefault()

    track.addEventListener('pointerdown', onDown)
    track.addEventListener('pointermove', onMove)
    track.addEventListener('pointerup', onUp)
    track.addEventListener('pointercancel', onUp)
    track.addEventListener('wheel', stop, {passive: true})
    track.addEventListener('click', onClick, true)
    track.addEventListener('dragstart', onDragStart)
    return () => {
      stop()
      glide.current = () => {}
      track.removeEventListener('pointerdown', onDown)
      track.removeEventListener('pointermove', onMove)
      track.removeEventListener('pointerup', onUp)
      track.removeEventListener('pointercancel', onUp)
      track.removeEventListener('wheel', stop)
      track.removeEventListener('click', onClick, true)
      track.removeEventListener('dragstart', onDragStart)
    }
  }, [ref])

  return useCallback((left: number) => glide.current(left), [])
}
