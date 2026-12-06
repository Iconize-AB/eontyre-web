'use client'

import {useEffect, useState} from 'react'

const TYPE_MS = 55
const HOLD_MS = 2000
const GAP_MS = 450

interface AiComposerProps {
  prompts: string[]
  label: string
  placeholder: string
}

/**
 * A decorative AI chat box. Types the example questions one after another, holds each for a moment,
 * clears it and moves on. With reduced motion (or no JavaScript) the first question is shown as is.
 */
export function AiComposer({prompts, label, placeholder}: AiComposerProps) {
  const [text, setText] = useState(prompts[0] ?? '')
  const [animated, setAnimated] = useState(false)

  useEffect(() => {
    if (prompts.length === 0) return
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (query.matches) return

    let timer: ReturnType<typeof setTimeout>
    let promptIndex = 0
    let length = prompts[0].length
    let typing = false

    const step = () => {
      setAnimated(true)
      const prompt = prompts[promptIndex]
      if (typing) {
        length += 1
        setText(prompt.slice(0, length))
        if (length >= prompt.length) {
          typing = false
          timer = setTimeout(step, HOLD_MS)
        } else {
          timer = setTimeout(step, TYPE_MS)
        }
      } else {
        // Hold is over: clear, then start on the next question.
        setText('')
        promptIndex = (promptIndex + 1) % prompts.length
        length = 0
        typing = true
        timer = setTimeout(step, GAP_MS)
      }
    }
    // The first question is already on screen; hold it, then start cycling.
    timer = setTimeout(step, HOLD_MS)
    return () => clearTimeout(timer)
  }, [prompts])

  return (
    <div className="absolute left-1/2 top-[43.3%] z-[2] w-[min(560px,calc(100%-32px))] -translate-x-1/2 rounded-[24px] bg-surface p-6 shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
      <ul className="sr-only">
        {prompts.map((prompt) => (
          <li key={prompt}>{prompt}</li>
        ))}
      </ul>
      <div aria-hidden="true" className="flex min-h-10 items-start text-[16px] leading-[1.6] text-fg-subtle">
        {text ? <span>{text}</span> : placeholder ? <span>{placeholder}</span> : null}
        {animated ? <span className="ml-px mt-[5px] inline-block h-[1.1em] w-px animate-pulse bg-fg" /> : null}
      </div>
      <div className="mt-6 flex items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3">
          <svg aria-hidden="true" viewBox="0 0 20 20" className="size-[18px] flex-none text-fg-subtle" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
            <path d="M10 4v12M4 10h12" />
          </svg>
          {label ? <span className="truncate text-[13px] leading-[1.5] text-fg-subtle">{label}</span> : null}
        </div>
        <span aria-hidden="true" className="flex size-9 flex-none items-center justify-center rounded-full bg-accent text-on-accent">
          <svg viewBox="0 0 20 20" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M10 15.5V4.8M5.5 9.3 10 4.8l4.5 4.5" />
          </svg>
        </span>
      </div>
    </div>
  )
}
