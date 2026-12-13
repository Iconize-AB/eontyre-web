import {Reveal} from '@/components/motion/Reveal'
import {SanityImage} from '@/components/SanityImage'
import {Section} from '@/components/Section'
import type {BlockOf} from '@/sanity/content-types'
import {stegaClean} from 'next-sanity'

import {WorkflowTabs} from './WorkflowTabs'

type Block = BlockOf<'workflowTabsBlock'>

/** "02 / Data & connectivity": a centered heading, a list of steps and the active step's image. */
export function WorkflowTabsBlock({block}: {block: Block}) {
  const {label, heading} = block
  const items = (block.items ?? []).filter((item) => item.title)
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

        {items.length ? (
          <div className="mt-[clamp(40px,4.2vw,60px)]">
            <WorkflowTabs
              items={items.map((item) => ({key: item._key, title: item.title ?? '', description: item.description ?? ''}))}
              images={items.map((item) => (
                <SanityImage
                  key={item._key}
                  image={item.image}
                  sizes="(min-width: 768px) 50vw, 100vw"
                  fit="contain"
                />
              ))}
            />
          </div>
        ) : null}
      </div>
    </Section>
  )
}
