import Link from 'next/link'
import {stegaClean} from 'next-sanity'

import {Reveal} from '@/components/motion/Reveal'
import {SanityImage} from '@/components/SanityImage'
import {Section} from '@/components/Section'
import type {BlockOf} from '@/sanity/content-types'

import {PostGridList, type PostGridItem} from './PostGridList'

type Block = BlockOf<'postGridBlock'>
type Post = NonNullable<Block['posts']>[number]

/** The blog list under the page hero: heading, search, topic filters and one card per post. */
export function PostGridBlock({block}: {block: Block}) {
  const posts = (block.posts ?? []).filter((post) => post.title && post.href)

  const items: PostGridItem[] = posts.map((post) => ({
    id: post._id,
    category: stegaClean(post.category) ?? '',
    searchText: stegaClean([post.title, post.category, post.excerpt].filter(Boolean).join(' ')).toLowerCase(),
    card: <PostCard post={post} readLabel={block.readLabel} />,
  }))

  // Filter buttons come from the posts themselves, in the order they first appear.
  const categories = [...new Set(items.map((item) => item.category).filter(Boolean))]

  return (
    <Section settings={block} padded={false} className="relative isolate overflow-hidden">
      {/* Orange glow behind the heading that fades into the dark page before the cards. */}
      <div
        aria-hidden="true"
        className="bg-glow pointer-events-none absolute inset-x-0 top-0 -z-10 h-[clamp(520px,56vw,780px)] [mask-image:linear-gradient(to_bottom,#000_38%,transparent)]"
      />
      <div className="container-site pt-[clamp(72px,10vw,140px)] pb-[clamp(88px,11vw,160px)]">
        <Reveal as="header" className="mx-auto flex max-w-[935px] flex-col items-center gap-[18px] text-center">
          {block.eyebrow && <p className="type-eyebrow text-fg">{block.eyebrow}</p>}
          <h2 className="type-title text-fg">{block.heading}</h2>
        </Reveal>
        <PostGridList
          items={items}
          categories={categories}
          labels={{
            placeholder: stegaClean(block.searchPlaceholder) ?? '',
            searchLabel: stegaClean(block.searchLabel) ?? '',
            searchButton: block.searchButton ?? '',
            counter: stegaClean(block.counter) || '{shown} of {total}',
            filterLabel: stegaClean(block.filterLabel) ?? '',
            allLabel: block.allLabel ?? '',
            emptyHeading: block.emptyHeading ?? '',
            emptyText: block.emptyText ?? '',
            clearLabel: block.clearLabel ?? '',
          }}
        />
      </div>
    </Section>
  )
}

export function PostCard({post, readLabel}: {post: Pick<Post, 'href' | 'mainImage' | 'category' | 'title' | 'excerpt'>; readLabel: string | null}) {
  return (
    <Link
      href={post.href ?? '#'}
      className="group card-surface flex h-full flex-col p-6 pb-[30px] transition-colors duration-200 hover:bg-surface-hover"
    >
      <div className="relative aspect-square overflow-hidden rounded-[12px] bg-bg">
        <SanityImage image={post.mainImage} sizes="(min-width: 1024px) 440px, (min-width: 640px) 50vw, 100vw" className="transition-transform duration-[450ms] group-hover:scale-[1.025] motion-reduce:transition-none" />
      </div>
      <p className="type-eyebrow mt-[clamp(20px,2vw,30px)]">{post.category}</p>
      <h3 className="type-subtitle mt-[15px] text-fg">{post.title}</h3>
      <p className="mt-[15px] flex-1 text-[13px] leading-[1.5] text-fg-subtle">{post.excerpt}</p>
      <span className="mt-6 flex items-center justify-between gap-6 border-t border-white/[0.14] pt-[19px] text-[12px] text-[#eee] transition-colors duration-200 group-hover:text-orange">
        <span>{readLabel}</span>
        <span aria-hidden="true" className="text-[19px] leading-none text-orange transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none">
          ↗
        </span>
      </span>
    </Link>
  )
}
