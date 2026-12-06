import {PortableText, type PortableTextBlock, type PortableTextComponents} from 'next-sanity'

import type {ImageData} from '@/sanity/content-types'

import {SanityImage} from './SanityImage'
import {SmartLink} from './SmartLink'

const components: PortableTextComponents = {
  block: {
    normal: ({children}) => <p>{children}</p>,
    h2: ({children}) => (
      <h2 className="mt-[clamp(28px,3vw,40px)] text-[clamp(26px,2.5vw,34px)] leading-[1.15] font-normal tracking-[-0.03em] text-fg">
        {children}
      </h2>
    ),
    h3: ({children}) => (
      <h3 className="mt-8 text-[clamp(21px,1.8vw,24px)] leading-[1.25] font-normal tracking-[-0.025em] text-fg">{children}</h3>
    ),
    blockquote: ({children}) => <blockquote className="border-l-2 border-orange pl-5 text-fg">{children}</blockquote>,
  },
  list: {
    bullet: ({children}) => <ul className="list-disc pl-6 marker:text-orange [&>li+li]:mt-2.5">{children}</ul>,
    number: ({children}) => <ol className="list-decimal pl-6 marker:text-orange [&>li+li]:mt-2.5">{children}</ol>,
  },
  marks: {
    strong: ({children}) => <strong className="font-medium text-fg">{children}</strong>,
    em: ({children}) => <em>{children}</em>,
    link: ({value, children}) => (
      <SmartLink link={value} className="text-fg underline underline-offset-3 transition-colors hover:text-orange">
        {children}
      </SmartLink>
    ),
  },
  types: {
    image: ({value}: {value: ImageData & {caption?: string}}) => (
      <figure className="my-10">
        <div className="relative aspect-[3/2] overflow-hidden rounded-[16px] bg-surface">
          <SanityImage image={value} sizes="(min-width: 800px) 740px, 100vw" />
        </div>
        {value.caption && <figcaption className="mt-3 text-[13px] text-fg-subtle">{value.caption}</figcaption>}
      </figure>
    ),
  },
}

/** Article body for blog posts: 16–17px, line height 1.7, at most 740px wide. */
export function PostBody({value}: {value: unknown}) {
  const blocks = value as PortableTextBlock[] | null | undefined
  if (!blocks?.length) return null
  return (
    <div className="max-w-[740px] text-[16px] leading-[1.7] text-fg-on-image md:text-[17px] [&>*+*]:mt-5 [&>h2+*]:mt-3">
      <PortableText value={blocks} components={components} />
    </div>
  )
}
