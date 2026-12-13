'use client'

import {useId, useRef, useState, type KeyboardEvent, type ReactNode} from 'react'

import {Collapse} from '@/components/motion/Collapse'
import {Reveal} from '@/components/motion/Reveal'

interface FaqGroupsProps {
  groups: {_key: string; title: string; questions: {_key: string; question: string; answer: string}[]}[]
  /** The card under the tabs (server-rendered). */
  contact?: ReactNode
  /** The tall image on the right (server-rendered). */
  aside?: ReactNode
}

/**
 * Three columns: group tabs (with the contact card under them), the questions as an accordion
 * (one open at a time), and an image. Closed answers stay in the HTML so search engines can read them.
 */
export function FaqGroups({groups, contact, aside}: FaqGroupsProps) {
  const [active, setActive] = useState(0)
  const [open, setOpen] = useState(-1)
  const [switched, setSwitched] = useState(false)
  const id = useId()
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])

  const select = (index: number) => {
    setActive(index)
    setSwitched(true)
    setOpen(-1)
  }

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const keys: Record<string, number> = {
      ArrowDown: (index + 1) % groups.length,
      ArrowRight: (index + 1) % groups.length,
      ArrowUp: (index - 1 + groups.length) % groups.length,
      ArrowLeft: (index - 1 + groups.length) % groups.length,
      Home: 0,
      End: groups.length - 1,
    }
    if (!(event.key in keys)) return
    event.preventDefault()
    select(keys[event.key])
    tabRefs.current[keys[event.key]]?.focus()
  }

  const group = groups[active] ?? groups[0]

  return (
    <div className="grid gap-4 lg:grid-cols-[280px_minmax(0,1fr)_minmax(0,0.85fr)] lg:grid-rows-[auto_1fr] lg:gap-x-6 lg:gap-y-6">
      <div role="tablist" aria-orientation="vertical" className="flex flex-wrap gap-2 lg:col-start-1 lg:row-start-1 lg:flex-col lg:p-2">
        {groups.map((item, index) => {
          const selected = index === active
          return (
            <button
              key={item._key}
              ref={(node) => {
                tabRefs.current[index] = node
              }}
              type="button"
              role="tab"
              id={`${id}-tab${index}`}
              aria-selected={selected}
              aria-controls={`${id}-panel`}
              tabIndex={selected ? 0 : -1}
              onClick={() => select(index)}
              onKeyDown={(event) => onKeyDown(event, index)}
              className={`cursor-pointer rounded-[30px] px-[18px] py-3 text-left text-[13px] leading-[1.5] text-fg transition-colors duration-150 ${
                selected ? 'bg-chip' : 'hover:bg-white/5'
              }`}
            >
              {item.title}
            </button>
          )
        })}
      </div>

      <div
        role="tabpanel"
        id={`${id}-panel`}
        aria-labelledby={`${id}-tab${active}`}
        className="lg:col-start-2 lg:row-span-2 lg:row-start-1"
      >
        <div key={active} className={`flex flex-col gap-4 ${switched ? 'swap-in' : ''}`}>
        {group?.questions.map((item, index) => {
          const isOpen = open === index
          const buttonId = `${id}-q${active}-${index}`
          const answerId = `${id}-a${active}-${index}`
          return (
            <div key={item._key} className="rounded-[24px] bg-surface px-6 py-7 sm:px-[30px] sm:py-[34px]">
              <h3 className="m-0 text-[16px] leading-[1.6] font-normal">
                <button
                  type="button"
                  id={buttonId}
                  aria-expanded={isOpen}
                  aria-controls={answerId}
                  onClick={() => setOpen(isOpen ? -1 : index)}
                  className="flex w-full cursor-pointer items-center justify-between gap-5 text-left text-fg"
                >
                  {item.question}
                  <svg
                    aria-hidden="true"
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    className={`flex-none text-fg-subtle transition-transform duration-200 motion-reduce:transition-none ${isOpen ? 'rotate-180' : ''}`}
                  >
                    <path d="m3 6 5 5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </h3>
              <Collapse open={isOpen} id={answerId} role="region" aria-labelledby={buttonId}>
                <p className="pt-5 max-w-[560px] text-[16px] leading-[1.6] text-fg-muted">{item.answer}</p>
              </Collapse>
            </div>
          )
        })}
        </div>
      </div>

      {contact && <div className="lg:col-start-1 lg:row-start-2 lg:self-end">{contact}</div>}

      {aside && <div className="relative min-h-[360px] overflow-hidden rounded-[24px] lg:col-start-3 lg:row-span-2 lg:row-start-1 lg:min-h-0"><Reveal className="absolute inset-0">{aside}</Reveal></div>}
    </div>
  )
}
