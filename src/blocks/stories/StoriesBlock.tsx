import {stegaClean} from 'next-sanity'

import {CountUp} from '@/components/motion/CountUp'
import {Reveal} from '@/components/motion/Reveal'
import {SanityImage} from '@/components/SanityImage'
import {Section} from '@/components/Section'
import type {BlockOf} from '@/sanity/content-types'

import {Stories} from './Stories'

type Block = BlockOf<'storiesBlock'>

export function StoriesBlock({block}: {block: Block}) {
  const scenes = block.scenes ?? []
  const stats = block.visionStats ?? []
  const vision = block.vision
  const icons = (vision?.icons ?? []).filter((icon) => icon.asset)

  return (
    <Section settings={block}>
      {scenes.length > 0 && (
        <div className="container-site">
          <Stories
            scenes={scenes.map(({_key, label, title, caption, description}) => ({key: _key, label, title, caption, description}))}
            images={scenes.map((scene) => (
              <SanityImage key={scene._key} image={scene.image} sizes="(min-width: 768px) 412px, 90vw" />
            ))}
            previousLabel={stegaClean(block.previousLabel)}
            nextLabel={stegaClean(block.nextLabel)}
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
                <Reveal as="li" key={stat._key} className="flex flex-col gap-3 border-t border-white/10 pt-6">
                  <p className="text-[clamp(56px,6.1vw,88px)] leading-[1.05] tracking-[-0.045em] text-fg">{stat.value ? <CountUp value={stat.value} /> : null}</p>
                  {stat.description && <p className="text-[16px] leading-[1.6] text-fg-subtle">{stat.description}</p>}
                  {stat.label && <p className="type-eyebrow mt-3">{stat.label}</p>}
                </Reveal>
              ))}
            </ul>
          )}
        </div>
      )}
    </Section>
  )
}
