import {stegaClean} from 'next-sanity'

import {Button} from '@/components/Button'
import {Reveal} from '@/components/motion/Reveal'
import {RichText} from '@/components/RichText'
import {SanityImage} from '@/components/SanityImage'
import {Section} from '@/components/Section'
import type {BlockOf} from '@/sanity/content-types'

type Block = BlockOf<'splitFeatureBlock'>

/** Text on one side, an image (optionally with a product screen on top) on the other. */
export function SplitFeatureBlock({block}: {block: Block}) {
  const left = stegaClean(block.imagePosition) === 'left'
  const buttons = block.buttons?.filter((button) => button.label) ?? []
  const points = block.points ?? []
  const hasImage = Boolean(block.image?.asset)

  return (
    <Section settings={block}>
      <div className={`container-site grid items-center gap-x-[clamp(32px,5vw,96px)] gap-y-10 ${hasImage ? 'lg:grid-cols-2' : ''}`}>
        <Reveal className={`origin-left ${left ? 'lg:order-2' : ''} ${hasImage ? '' : 'max-w-[860px]'}`}>
          {block.eyebrow && <p className="type-eyebrow mb-5">{block.eyebrow}</p>}
          <h2 className="type-title">{block.heading}</h2>
          <RichText value={block.body} className="mt-6 max-w-[560px]" />
          {points.length > 0 && (
            <ul className="mt-8 max-w-[560px] border-b border-hairline">
              {points.map((point) => (
                <li key={point._key} className="border-t border-hairline py-4">
                  <p className="text-[16px] leading-[1.5] text-fg">{point.title}</p>
                  {point.text && <p className="type-small mt-1 text-fg-subtle">{point.text}</p>}
                </li>
              ))}
            </ul>
          )}
          {buttons.length > 0 && (
            <div className="mt-9 flex flex-wrap gap-3">
              {buttons.map((button, index) => (
                <Button key={button._key} button={index === 1 ? {...button, variant: 'outline'} : button} />
              ))}
            </div>
          )}
        </Reveal>

        {hasImage && (
          <div className={`relative ${left ? 'lg:order-1' : ''}`}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[24px] bg-surface">
              <Reveal className="absolute inset-0">
                <SanityImage image={block.image} sizes="(min-width: 1024px) 50vw, 100vw" />
              </Reveal>
            </div>
            {block.screen?.asset && (
              <Reveal
                effect="rise"
                delay={150}
                className={`absolute -bottom-6 aspect-square w-[46%] overflow-hidden rounded-[18px] border border-white/10 bg-[#f7f7f7] shadow-[0_24px_60px_rgba(0,0,0,0.5)] ${
                  left ? '-right-3 sm:-right-6' : '-left-3 sm:-left-6'
                }`}
              >
                <SanityImage image={block.screen} sizes="(min-width: 1024px) 24vw, 46vw" fit="contain" />
              </Reveal>
            )}
          </div>
        )}
      </div>
    </Section>
  )
}
