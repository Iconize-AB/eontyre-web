import {Reveal} from '@/components/motion/Reveal'
import {Section} from '@/components/Section'
import type {BlockOf} from '@/sanity/content-types'

type Block = BlockOf<'nextStepsBlock'>

/** A short heading and numbered cards in a row. */
export function NextStepsBlock({block}: {block: Block}) {
  const items = (block.items ?? []).filter((item) => item.title)
  if (!items.length) return null

  // After the orange pricing section the glow fades out behind the cards.
  const onGlow = !!block.onGlow

  return (
    <Section
      settings={block}
      padded={false}
      className={`pt-[clamp(48px,5.3vw,76px)] pb-[clamp(48px,5.3vw,76px)] ${
        onGlow ? '!bg-[linear-gradient(180deg,#5a1f17_0%,#2c120d_45%,#080808_100%)]' : ''
      }`}
    >
      <div className="container-site">
        <div className="mb-[clamp(24px,3vw,44px)] flex flex-col justify-between gap-3 md:flex-row md:items-start md:gap-8">
          <h2 className="text-[clamp(28px,2.4vw,34px)] leading-[1.15] font-normal tracking-[-0.03em] text-[#f5f5f5]">
            {block.heading}
          </h2>
          {block.body && <p className="max-w-[300px] text-[12px] leading-[20.4px] text-fg-subtle">{block.body}</p>}
        </div>

        <ol className="grid grid-cols-1 gap-4 md:grid-cols-[repeat(auto-fit,minmax(min(100%,260px),1fr))] md:gap-5">
          {items.map((item, index) => (
            <Reveal as="li" effect="rise" delay={index * 50} key={item._key} className="rounded-[24px] border border-[#333] bg-[#0b0b0b] p-7">
              <p className="text-[11px] tracking-[0.09em] text-orange uppercase">
                {String(index + 1).padStart(2, '0')}
                {block.label ? ` / ${block.label}` : ''}
              </p>
              <h3 className="mt-[27px] text-[23px] leading-[1.25] font-normal tracking-[-0.03em] text-[#f5f5f5]">{item.title}</h3>
              {item.body && <p className="mt-3 text-[13px] leading-[23.4px] text-fg-subtle">{item.body}</p>}
            </Reveal>
          ))}
        </ol>
      </div>
    </Section>
  )
}
