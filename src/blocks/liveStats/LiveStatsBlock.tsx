import {CountUp} from '@/components/motion/CountUp'
import {Reveal} from '@/components/motion/Reveal'
import {Section} from '@/components/Section'
import type {BlockOf} from '@/sanity/content-types'

type Block = BlockOf<'liveStatsBlock'>

/** A row of big numbers that count up, under a small label and heading. */
export function LiveStatsBlock({block}: {block: Block}) {
  const items = (block.items ?? []).filter((item) => item.value)
  if (!items.length) return null

  return (
    <Section settings={block}>
      <div className="container-site">
        <Reveal className="mx-auto mb-[clamp(40px,5vw,72px)] flex max-w-[900px] flex-col items-center gap-5 text-center">
          {block.eyebrow && (
            <p className="type-eyebrow flex items-center gap-2.5">
              <span aria-hidden="true" className="size-2 animate-pulse rounded-full bg-status-ok motion-reduce:animate-none" />
              {block.eyebrow}
            </p>
          )}
          {block.heading && <h2 className="type-title">{block.heading}</h2>}
        </Reveal>
        <ul className="grid gap-x-6 sm:grid-cols-[repeat(auto-fit,minmax(min(100%,240px),1fr))]">
          {items.map((item) => (
            <Reveal as="li" key={item._key} className="flex flex-col items-center gap-3 border-t border-hairline py-[clamp(28px,3.5vw,48px)] text-center">
              <p className="text-[clamp(48px,5.6vw,80px)] leading-none tracking-[-0.04em] text-fg tabular-nums">
                <CountUp value={item.value ?? ''} grouped />
                {item.suffix}
              </p>
              <p className="type-small text-fg-subtle">{item.label}</p>
            </Reveal>
          ))}
        </ul>
        {block.note && <p className="type-small mt-6 text-center text-fg-subtle">{block.note}</p>}
      </div>
    </Section>
  )
}
