'use client'

import {useEffect, useRef, useState, type ReactNode} from 'react'

import {Reveal} from '@/components/motion/Reveal'

import {Arrow} from '../moduleCarousel/Carousel'

/** The photo changes while the panel covers it, halfway through the wipe (see globals.css). */
const WIPE_COVER_MS = 260

interface StoriesProps {
  scenes: {
    key: string
    label?: string | null
    title?: string | null
    caption?: string | null
    description?: string | null
  }[]
  /** Server-rendered photos, in the same order as `scenes`. */
  images: ReactNode[]
  /** Label and heading, left of the arrows. */
  header: ReactNode
  previousLabel?: string
  nextLabel?: string
}

/**
 * One story at a time: the quote builds up word by word while a panel wipes across the photo.
 * Every story is in the HTML; the ones not showing are invisible and skipped by screen readers.
 */
export function Stories({scenes, images, header, previousLabel, nextLabel}: StoriesProps) {
  const [active, setActive] = useState(0)
  const [photo, setPhoto] = useState(0)
  // Counts the changes: 0 until the visitor uses an arrow, so the first story doesn't animate in.
  const [changes, setChanges] = useState(0)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => () => clearTimeout(timer.current), [])

  const go = (step: 1 | -1) => {
    const next = (active + step + scenes.length) % scenes.length
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setActive(next)
    setChanges((count) => count + 1)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setPhoto(next), reduced ? 0 : WIPE_COVER_MS)
  }

  const button = (direction: 'previous' | 'next') => (
    <button
      type="button"
      aria-label={direction === 'previous' ? previousLabel : nextLabel}
      onClick={() => go(direction === 'previous' ? -1 : 1)}
      className="flex size-12 flex-none cursor-pointer items-center justify-center rounded-full bg-accent text-on-accent transition-[background-color,transform] duration-150 hover:bg-accent-hover active:scale-95"
    >
      <Arrow direction={direction} />
    </button>
  )

  return (
    <div>
      <div className="mb-10 flex flex-wrap items-end justify-between gap-x-8 gap-y-6">
        <Reveal className="min-w-0 flex-1 origin-left basis-[420px]">{header}</Reveal>
        {scenes.length > 1 && (
          <div className="flex flex-none gap-3">
            {button('previous')}
            {button('next')}
          </div>
        )}
      </div>

      <Reveal className="grid gap-4 md:grid-cols-[minmax(0,1fr)_clamp(240px,29vw,412px)]">
        {/* The stories share one grid cell, so the card always fits the longest. */}
        <div aria-live="polite" className="card-surface grid min-h-[320px] p-6 sm:p-8 md:min-h-[462px]">
          {scenes.map((scene, index) => {
            const isActive = index === active
            const animate = isActive && changes > 0
            return (
              <article
                key={scene.key}
                aria-hidden={!isActive}
                className={`col-start-1 row-start-1 flex flex-col gap-8 ${isActive ? '' : 'invisible'}`}
              >
                {scene.label && <p className="type-eyebrow">{scene.label}</p>}
                <p key={animate ? changes : 'still'} className="type-subtitle my-auto max-w-[760px] text-fg">
                  {animate ? <Words text={scene.description ?? ''} /> : scene.description}
                </p>
                <div>
                  <h3 className="text-[16px] leading-[1.6] font-normal text-fg">{scene.title}</h3>
                  {scene.caption && <p className="type-small text-fg-subtle">{scene.caption}</p>}
                </div>
              </article>
            )
          })}
        </div>

        <div className="relative min-h-[320px] overflow-hidden rounded-[24px] bg-surface">
          {images.map((image, index) => (
            <div key={scenes[index].key} aria-hidden={index !== photo} className={`absolute inset-0 ${index === photo ? '' : 'invisible'}`}>
              {image}
            </div>
          ))}
          {changes > 0 && <span key={changes} aria-hidden="true" className="story-wipe absolute inset-0 bg-[#181818]" />}
        </div>
      </Reveal>
    </div>
  )
}

function Words({text}: {text: string}) {
  return text.split(/(\s+)/).map((part, index) =>
    // Every other part is the space between two words.
    index % 2 ? (
      part
    ) : (
      <span key={index} className="story-word" style={{animationDelay: `${(index / 2) * 18}ms`}}>
        {part}
      </span>
    ),
  )
}
