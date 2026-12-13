import {stegaClean} from 'next-sanity'

import {Reveal} from '@/components/motion/Reveal'
import {SanityImage} from '@/components/SanityImage'
import {Section} from '@/components/Section'
import type {BlockOf} from '@/sanity/content-types'

import {Carousel} from './Carousel'

type Block = BlockOf<'moduleCarouselBlock'>

export function ModuleCarouselBlock({block}: {block: Block}) {
  const items = block.items ?? []
  if (!items.length) return null

  const slides = items.map((item) => (
    <article key={item._key} className="card-surface flex h-full flex-col gap-6 p-5 sm:flex-row sm:gap-8 sm:p-6">
      {item.image?.asset && (
        <div className="relative aspect-square w-full flex-none overflow-hidden rounded-[12px] sm:w-[40%]">
          <SanityImage image={item.image} sizes="(min-width: 768px) 320px, 80vw" />
        </div>
      )}
      <div className="flex min-w-0 flex-1 flex-col gap-4">
        {item.label && <p className="type-eyebrow">{item.label}</p>}
        <h3 className="type-subtitle">{item.title}</h3>
        {item.description && <p className="type-small text-fg-muted">{item.description}</p>}
        {(item.meta || item.status) && (
          <div className="mt-auto flex flex-col gap-2.5 rounded-[12px] border border-white/10 p-[14px]">
            {item.meta && <p className="type-eyebrow">{item.meta}</p>}
            {item.status && (
              <p className="type-small flex items-center gap-2.5 text-fg">
                <span aria-hidden="true" className="size-2 flex-none rounded-full bg-orange" />
                {item.status}
              </p>
            )}
          </div>
        )}
      </div>
    </article>
  ))

  return (
    <Section settings={block}>
      <div className="container-site">
        <Reveal className="mx-auto mb-12 flex max-w-[940px] flex-col items-center gap-5 text-center md:mb-16">
          {block.label && <p className="type-eyebrow">{block.label}</p>}
          <h2 className="type-title">{block.heading}</h2>
        </Reveal>
        <Carousel
          slides={slides}
          ariaLabel={stegaClean(block.heading)}
          previousLabel={stegaClean(block.previousLabel)}
          nextLabel={stegaClean(block.nextLabel)}
          trackClassName="gap-4 md:gap-6"
          slideClassName="w-[88%] sm:w-[min(792px,88%)]"
        />
      </div>
    </Section>
  )
}
