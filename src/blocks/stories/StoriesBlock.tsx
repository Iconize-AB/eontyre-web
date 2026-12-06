import {stegaClean} from 'next-sanity'

import {SanityImage} from '@/components/SanityImage'
import {Section} from '@/components/Section'
import type {BlockOf} from '@/sanity/content-types'

import {Carousel} from '../moduleCarousel/Carousel'

type Block = BlockOf<'storiesBlock'>

export function StoriesBlock({block}: {block: Block}) {
  const scenes = block.scenes ?? []
  const stats = block.visionStats ?? []
  const vision = block.vision
  const icons = (vision?.icons ?? []).filter((icon) => icon.asset)

  const slides = scenes.map((scene) => (
    <article key={scene._key} className="grid h-full gap-4 md:grid-cols-[minmax(0,1fr)_clamp(240px,29vw,412px)]">
      <div className="card-surface flex min-h-[320px] flex-col gap-8 p-6 sm:p-8 md:min-h-[462px]">
        {scene.label && <p className="type-eyebrow">{scene.label}</p>}
        <p className="type-subtitle my-auto max-w-[760px] text-fg">{scene.description}</p>
        <div>
          <h3 className="text-[16px] leading-[1.6] font-normal text-fg">{scene.title}</h3>
          {scene.caption && <p className="type-small text-fg-subtle">{scene.caption}</p>}
        </div>
      </div>
      {scene.image?.asset && (
        <div className="relative min-h-[320px] overflow-hidden rounded-[24px]">
          <SanityImage image={scene.image} sizes="(min-width: 768px) 412px, 90vw" />
        </div>
      )}
    </article>
  ))

  return (
    <Section settings={block}>
      {slides.length > 0 && (
        <div className="container-site">
          <Carousel
            slides={slides}
            ariaLabel={stegaClean(block.heading)}
            previousLabel={stegaClean(block.previousLabel)}
            nextLabel={stegaClean(block.nextLabel)}
            controls="header"
            trackClassName="gap-4"
            slideClassName="w-full"
            header={
              <>
                {block.label && <p className="type-eyebrow mb-5">{block.label}</p>}
                <h2 className="type-title max-w-[940px]">{block.heading}</h2>
              </>
            }
          />
        </div>
      )}

      {(vision?.title || stats.length > 0) && (
        <div className="container-site mt-[clamp(56px,8vw,112px)] grid items-start gap-12 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] md:gap-10 lg:gap-16">
          <div className="flex flex-col gap-8">
            {vision?.title && <p className="type-subtitle max-w-[730px] text-fg">{vision.title}</p>}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
              {icons.length > 0 && (
                <ul aria-hidden="true" className="m-0 flex list-none p-0">
                  {icons.map((icon, index) => (
                    <li
                      key={icon._key}
                      className={`relative size-[53px] flex-none overflow-hidden rounded-full border-2 border-bg ${index > 0 ? '-ml-[18px]' : ''}`}
                    >
                      <SanityImage image={icon} sizes="53px" />
                    </li>
                  ))}
                </ul>
              )}
              <div className="min-w-0">
                {vision?.label && <p className="text-[16px] leading-[1.6] text-orange">{vision.label}</p>}
                {vision?.description && <p className="type-small text-fg-subtle">{vision.description}</p>}
              </div>
            </div>
          </div>

          {stats.length > 0 && (
            <ul className="m-0 grid list-none grid-cols-2 gap-6 p-0">
              {stats.map((stat) => (
                <li key={stat._key} className="flex flex-col gap-3 border-t border-white/10 pt-6">
                  <p className="text-[clamp(56px,6.1vw,88px)] leading-[1.05] tracking-[-0.045em] text-fg">{stat.value}</p>
                  {stat.description && <p className="text-[16px] leading-[1.6] text-fg-subtle">{stat.description}</p>}
                  {stat.label && <p className="type-eyebrow mt-3">{stat.label}</p>}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </Section>
  )
}
