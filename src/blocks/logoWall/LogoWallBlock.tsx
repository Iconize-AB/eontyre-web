import {Button} from '@/components/Button'
import {Reveal} from '@/components/motion/Reveal'
import {SanityImage} from '@/components/SanityImage'
import {Section} from '@/components/Section'
import type {BlockOf} from '@/sanity/content-types'

type Block = BlockOf<'logoWallBlock'>

/** A grid of partner logos, or of connection names until approved logos are added. */
export function LogoWallBlock({block}: {block: Block}) {
  const logos = (block.logos ?? []).filter((item) => item.logo?.asset)
  const names = logos.length ? [] : (block.connections ?? []).map((item) => ({key: item._id, name: item.name}))

  return (
    <Section settings={block}>
      <div className="container-site">
        <Reveal className="mb-[clamp(36px,4.5vw,64px)] grid items-end gap-x-16 gap-y-6 lg:grid-cols-2">
          <div className="origin-left">
            {block.eyebrow && <p className="type-eyebrow mb-5">{block.eyebrow}</p>}
            <h2 className="type-title">{block.heading}</h2>
          </div>
          <div className="flex flex-col items-start gap-6 lg:items-end lg:text-right">
            {block.body && <p className="type-body max-w-[460px]">{block.body}</p>}
            {block.button?.label && <Button button={block.button} />}
          </div>
        </Reveal>
        <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-[24px] border border-hairline bg-hairline sm:grid-cols-3 lg:grid-cols-6">
          {logos.map((item, index) => (
            <Reveal as="li" effect="rise" delay={(index % 6) * 40} key={item._key} className="relative flex h-[clamp(96px,9vw,132px)] items-center justify-center bg-bg p-6">
              <div className="relative h-full w-full">
                <SanityImage image={item.logo} sizes="200px" fit="contain" />
              </div>
            </Reveal>
          ))}
          {names.map((item, index) => (
            <Reveal as="li" effect="rise" delay={(index % 6) * 40} key={item.key} className="flex h-[clamp(96px,9vw,132px)] items-center justify-center bg-bg p-4 text-center text-[clamp(15px,1.3vw,19px)] tracking-[-0.02em] text-fg-muted transition-colors duration-200 hover:text-fg">
              {item.name}
            </Reveal>
          ))}
        </ul>
      </div>
    </Section>
  )
}
