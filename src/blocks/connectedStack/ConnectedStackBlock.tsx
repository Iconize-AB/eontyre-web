import {Reveal} from '@/components/motion/Reveal'
import {SanityImage} from '@/components/SanityImage'
import {Section} from '@/components/Section'
import type {BlockOf} from '@/sanity/content-types'
import {stegaClean} from 'next-sanity'

import {AiComposer} from './AiComposer'

type Block = BlockOf<'connectedStackBlock'>

// Fine grain over the dark gradient, as an inline SVG so no extra request is needed.
const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .6 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")"

/** "03 / AI & intelligence": the app on a grainy dark panel with a floating AI box typing example questions. */
export function ConnectedStackBlock({block}: {block: Block}) {
  const {label, heading, image, composerLabel, placeholder} = block
  // Typed character by character, so editing marks (stega) must not be in the strings.
  const prompts = (block.prompts ?? []).map((prompt) => stegaClean(prompt)).filter(Boolean)
  const flushTop = stegaClean(block.paddingTop) === 'none'

  return (
    <Section
      settings={block}
      padded={false}
      className={`${flushTop ? '' : 'pt-[clamp(72px,9vw,130px)]'} pb-[clamp(64px,7.6vw,110px)]`}
    >
      <div className="container-site">
        <Reveal className="mx-auto flex max-w-[935px] flex-col items-center text-center">
          {label ? <p className="type-eyebrow">{label}</p> : null}
          <h2 className="type-title mt-5 text-fg">{heading}</h2>
        </Reveal>

        <div
          className="relative mt-[clamp(40px,4.2vw,60px)] h-[clamp(460px,79vw,1100px)] overflow-hidden rounded-[24px]"
          style={{background: 'radial-gradient(120% 90% at 50% 0%, #5c5c5c 0%, #2b2b2b 45%, #0e0e0e 100%)'}}
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-35 mix-blend-overlay"
            style={{backgroundImage: GRAIN, backgroundSize: '220px 220px'}}
          />
          <div className="absolute left-1/2 top-1/2 aspect-square w-[87%] -translate-x-1/2 -translate-y-1/2 max-md:w-[115%]">
            <Reveal className="absolute inset-0">
              <SanityImage image={image} sizes="(min-width: 1440px) 1210px, 90vw" fit="contain" />
            </Reveal>
          </div>
          <AiComposer prompts={prompts} label={composerLabel ?? ''} placeholder={placeholder ?? ''} />
        </div>
      </div>
    </Section>
  )
}
