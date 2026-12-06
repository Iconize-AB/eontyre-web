'use client'

import {useEffect, useId, useRef, useState, type FormEvent, type ReactNode} from 'react'

import {useLocale} from '@/i18n/LocaleProvider'
import {HONEYPOT} from '@/lib/forms'

interface FieldText {
  label: string
  placeholder: string
}

export interface DemoFormProps {
  titleAs: 'h1' | 'h2'
  title: string
  description: string
  fullName: FieldText
  email: FieldText
  company: FieldText
  website: FieldText
  details: FieldText
  /** Text added to the details field for ?integration=…, with {integration} for the name. */
  integrationTemplate: string
  /** The consent sentence with its links, rendered on the server. */
  consent: ReactNode
  submitLabel: string
  successHeading: string
  successBody: string
  messages: {required: string; invalidEmail: string; consentRequired: string; error: string}
}

type FieldName = 'name' | 'email' | 'company' | 'consent'

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const control =
  'w-full rounded-[12px] border border-white/10 bg-[#0e0e0e] px-3.5 text-[16px] text-fg outline-none transition-colors duration-150 placeholder:text-fg-subtle hover:border-white/20 focus-visible:border-white/40 aria-[invalid=true]:border-orange'

/** Reads ?topic= and ?integration= from the address once, so a link can prefill the details. */
function prefillText(template: string) {
  const params = new URLSearchParams(window.location.search)
  const clean = (value: string | null) => (value ?? '').replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, 200)
  const topic = clean(params.get('topic'))
  const integration = clean(params.get('integration'))
  return [topic, integration && template ? template.replace('{integration}', integration) : integration]
    .filter(Boolean)
    .join('\n')
}

export function DemoFormClient(props: DemoFormProps) {
  const {messages} = props
  const id = useId()
  const locale = useLocale()
  const detailsRef = useRef<HTMLTextAreaElement>(null)
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const Title = props.titleAs

  useEffect(() => {
    const textarea = detailsRef.current
    const text = prefillText(props.integrationTemplate)
    if (textarea && text && !textarea.value) textarea.value = text
  }, [props.integrationTemplate])

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const value = (name: string) => String(data.get(name) ?? '').trim()

    const next: Partial<Record<FieldName, string>> = {}
    if (!value('name')) next.name = messages.required
    if (!value('email')) next.email = messages.required
    else if (!EMAIL.test(value('email'))) next.email = messages.invalidEmail
    if (!value('company')) next.company = messages.required
    if (!data.get('consent')) next.consent = messages.consentRequired
    setErrors(next)

    const first = (['name', 'email', 'company', 'consent'] as const).find((name) => next[name])
    if (first) {
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
      return
    }

    setStatus('sending')
    try {
      const response = await fetch('/api/forms', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          formType: 'demo',
          locale,
          name: value('name'),
          email: value('email'),
          company: value('company'),
          workshopWebsite: value('workshopWebsite'),
          details: value('details'),
          consent: 'yes',
          [HONEYPOT]: value(HONEYPOT),
        }),
      })
      setStatus(response.ok ? 'sent' : 'error')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <div role="status" className="flex min-h-[320px] flex-col justify-center gap-4">
        <p className="type-title">{props.successHeading}</p>
        <p className="type-body max-w-[460px]">{props.successBody}</p>
      </div>
    )
  }

  const fieldProps = (name: FieldName) => ({
    id: `${id}-${name}`,
    name,
    'aria-invalid': errors[name] ? (true as const) : undefined,
    'aria-describedby': errors[name] ? `${id}-${name}-error` : undefined,
  })
  const error = (name: FieldName) =>
    errors[name] && (
      <p id={`${id}-${name}-error`} role="alert" className="mt-1.5 text-[13px] text-orange">
        {errors[name]}
      </p>
    )
  const label = (name: string, text: string, required = false) => (
    <label htmlFor={`${id}-${name}`} className="mb-2 block text-[13px] leading-[19.5px] text-fg-muted">
      {text}
      {required && <span aria-hidden="true"> *</span>}
    </label>
  )

  return (
    <>
      <Title className="type-title">{props.title}</Title>
      {props.description && <p className="type-body mt-5 text-fg-subtle">{props.description}</p>}

      <form onSubmit={onSubmit} noValidate className="relative mt-7 flex flex-col gap-[22px]">
        <div>
          {label('name', props.fullName.label, true)}
          <input
            {...fieldProps('name')}
            type="text"
            autoComplete="name"
            maxLength={200}
            placeholder={props.fullName.placeholder}
            className={`${control} h-[50px]`}
          />
          {error('name')}
        </div>
        <div>
          {label('email', props.email.label, true)}
          <input
            {...fieldProps('email')}
            type="email"
            inputMode="email"
            autoComplete="email"
            maxLength={320}
            placeholder={props.email.placeholder}
            className={`${control} h-[50px]`}
          />
          {error('email')}
        </div>
        <div>
          {label('company', props.company.label, true)}
          <input
            {...fieldProps('company')}
            type="text"
            autoComplete="organization"
            maxLength={200}
            placeholder={props.company.placeholder}
            className={`${control} h-[50px]`}
          />
          {error('company')}
        </div>
        <div>
          {label('workshopWebsite', props.website.label)}
          <input
            id={`${id}-workshopWebsite`}
            name="workshopWebsite"
            type="text"
            inputMode="url"
            autoComplete="url"
            maxLength={300}
            placeholder={props.website.placeholder}
            className={`${control} h-[50px]`}
          />
        </div>
        <div>
          {label('details', props.details.label)}
          <textarea
            id={`${id}-details`}
            name="details"
            ref={detailsRef}
            rows={4}
            maxLength={5000}
            placeholder={props.details.placeholder}
            className={`${control} min-h-[100px] resize-y py-3.5`}
          />
        </div>

        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <input name={HONEYPOT} tabIndex={-1} autoComplete="off" />
        </div>

        <button
          type="submit"
          disabled={status === 'sending'}
          className="h-[58px] w-full cursor-pointer rounded-full bg-accent text-[16px] text-on-accent transition-colors duration-150 hover:bg-accent-hover disabled:cursor-wait disabled:opacity-70"
        >
          {props.submitLabel}
        </button>
        {status === 'error' && (
          <p role="alert" className="-mt-2 text-[13px] text-orange">
            {messages.error}
          </p>
        )}

        <div>
          <div className="flex items-start gap-3">
            <span className="relative mt-px size-5 shrink-0">
              <input
                {...fieldProps('consent')}
                type="checkbox"
                className="peer size-5 cursor-pointer appearance-none rounded-[5px] border border-white/25 bg-[#0e0e0e] transition-colors duration-150 checked:border-[#f4f4f4] checked:bg-[#f4f4f4] aria-[invalid=true]:border-orange"
              />
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                className="pointer-events-none absolute inset-0 size-5 text-[#080808] opacity-0 peer-checked:opacity-100"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m5 10.5 3.2 3.2L15 6.8" />
              </svg>
            </span>
            <label htmlFor={`${id}-consent`} className="text-[13px] leading-[19.5px] text-fg-muted [&_a]:text-fg-subtle [&_a]:underline [&_a]:underline-offset-2 [&_a:hover]:text-fg">
              {props.consent}
            </label>
          </div>
          {error('consent')}
        </div>
      </form>
    </>
  )
}
