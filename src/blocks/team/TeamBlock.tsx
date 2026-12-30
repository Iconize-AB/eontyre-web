import {Reveal} from '@/components/motion/Reveal'
import {SanityImage} from '@/components/SanityImage'
import {Section} from '@/components/Section'
import type {BlockOf} from '@/sanity/content-types'

type Block = BlockOf<'teamBlock'>

/** Portraits with names and roles. */
export function TeamBlock({block}: {block: Block}) {
  const people = (block.people ?? []).filter((person) => person.name)
  if (!people.length) return null

  return (
    <Section settings={block}>
      <div className="container-site">
        <Reveal className="mb-[clamp(32px,4vw,56px)] max-w-[760px] origin-left">
          {block.eyebrow && <p className="type-eyebrow mb-5">{block.eyebrow}</p>}
          <h2 className="type-title">{block.heading}</h2>
          {block.body && <p className="type-body mt-6 max-w-[560px]">{block.body}</p>}
        </Reveal>
        <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {people.map((person, index) => (
            <Reveal as="li" effect="rise" delay={(index % 4) * 50} key={person._key}>
              <div className="relative aspect-[4/5] overflow-hidden rounded-[24px] bg-surface">
                <SanityImage image={person.photo} sizes="(min-width: 1024px) 25vw, 50vw" />
              </div>
              <p className="mt-4 text-[16px] text-fg">{person.name}</p>
              {person.role && <p className="type-small text-fg-subtle">{person.role}</p>}
            </Reveal>
          ))}
        </ul>
      </div>
    </Section>
  )
}
