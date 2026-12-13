import {Button} from '@/components/Button'
import {Reveal} from '@/components/motion/Reveal'
import {SanityImage} from '@/components/SanityImage'
import {Section} from '@/components/Section'
import type {BlockOf} from '@/sanity/content-types'

type Block = BlockOf<'bigCtaBlock'>

/** Centered closing call to action: small label, big heading, one button. */
export function BigCtaBlock({block}: {block: Block}) {
  const button = block.buttons?.[0]

  return (
    <Section settings={block} padded={false} className="relative overflow-hidden">
      {block.image?.asset && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-30">
          <SanityImage image={block.image} sizes="100vw" />
        </div>
      )}
      <div className="container-site relative flex flex-col items-center gap-8 py-[clamp(96px,14vw,200px)] text-center">
        <Reveal className="flex flex-col items-center gap-8">
          {block.eyebrow && <p className="type-eyebrow">{block.eyebrow}</p>}
          <h2 className="type-title max-w-[940px]">{block.heading}</h2>
        </Reveal>
        {button && <Button button={button} />}
      </div>
    </Section>
  )
}
