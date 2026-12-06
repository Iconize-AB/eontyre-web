import {PortableText, stegaClean, type PortableTextComponents} from 'next-sanity'

import {Section} from '@/components/Section'
import {SmartLink} from '@/components/SmartLink'
import type {BlockOf} from '@/sanity/content-types'

import {DemoFormClient} from './DemoFormClient'

type Block = BlockOf<'demoFormBlock'>

/** The consent sentence is inline text inside a <label>, so paragraphs render without a wrapper. */
const consentComponents: PortableTextComponents = {
  block: {normal: ({children}) => <>{children}</>},
  marks: {link: ({value, children}) => <SmartLink link={value}>{children}</SmartLink>},
}

const field = (value: {label?: string | null; placeholder?: string | null} | null | undefined) => ({
  label: value?.label ?? '',
  placeholder: value?.placeholder ?? '',
})

/**
 * The request-a-demo page: the pitch and three steps on the left, the form on the right.
 * On the first block of a page the form title is the H1.
 */
export function DemoFormBlock({block, isFirst}: {block: Block; isFirst?: boolean}) {
  const form = block.form
  if (!form) return null

  const steps = (block.steps ?? []).filter(Boolean)
  const titleAs = isFirst ? 'h1' : 'h2'
  const LeftHeading = isFirst ? 'h2' : 'h3'

  const formProps = stegaClean({
    titleAs: titleAs as 'h1' | 'h2',
    title: form.title ?? '',
    description: form.description ?? '',
    fullName: field(form.fullName),
    email: field(form.email),
    company: field(form.company),
    website: field(form.website),
    details: field(form.details),
    integrationTemplate: form.integrationTemplate ?? '',
    submitLabel: form.submitLabel ?? '',
    successHeading: form.successHeading ?? '',
    successBody: form.successBody ?? '',
    messages: {
      required: form.messages?.required ?? '',
      invalidEmail: form.messages?.invalidEmail ?? '',
      consentRequired: form.messages?.consentRequired ?? '',
      error: form.messages?.error ?? '',
    },
  })

  return (
    <Section
      settings={block}
      padded={false}
      className="relative overflow-hidden bg-[radial-gradient(55%_40%_at_15%_0%,rgba(255,255,255,0.09),transparent_70%),radial-gradient(40%_28%_at_0%_100%,rgba(242,107,29,0.22),transparent_70%)]"
    >
      <div className="container-site grid grid-cols-1 gap-x-6 gap-y-10 pt-[clamp(96px,9.8vw,141px)] pb-[clamp(56px,9.7vw,140px)] lg:grid-cols-[636fr_732fr]">
        <div className="flex flex-col justify-end">
          {block.eyebrow && <p className="type-eyebrow !text-fg mb-6">{block.eyebrow}</p>}
          {block.heading && <LeftHeading className="type-title max-w-[636px]">{block.heading}</LeftHeading>}
          {block.body && <p className="mt-6 max-w-[636px] text-[16px] leading-[1.6] text-fg">{block.body}</p>}
          {steps.length > 0 && (
            <ol className="mt-[42px] grid grid-cols-1 gap-3 sm:grid-cols-[repeat(auto-fit,minmax(150px,204px))]">
              {steps.map((step, index) => (
                <li
                  key={index}
                  className={`flex min-h-[95px] flex-col justify-between gap-5 rounded-[10px] px-3.5 py-[18px] text-[13px] leading-[19.5px] ${
                    index === 0 ? 'bg-[#f4f4f4] text-[#151515]' : 'bg-[#151515] text-fg'
                  }`}
                >
                  <span className={index === 0 ? '' : 'text-fg-subtle'}>{String(index + 1).padStart(2, '0')}</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          )}
        </div>

        <div className="rounded-[24px] bg-[#151515] p-[clamp(22px,3.3vw,48px)]">
          <DemoFormClient {...formProps} consent={form.consent?.length ? <PortableText value={form.consent as never} components={consentComponents} /> : null} />
        </div>
      </div>
    </Section>
  )
}
