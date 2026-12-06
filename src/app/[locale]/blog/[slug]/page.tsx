import type {Metadata} from 'next'
import {draftMode} from 'next/headers'
import {notFound} from 'next/navigation'
import {locale as localeParam} from 'next/root-params'
import Link from 'next/link'
import {Suspense} from 'react'

import {BigCtaBlock} from '@/blocks/bigCta/BigCtaBlock'
import {PostBody} from '@/components/PostBody'
import {SanityImage} from '@/components/SanityImage'
import {isLocale, type Locale} from '@/i18n/config'
import {localizedPath} from '@/i18n/paths'
import type {BlockOf} from '@/sanity/content-types'
import {cachedSanity, getDraftFetchOptions, publishedFetchOptions, type FetchOptions} from '@/sanity/live'
import {buildMetadata} from '@/sanity/metadata'
import {i18nParams} from '@/sanity/params'
import {POST_QUERY, POST_SLUGS_QUERY} from '@/sanity/queries'

type Props = PageProps<'/[locale]/blog/[slug]'>

export async function generateStaticParams() {
  const locale = await localeParam()
  const {data} = isLocale(locale)
    ? await cachedSanity({query: POST_SLUGS_QUERY, params: {language: locale}, ...publishedFetchOptions})
    : {data: []}
  // Cache Components needs at least one param; a placeholder simply 404s (e.g. while all posts are drafts).
  return data.length ? data.map(({slug}) => ({slug})) : [{slug: '__placeholder__'}]
}

export async function generateMetadata({params}: Props): Promise<Metadata> {
  const {locale, slug} = await params
  if (!isLocale(locale)) return {}
  const {data} = await cachedSanity({query: POST_QUERY, params: {slug, ...i18nParams(locale)}, ...publishedFetchOptions})
  if (!data) return {}
  return buildMetadata({
    locale,
    path: `/blog/${data.slug}`,
    title: data.title,
    description: data.excerpt,
    seo: data.seo,
  })
}

export default async function PostPage({params}: Props) {
  const {isEnabled: isDraftMode} = await draftMode()

  if (isDraftMode) {
    return (
      <Suspense>
        <DraftPost params={params} />
      </Suspense>
    )
  }

  const {locale, slug} = await params
  if (!isLocale(locale)) notFound()
  return <PostContent locale={locale} slug={slug} {...publishedFetchOptions} />
}

async function DraftPost({params}: Pick<Props, 'params'>) {
  const {locale, slug} = await params
  if (!isLocale(locale)) notFound()
  return <PostContent locale={locale} slug={slug} {...await getDraftFetchOptions()} />
}

/** The article: back link, label, title and cover, the text, a closing banner and the neighbouring posts. */
async function PostContent({locale, slug, ...options}: {locale: Locale; slug: string} & FetchOptions) {
  const {data: post} = await cachedSanity({query: POST_QUERY, params: {slug, ...i18nParams(locale)}, ...options})
  if (!post) notFound()
  const blogPath = localizedPath(locale, '/blog')
  const label = [post.category, post.readTime].filter(Boolean).join(' · ')
  const cta = post.closingCta?.heading ? (post.closingCta as unknown as BlockOf<'bigCtaBlock'>) : null

  return (
    <>
      <article className="container-site pt-[clamp(112px,10.5vw,158px)] pb-[clamp(56px,7vw,96px)]">
        <div className="mx-auto max-w-[888px]">
          {post.backLabel && (
            <Link
              href={blogPath}
              className="inline-flex gap-1.5 text-[13px] text-[#bbb] transition-colors duration-150 hover:text-fg"
            >
              <span aria-hidden="true">←</span>
              {post.backLabel}
            </Link>
          )}
          {label && <p className="mt-[clamp(28px,3vw,42px)] text-[11px] tracking-[0.12em] text-orange uppercase">{label}</p>}
          <h1 className="mt-4 text-[clamp(36px,5vw,64px)] leading-[1.06] font-normal tracking-[-0.035em] text-balance text-fg">
            {post.title}
          </h1>

          {post.mainImage?.asset && (
            <div className="relative mt-8 aspect-[4/3] overflow-hidden rounded-[16px] bg-surface sm:aspect-[888/480]">
              <SanityImage image={post.mainImage} sizes="(min-width: 960px) 888px, 100vw" preload />
            </div>
          )}

          <div className="mt-[clamp(28px,3vw,40px)]">
            {post.body?.length ? (
              <PostBody value={post.body} />
            ) : (
              post.excerpt && <p className="max-w-[740px] text-[17px] leading-[1.7] text-fg-on-image">{post.excerpt}</p>
            )}
          </div>

          {(post.previous || post.next) && (
            <div
              className="mt-[clamp(40px,5vw,64px)] flex flex-wrap justify-between gap-x-8 gap-y-3 border-t border-line pt-6 text-[16px]"
            >
              {post.previous?.slug ? (
                <Link
                  href={`${blogPath}/${post.previous.slug}`}
                  rel="prev"
                  className="text-fg-subtle transition-colors duration-150 hover:text-fg"
                >
                  {post.previousLabel && <span className="sr-only">{post.previousLabel}: </span>}
                  <span aria-hidden="true">‹ </span>
                  {post.previous.title}
                </Link>
              ) : (
                <span />
              )}
              {post.next?.slug && (
                <Link
                  href={`${blogPath}/${post.next.slug}`}
                  rel="next"
                  className="text-right text-fg-subtle transition-colors duration-150 hover:text-fg"
                >
                  {post.nextLabel && <span className="sr-only">{post.nextLabel}: </span>}
                  {post.next.title}
                  <span aria-hidden="true"> ›</span>
                </Link>
              )}
            </div>
          )}
        </div>
      </article>

      {cta && <BigCtaBlock block={cta} />}
    </>
  )
}
