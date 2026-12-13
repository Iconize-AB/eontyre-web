import {stegaClean} from 'next-sanity'

import {Reveal} from '@/components/motion/Reveal'
import {Section} from '@/components/Section'
import {SmartLink} from '@/components/SmartLink'
import type {BlockOf} from '@/sanity/content-types'

import {SetupConfigurator} from './SetupConfigurator'

type Block = BlockOf<'pricingSetupBlock'>

/** Fine grain over the orange glow, like the design. */
const grain =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 1 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")"

/** The featured orange section of the pricing page: the offer on the left, the setup form on the right. */
export function PricingSetupBlock({block}: {block: Block}) {
  const {intro, configurator} = block

  return (
    <Section settings={block} padded={false} className="bg-glow relative overflow-hidden !bg-transparent">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.16] mix-blend-overlay"
        style={{backgroundImage: grain}}
      />
      <div className="container-site relative pt-[clamp(72px,9.7vw,140px)] pb-[clamp(56px,6vw,96px)]">
        <Reveal className="mx-auto mb-[clamp(36px,4.8vw,69px)] max-w-[850px] text-center">
          {block.eyebrow && <p className="type-eyebrow !text-fg mb-3.5">{block.eyebrow}</p>}
          <h2 className="type-title">{block.heading}</h2>
        </Reveal>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[581fr_787fr] lg:gap-6">
          {intro && (
            <Reveal effect="rise" className="flex flex-col rounded-[28px] border border-[#68442d] bg-[#080808] bg-[radial-gradient(at_0_100%,rgba(246,114,29,0.14),transparent_65%)] p-[clamp(22px,2.6vw,38px)]">
              {intro.eyebrow && <p className="text-[10px] leading-4 tracking-[0.16em] text-orange uppercase">{intro.eyebrow}</p>}
              <h3 className="mt-6 text-[clamp(32px,2.9vw,42px)] leading-[1.08] font-normal tracking-[-0.04em] whitespace-pre-line text-[#f5f5f5]">
                {intro.heading}
              </h3>
              {intro.body && <p className="mt-5 max-w-[503px] text-[15px] leading-[27px] text-[#aaa]">{intro.body}</p>}

              <p className="mt-[35px] text-[30px] leading-[36px] tracking-[-0.033em] text-[#f5f5f5]">{intro.title}</p>
              {intro.description && <p className="mt-3 text-[12px] leading-[21.6px] text-[#888]">{intro.description}</p>}

              {!!intro.list?.length && (
                <ul className="mt-6 flex flex-col gap-[19px] border-t border-white/10 pt-[30px] pb-[30px]">
                  {intro.list.map((item, index) => (
                    <li key={index} className="flex gap-[13px] text-[13px] leading-[21.45px] text-[#bbb]">
                      <span aria-hidden="true" className="text-orange">
                        ✓
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-auto pt-8">
                {intro.button?.label && (
                  <SmartLink
                    link={intro.button.link}
                    className="flex h-[54px] w-full items-center justify-between rounded-full bg-[#f4f4f4] px-[23px] text-[13px] text-on-accent transition-colors duration-150 hover:bg-white"
                  >
                    <span>{intro.button.label}</span>
                    <span aria-hidden="true">↗</span>
                  </SmartLink>
                )}
                {intro.note && <p className="mt-3.5 max-w-[503px] text-[11px] leading-[18.7px] text-[#888]">{intro.note}</p>}
              </div>
            </Reveal>
          )}

          {configurator && (
            <Reveal effect="rise" className="rounded-[28px] border border-[#333] bg-[#0b0b0b] p-[clamp(20px,2.2vw,32px)]">
              <SetupConfigurator
                {...stegaClean({
                  title: configurator.title ?? '',
                  resetLabel: configurator.resetLabel ?? '',
                  locations: {label: configurator.locations?.label ?? '', options: configurator.locations?.options ?? []},
                  people: {label: configurator.people?.label ?? '', options: configurator.people?.options ?? []},
                  workflowsLabel: configurator.workflows?.label ?? '',
                  workflows: (configurator.workflows?.items ?? []).map((tile) => ({
                    key: tile._key,
                    title: tile.title ?? '',
                    description: tile.description ?? '',
                    selected: !!tile.selected,
                  })),
                  summaryLabel: configurator.summary?.label ?? '',
                  emptyText: configurator.summary?.emptyText ?? '',
                  email: {
                    label: configurator.contact?.email?.label ?? '',
                    placeholder: configurator.contact?.email?.placeholder ?? '',
                  },
                  company: {
                    label: configurator.contact?.company?.label ?? '',
                    placeholder: configurator.contact?.company?.placeholder ?? '',
                  },
                  submitLabel: configurator.submitLabel ?? '',
                  successHeading: configurator.successHeading ?? '',
                  successBody: configurator.successBody ?? '',
                  messages: {
                    required: configurator.messages?.required ?? '',
                    invalidEmail: configurator.messages?.invalidEmail ?? '',
                    error: configurator.messages?.error ?? '',
                  },
                })}
              />
            </Reveal>
          )}
        </div>
      </div>
    </Section>
  )
}
