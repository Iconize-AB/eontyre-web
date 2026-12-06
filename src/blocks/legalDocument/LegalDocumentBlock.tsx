import {PortableText, type PortableTextBlock, type PortableTextComponents} from 'next-sanity'

import {Section} from '@/components/Section'
import {SmartLink} from '@/components/SmartLink'
import type {BlockOf} from '@/sanity/content-types'

type Block = BlockOf<'legalDocumentBlock'>

const heading = 'text-[clamp(22px,1.8vw,26px)] leading-[1.25] font-normal tracking-[-0.03em] text-fg'

const components: PortableTextComponents = {
  block: {
    normal: ({children}) => <p>{children}</p>,
    h2: ({children}) => <h2 className={`${heading} not-first:mt-14`}>{children}</h2>,
    h3: ({children}) => <h3 className={`${heading} not-first:mt-14`}>{children}</h3>,
  },
  list: {
    bullet: ({children}) => <ul className="list-disc space-y-2 pl-6 marker:text-fg-subtle">{children}</ul>,
    number: ({children}) => <ol className="list-decimal space-y-2 pl-6 marker:text-fg-subtle">{children}</ol>,
  },
  marks: {
    strong: ({children}) => <strong className="font-medium">{children}</strong>,
    em: ({children}) => <em>{children}</em>,
    link: ({value, children}) => (
      <SmartLink link={value} className="underline underline-offset-3 transition-colors duration-150 hover:text-orange">
        {children}
      </SmartLink>
    ),
  },
}

/** A legal page: label and title on the left, the long text beside it. */
export function LegalDocumentBlock({block}: {block: Block}) {
  const body = block.body as PortableTextBlock[] | null | undefined

  return (
    <Section settings={block} padded={false}>
      <div className="container-site grid grid-cols-1 gap-x-8 gap-y-8 pt-[clamp(120px,12.5vw,180px)] pb-[clamp(72px,9.7vw,140px)] lg:grid-cols-[453fr_907fr]">
        <header className="lg:sticky lg:top-32 lg:self-start">
          {block.eyebrow && <p className="type-eyebrow !text-fg mb-3.5">{block.eyebrow}</p>}
          <h1 className="type-title">{block.heading}</h1>
          {block.lastUpdated && <p className="type-small mt-4 text-fg-subtle">{block.lastUpdated}</p>}
        </header>
        {!!body?.length && (
          <div className="max-w-[907px] text-[16px] leading-[1.6] text-fg [&>*+*]:mt-6">
            <PortableText value={body} components={components} />
          </div>
        )}
      </div>
    </Section>
  )
}
