'use client'

import {useId, useState, type FormEvent} from 'react'

import {useDictionary, useLocale} from '@/i18n/LocaleProvider'
import {HONEYPOT} from '@/lib/forms'

interface Props {
  submitLabel: string
  successHeading: string
}

/** E-mail field and button in the footer. Posts to /api/forms like every other form. */
export function NewsletterForm({submitLabel, successHeading}: Props) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const id = useId()
  const locale = useLocale()
  const {forms} = useDictionary()

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setStatus('sending')
    const data = Object.fromEntries(new FormData(event.currentTarget))
    try {
      const response = await fetch('/api/forms', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({...data, formType: 'newsletter', locale}),
      })
      setStatus(response.ok ? 'sent' : 'error')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <p role="status" className="rounded-full bg-surface px-6 py-4 text-[16px] text-fg">
        {successHeading}
      </p>
    )
  }

  return (
    <form onSubmit={onSubmit} className="relative">
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          {forms.honeypot}
          <input name={HONEYPOT} tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="flex items-center gap-2 rounded-full bg-surface p-1.5 pl-6">
        <label htmlFor={id} className="sr-only">
          {forms.labels.newsletter.email}
        </label>
        <input
          id={id}
          name="email"
          type="email"
          required
          autoComplete="email"
          maxLength={320}
          placeholder={forms.labels.newsletter.email}
          className="min-w-0 flex-1 bg-transparent py-2 text-[14px] text-fg outline-none placeholder:text-fg-subtle"
        />
        <button
          type="submit"
          disabled={status === 'sending'}
          data-cursor="plus"
          className="h-[46px] cursor-pointer rounded-full bg-accent px-5 text-[14px] font-medium whitespace-nowrap text-on-accent transition-colors duration-150 hover:bg-accent-hover disabled:cursor-wait disabled:opacity-70"
        >
          {submitLabel}
        </button>
      </div>
      {status === 'error' && (
        <p role="alert" className="mt-3 text-[13px] text-fg-muted">
          {forms.error}
        </p>
      )}
    </form>
  )
}
