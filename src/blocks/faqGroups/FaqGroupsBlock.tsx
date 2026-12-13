import {stegaClean} from 'next-sanity'

import {Button} from '@/components/Button'
import {Reveal} from '@/components/motion/Reveal'
import {SanityImage} from '@/components/SanityImage'
import {Section} from '@/components/Section'
import type {BlockOf} from '@/sanity/content-types'

import {FaqGroups} from './FaqGroups'

type Block = BlockOf<'faqGroupsBlock'>

export function FaqGroupsBlock({block}: {block: Block}) {
  const groups = (block.groups ?? [])
    .map((group) => ({
      ...group,
      questions: (group.questions ?? []).filter((item) => item.question && item.answer),
    }))
    .filter((group) => group.questions.length > 0)
  if (!groups.length) return null

  // FAQPage structured data for every group, so the questions can appear in search results.
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: groups.flatMap((group) =>
      group.questions.map((item) => ({
        '@type': 'Question',
        name: stegaClean(item.question),
        acceptedAnswer: {'@type': 'Answer', text: stegaClean(item.answer)},
      })),
    ),
  }

  const hasContact = block.contactTitle || block.contactBody || block.contactButton?.label

  return (
    <Section settings={block}>
      <div className="container-site">
        <Reveal className="mb-10 origin-left md:mb-14">
          {block.label && <p className="type-eyebrow mb-5">{block.label}</p>}
          <h2 className="type-title max-w-[770px]">{block.heading}</h2>
        </Reveal>
        <FaqGroups
          groups={groups}
          contact={
            hasContact ? (
              <div className="card-surface flex flex-col gap-4 p-7">
                {block.contactTitle && <h3 className="type-subtitle">{block.contactTitle}</h3>}
                {block.contactBody && <p className="type-small text-fg-subtle">{block.contactBody}</p>}
                <Button button={block.contactButton} className="mt-2 h-[61px]! w-full px-7! text-[13px]!" />
              </div>
            ) : null
          }
          aside={block.image?.asset ? <SanityImage image={block.image} sizes="(min-width: 1024px) 40vw, 100vw" /> : null}
        />
      </div>
      <script
        type="application/ld+json"
        // "<" is escaped so answer text can never close the script tag.
        dangerouslySetInnerHTML={{__html: JSON.stringify(jsonLd).replace(/</g, '\\u003c')}}
      />
    </Section>
  )
}
