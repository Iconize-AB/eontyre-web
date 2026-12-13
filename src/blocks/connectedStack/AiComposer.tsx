'use client'

import {useEffect, useState} from 'react'

const TYPE_MS = 38
const HOLD_MS = 900
const PRESS_MS = 240
const LEAVE_MS = 600

type Phase = 'typing' | 'pressed' | 'leaving'

interface AiComposerProps {
  prompts: string[]
  label: string
  placeholder: string
}

/**
 * A decorative AI chat box. Types an example question, presses the send button, blurs the question away
 * and goes on to the next. With reduced motion (or no JavaScript) the first question is shown as is.
 */
export function AiComposer({prompts, label, placeholder}: AiComposerProps) {
  const [text, setText] = useState(prompts[0] ?? '')
  const [phase, setPhase] = useState<Phase>('typing')
  const [animated, setAnimated] = useState(false)

  useEffect(() => {
    if (prompts.length === 0 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let timer: ReturnType<typeof setTimeout>
    let index = 0
    let length = 0

    const type = () => {
      setAnimated(true)
      setPhase('typing')
      setText(prompts[index].slice(0, length))
      if (length < prompts[index].length) {
        length += 1
        timer = setTimeout(type, TYPE_MS)
      } else {
        timer = setTimeout(press, HOLD_MS)
      }
    }
    const press = () => {
      setPhase('pressed')
      timer = setTimeout(leave, PRESS_MS)
    }
    const leave = () => {
      setPhase('leaving')
      timer = setTimeout(() => {
        index = (index + 1) % prompts.length
        length = 0
        type()
      }, LEAVE_MS)
    }
    timer = setTimeout(type, 0)
    return () => clearTimeout(timer)
  }, [prompts])

  const pressed = phase === 'pressed'
  const leaving = phase === 'leaving'

  return (
    <div
      className={`absolute top-[43.3%] left-1/2 z-[2] w-[min(560px,calc(100%-32px))] -translate-x-1/2 rounded-[24px] bg-surface p-6 shadow-[0_24px_60px_rgba(0,0,0,0.45)] transition-[scale] duration-180 ${
        pressed ? 'scale-[0.98]' : ''
      }`}
    >
      <ul className="sr-only">
        {prompts.map((prompt) => (
          <li key={prompt}>{prompt}</li>
        ))}
      </ul>
      <div
        aria-hidden="true"
        className={`flex min-h-10 items-start text-[16px] leading-[1.6] text-fg-subtle ${
          // Only leaving is animated; the next question starts sharp.
          leaving ? '-translate-y-2 opacity-0 blur-[12px] transition-[opacity,filter,translate] duration-500' : ''
        }`}
      >
        {text ? <span>{text}</span> : placeholder && !animated ? <span>{placeholder}</span> : null}
        {animated ? <span className="mt-[5px] ml-0.5 inline-block h-[1.1em] w-px bg-fg/70" /> : null}
      </div>
      <div className="mt-6 flex items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3">
          <svg aria-hidden="true" viewBox="0 0 20 20" className="size-[18px] flex-none text-fg-subtle" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
            <path d="M10 4v12M4 10h12" />
          </svg>
          {label ? <span className="truncate text-[13px] leading-[1.5] text-fg-subtle">{label}</span> : null}
        </div>
        <span
          aria-hidden="true"
          className={`flex size-9 flex-none items-center justify-center rounded-full bg-accent text-on-accent transition-[scale] duration-180 ${
            pressed ? 'scale-[0.86]' : ''
          }`}
        >
          <svg viewBox="0 0 20 20" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M10 15.5V4.8M5.5 9.3 10 4.8l4.5 4.5" />
          </svg>
        </span>
      </div>
    </div>
  )
}
