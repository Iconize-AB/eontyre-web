import {SmartLink} from '@/components/SmartLink'
import {Reveal} from '@/components/motion/Reveal'
import {Section} from '@/components/Section'
import type {BlockOf} from '@/sanity/content-types'

import {IntegrationMarket} from './IntegrationMarket'
import {metaLabel, pill, pillPrimary} from './styles'

type Block = BlockOf<'integrationMarketBlock'>

/**
 * The marketplace: an orange glow with the heading, and a big dark panel with search, filters, the featured
 * row, the connection cards (from the integration documents) and the partner section.
 * The panel is a client component; every connection is already in the server-rendered HTML.
 */
export function IntegrationMarketBlock({block}: {block: Block}) {
  const hasPartner = block.partnerTitle || block.partnerText

  return (
    <Section settings={block} padded={false}>
      <div className="relative isolate overflow-hidden px-[clamp(16px,2vw,24px)] pb-[clamp(72px,11vw,160px)] pt-[clamp(72px,10vw,140px)]">
        <div aria-hidden="true" className="bg-glow absolute inset-0 -z-10" />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,transparent_45%,rgba(30,30,30,0.7)_100%)]"
        />

        <Reveal className="mx-auto mb-[clamp(40px,4.5vw,64px)] flex max-w-[850px] flex-col items-center gap-[18px] text-center">
          {block.eyebrow && <p className="type-eyebrow text-white/75">{block.eyebrow}</p>}
          <h2 className="type-title">{block.heading}</h2>
        </Reveal>

        <div className="mx-auto max-w-[1440px] rounded-[22px] border border-[#292929] bg-bg p-5 min-[640px]:rounded-[28px] min-[640px]:p-8">
          <IntegrationMarket block={block}>
            {hasPartner && (
              <div className="mt-10 flex flex-col items-start justify-between gap-8 rounded-[28px] border border-[#38312c] bg-[#0b0b0b] bg-[radial-gradient(at_90%_100%,rgba(246,114,29,0.18),transparent_65%)] p-[26px] min-[640px]:mt-16 min-[640px]:p-[38px] min-[900px]:flex-row min-[900px]:items-center">
                <div>
                  {block.partnerLabel && <p className={`${metaLabel} mb-4`}>{block.partnerLabel}</p>}
                  {block.partnerTitle && (
                    <h2 className="mb-3.5 text-[30px] font-normal leading-[1.15] tracking-[-1px]">{block.partnerTitle}</h2>
                  )}
                  {block.partnerText && <p className="max-w-[570px] text-[14px] leading-[1.7] text-[#999]">{block.partnerText}</p>}
                </div>
                <div className="flex w-full flex-shrink-0 flex-col gap-2.5 min-[640px]:w-auto min-[640px]:flex-row min-[640px]:flex-wrap">
                  {block.addLabel && block.addLink?.href && (
                    <SmartLink link={block.addLink} className={pillPrimary}>
                      {block.addLabel} <span aria-hidden="true">↗</span>
                    </SmartLink>
                  )}
                  {block.requestLabel && block.requestLink?.href && (
                    <SmartLink link={block.requestLink} className={pill}>
                      {block.requestLabel} <span aria-hidden="true">↗</span>
                    </SmartLink>
                  )}
                </div>
              </div>
            )}
          </IntegrationMarket>
        </div>
      </div>
    </Section>
  )
}
