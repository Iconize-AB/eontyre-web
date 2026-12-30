import {Button} from '@/components/Button'
import {Reveal} from '@/components/motion/Reveal'
import {Section} from '@/components/Section'
import type {BlockOf} from '@/sanity/content-types'

import {PostCard} from '../postGrid/PostGridBlock'

type Block = BlockOf<'latestPostsBlock'>

/** The three newest posts as cards, with a link to all news. */
export function LatestPostsBlock({block}: {block: Block}) {
  const posts = (block.posts ?? []).filter((post) => post.title && post.href)
  if (!posts.length) return null

  return (
    <Section settings={block}>
      <div className="container-site">
        <div className="mb-[clamp(32px,4vw,56px)] flex flex-wrap items-end justify-between gap-6">
          <Reveal className="origin-left">
            {block.eyebrow && <p className="type-eyebrow mb-5">{block.eyebrow}</p>}
            <h2 className="type-title">{block.heading}</h2>
          </Reveal>
          {block.allLink?.label && <Button button={{...block.allLink, variant: 'outline'}} />}
        </div>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, index) => (
            <Reveal as="li" effect="rise" delay={index * 60} key={post._id}>
              <PostCard post={post} readLabel={block.readLabel} />
            </Reveal>
          ))}
        </ul>
      </div>
    </Section>
  )
}
