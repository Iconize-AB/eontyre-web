import {Button} from '@/components/Button'
import {Globe} from '@/components/motion/Globe'
import {Reveal} from '@/components/motion/Reveal'
import {SanityImage} from '@/components/SanityImage'
import {Section} from '@/components/Section'
import type {BlockOf} from '@/sanity/content-types'

type Block = BlockOf<'bigCtaBlock'>

/** Centered closing call to action: small label, big heading, one button, with an optional globe or image behind. */
export function BigCtaBlock({block}: {block: Block}) {
  const buttons = block.buttons?.filter((button) => button.label) ?? []

  return (
    <Section settings={block} padded={false} className="relative overflow-hidden">
      {block.showGlobe ? (
        <Globe className="absolute top-1/2 left-1/2 aspect-[900/775] h-[97%] max-w-none -translate-x-1/2 -translate-y-1/2" />
      ) : (
        block.image?.asset && (
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-30">
            <SanityImage image={block.image} sizes="100vw" />
          </div>
        )
      )}
      {/* The text lets the mouse through to the globe; the button doesn't. */}
      <div
        className={`container-site pointer-events-none relative flex flex-col items-center justify-center gap-8 text-center ${
          block.showGlobe ? 'min-h-[clamp(500px,55.5vw,800px)] py-16' : 'py-[clamp(96px,14vw,200px)]'
        }`}
      >
        <Reveal className={`flex flex-col items-center ${block.showGlobe ? 'gap-5' : 'gap-8'}`}>
          {block.eyebrow && <p className={`type-eyebrow ${block.showGlobe ? 'text-fg-on-image-strong!' : ''}`}>{block.eyebrow}</p>}
          {/* Narrower over the globe, so the text stays inside it. */}
          <h2 className={`type-title ${block.showGlobe ? 'max-w-[580px]' : 'max-w-[940px]'}`}>{block.heading}</h2>
        </Reveal>
        {buttons.length > 0 && (
          <div className="pointer-events-auto flex flex-wrap justify-center gap-3">
            {buttons.map((button, index) => (
              <Button key={button._key} button={index === 1 ? {...button, variant: 'outline'} : button} />
            ))}
          </div>
        )}
      </div>
    </Section>
  )
}
