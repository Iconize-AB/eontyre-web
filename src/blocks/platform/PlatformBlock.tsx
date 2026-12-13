import {CountUp} from '@/components/motion/CountUp'
import {Reveal} from '@/components/motion/Reveal'
import {SanityImage} from '@/components/SanityImage'
import {Section} from '@/components/Section'
import type {BlockOf} from '@/sanity/content-types'
import {stegaClean} from 'next-sanity'

type Block = BlockOf<'platformBlock'>

/** "01 / Business solutions": title row, three big numbers, then a full-bleed product image. */
export function PlatformBlock({block}: {block: Block}) {
  const {label, heading, description, metrics, showcaseImage} = block
  const flushTop = stegaClean(block.paddingTop) === 'none'
  const items = (metrics ?? []).filter((metric) => metric.label || metric.value)

  return (
    <Section settings={block} padded={false}>
      <div className={`container-site ${flushTop ? '' : 'pt-[clamp(72px,9vw,130px)]'}`}>
        <Reveal className="grid items-start gap-x-8 gap-y-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,2.1fr)]">
          {label ? <p className="type-eyebrow lg:pt-2">{label}</p> : <span />}
          <div>
            <h2 className="type-title text-fg">{heading}</h2>
            {description ? <p className="type-body mt-[clamp(20px,2.2vw,31px)] max-w-[464px] lg:ml-auto">{description}</p> : null}
          </div>
        </Reveal>

        {items.length ? (
          <ul className="mt-[clamp(48px,6.6vw,95px)] grid gap-x-0 sm:grid-cols-[repeat(auto-fit,minmax(min(100%,240px),1fr))]">
            {items.map((metric) => (
              <Reveal as="li" key={metric._key} className="border-t border-hairline pb-[clamp(32px,4vw,56px)] pr-6 pt-5">
                <p className="type-eyebrow">{metric.label}</p>
                <p className="mt-[18px] text-[clamp(56px,6.1vw,88px)] font-normal leading-[1.2] tracking-[-0.04em] text-fg">
                  {metric.value ? <CountUp value={metric.value} /> : null}
                </p>
              </Reveal>
            ))}
          </ul>
        ) : null}
      </div>

      {showcaseImage ? (
        <div className="relative mt-[clamp(0px,2.1vw,30px)] h-[clamp(320px,62.5vw,900px)] w-full overflow-hidden bg-fg-muted">
          <Reveal className="absolute inset-0">
            <SanityImage image={showcaseImage} sizes="100vw" />
          </Reveal>
        </div>
      ) : null}
    </Section>
  )
}
