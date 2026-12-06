'use client'

import {useState} from 'react'

import {SmartLink} from '@/components/SmartLink'
import type {LinkData} from '@/sanity/content-types'

export interface SeasonPlan {
  _key: string
  label?: string | null
  title?: string | null
  winterText?: string | null
  summerText?: string | null
  list?: string[] | null
  buttonLabel?: string | null
  buttonLink?: LinkData | null
  highlighted?: boolean | null
  badge?: string | null
}

interface SeasonPlansProps {
  label?: string | null
  heading: string
  winterLabel: string
  summerLabel: string
  unit?: string | null
  plans: SeasonPlan[]
  footnote?: string | null
}

type Season = 'winter' | 'summer'

/** Heading row with the winter/summer switch, and the cards whose first line follows the switch. */
export function SeasonPlans({label, heading, winterLabel, summerLabel, unit, plans, footnote}: SeasonPlansProps) {
  const [season, setSeason] = useState<Season>('winter')

  const options: {value: Season; label: string}[] = [
    {value: 'winter', label: winterLabel},
    {value: 'summer', label: summerLabel},
  ]

  return (
    <div className="container-site">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-x-8 gap-y-6 md:mb-14">
        <div className="min-w-0 flex-1 basis-[420px]">
          {label && <p className="type-eyebrow mb-5">{label}</p>}
          <h2 className="type-title max-w-[940px]">{heading}</h2>
        </div>
        <div className="flex flex-none gap-1 rounded-full border border-[#3b3b3b] bg-surface p-1">
          {options.map((option) => {
            const active = season === option.value
            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={active}
                onClick={() => setSeason(option.value)}
                className={`h-[42px] min-w-[84px] cursor-pointer rounded-full px-4 text-[13px] transition-colors duration-150 ${
                  active ? 'bg-accent text-on-accent' : 'text-fg-muted hover:text-fg'
                }`}
              >
                {option.label}
              </button>
            )
          })}
        </div>
      </div>

      <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 xl:grid-cols-4">
        {plans.map((plan, index) => {
          const highlighted = Boolean(plan.highlighted)
          const line = season === 'winter' ? plan.winterText : plan.summerText
          return (
            <li
              key={plan._key}
              className={`relative flex flex-col gap-6 rounded-[24px] p-7 ${highlighted ? 'bg-glow' : 'bg-surface'}`}
            >
              <div className="flex items-start justify-between gap-4">
                <p className="text-[16px] leading-[1.6] text-fg">{plan.label}</p>
                {plan.badge && (
                  <span className="rounded-full bg-black/25 px-3 py-1 text-[10px] uppercase leading-[1.5] tracking-[0.15em] text-fg">
                    {plan.badge}
                  </span>
                )}
              </div>
              <div className="flex flex-col gap-3">
                <p className="flex items-baseline gap-2">
                  <span aria-hidden="true" className="text-[52px] leading-[1.05] tracking-[-0.04em] text-fg">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  {unit && <span className={`text-[13px] ${highlighted ? 'text-fg/80' : 'text-fg-subtle'}`}>{unit}</span>}
                </p>
                {line && <p className={`text-[13px] leading-[1.5] ${highlighted ? 'text-fg/80' : 'text-fg-muted'}`}>{line}</p>}
                <p className="text-[13px] leading-[1.5] text-fg">{plan.title}</p>
              </div>
              <hr className={`m-0 border-0 border-t ${highlighted ? 'border-white/30' : 'border-white/10'}`} />
              {plan.list && plan.list.length > 0 && (
                <ul className="m-0 flex list-none flex-col gap-4 p-0">
                  {plan.list.map((item, itemIndex) => (
                    <li key={itemIndex} className="text-[13px] leading-[1.5] text-fg">
                      {item}
                    </li>
                  ))}
                </ul>
              )}
              {plan.buttonLabel && (
                <SmartLink
                  link={plan.buttonLink}
                  className={`mt-auto flex h-[61px] items-center justify-center rounded-full px-7 text-[13px] transition-colors duration-150 ${
                    highlighted ? 'bg-accent text-on-accent hover:bg-accent-hover' : 'bg-bg text-fg hover:bg-white/10'
                  }`}
                >
                  {plan.buttonLabel}
                </SmartLink>
              )}
            </li>
          )
        })}
      </ul>

      {footnote && <p className="type-small mt-6 text-fg-subtle">{footnote}</p>}
    </div>
  )
}
