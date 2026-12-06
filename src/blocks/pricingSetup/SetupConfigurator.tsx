'use client'

import {useId, useState, type FormEvent} from 'react'

import {useLocale} from '@/i18n/LocaleProvider'
import {HONEYPOT} from '@/lib/forms'

export interface ConfiguratorProps {
  title: string
  resetLabel: string
  locations: {label: string; options: string[]}
  people: {label: string; options: string[]}
  workflowsLabel: string
  workflows: {key: string; title: string; description: string; selected: boolean}[]
  summaryLabel: string
  emptyText: string
  email: {label: string; placeholder: string}
  company: {label: string; placeholder: string}
  submitLabel: string
  successHeading: string
  successBody: string
  messages: {required: string; invalidEmail: string; error: string}
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const inputClass =
  'h-11 w-full rounded-[10px] border border-[#383838] bg-[#151515] px-3 text-[12px] text-[#ddd] outline-none transition-colors duration-150 placeholder:text-fg-subtle hover:border-[#4a4a4a] focus-visible:border-orange'

const pillClass =
  'relative flex h-[54px] w-full cursor-pointer items-center justify-between rounded-full border border-[#f4f4f4] bg-[#f4f4f4] px-[23px] text-[13px] text-on-accent transition-colors duration-150 hover:bg-white disabled:cursor-wait disabled:opacity-70'

export function SetupConfigurator(props: ConfiguratorProps) {
  const {workflows, messages} = props
  const id = useId()
  const locale = useLocale()

  const initialSelected = () => workflows.filter((tile) => tile.selected).map((tile) => tile.key)
  const [locations, setLocations] = useState(props.locations.options[0] ?? '')
  const [people, setPeople] = useState(props.people.options[0] ?? '')
  const [selected, setSelected] = useState<string[]>(initialSelected)
  const [email, setEmail] = useState('')
  const [company, setCompany] = useState('')
  const [invalid, setInvalid] = useState<'email' | null>(null)
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  const chosen = workflows.filter((tile) => selected.includes(tile.key))

  function reset() {
    setLocations(props.locations.options[0] ?? '')
    setPeople(props.people.options[0] ?? '')
    setSelected(initialSelected())
    setInvalid(null)
  }

  function toggle(key: string) {
    setSelected((current) => (current.includes(key) ? current.filter((item) => item !== key) : [...current, key]))
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const trimmed = email.trim()
    if (!EMAIL.test(trimmed)) {
      setInvalid('email')
      document.getElementById(`${id}-email`)?.focus()
      return
    }
    setInvalid(null)
    setStatus('sending')
    const honeypot = new FormData(event.currentTarget).get(HONEYPOT)
    try {
      const response = await fetch('/api/forms', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          formType: 'quote',
          locale,
          locations,
          people,
          workflows: chosen.map((tile) => tile.title).join(' | '),
          email: trimmed,
          company: company.trim(),
          [HONEYPOT]: honeypot ?? '',
        }),
      })
      setStatus(response.ok ? 'sent' : 'error')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <div role="status" className="flex h-full flex-col justify-center gap-3 py-10">
        <p className="text-[clamp(22px,2vw,28px)] leading-[1.2] tracking-[-0.03em] text-fg">{props.successHeading}</p>
        <p className="max-w-[460px] text-[14px] leading-[1.6] text-fg-muted">{props.successBody}</p>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} noValidate className="relative flex h-full flex-col">
      <div className="flex items-start justify-between gap-4">
        <h3 className="text-[24px] leading-[1.2] tracking-[-0.025em] text-[#f5f5f5]">{props.title}</h3>
        <button
          type="button"
          onClick={reset}
          className="-my-2 cursor-pointer py-2 text-[11px] text-fg-subtle transition-colors duration-150 hover:text-fg"
        >
          {props.resetLabel}
        </button>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <SelectField
          id={`${id}-locations`}
          label={props.locations.label}
          options={props.locations.options}
          value={locations}
          onChange={setLocations}
        />
        <SelectField
          id={`${id}-people`}
          label={props.people.label}
          options={props.people.options}
          value={people}
          onChange={setPeople}
        />
      </div>

      <fieldset className="mt-[30px] min-w-0">
        <legend className="mb-3.5 text-[11px] tracking-[0.09em] text-[#888] uppercase">{props.workflowsLabel}</legend>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {workflows.map((tile) => (
            <label
              key={tile.key}
              className="group relative flex min-h-[110px] cursor-pointer items-start gap-[11px] rounded-[14px] border border-[#303030] bg-[#101010] px-[13px] py-[15px] transition-colors duration-150 hover:border-[#444] has-[:checked]:border-[#765035] has-[:checked]:bg-[linear-gradient(140deg,rgba(246,114,29,0.08),#101010_85%)] has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-orange"
            >
              <input
                type="checkbox"
                checked={selected.includes(tile.key)}
                onChange={() => toggle(tile.key)}
                className="peer sr-only"
              />
              <span
                aria-hidden="true"
                className="mt-px flex size-[17px] shrink-0 items-center justify-center rounded-[4px] border border-[#555] text-[11px] leading-none text-transparent transition-colors duration-150 peer-checked:border-orange peer-checked:bg-orange peer-checked:text-[#111]"
              >
                ✓
              </span>
              <span className="min-w-0">
                <strong className="block text-[12px] leading-[18px] font-normal text-[#ddd]">{tile.title}</strong>
                <small className="mt-1 block text-[10px] leading-[17px] text-[#888]">{tile.description}</small>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-email`} className="mb-2 block text-[11px] leading-[16px] text-[#aaa]">
            {props.email.label}
          </label>
          <input
            id={`${id}-email`}
            type="email"
            inputMode="email"
            autoComplete="email"
            maxLength={320}
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder={props.email.placeholder}
            aria-invalid={invalid === 'email'}
            aria-describedby={invalid === 'email' ? `${id}-email-error` : undefined}
            className={`${inputClass} ${invalid === 'email' ? 'border-orange' : ''}`}
          />
          {invalid === 'email' && (
            <p id={`${id}-email-error`} role="alert" className="mt-1.5 text-[11px] text-orange">
              {email.trim() ? messages.invalidEmail : messages.required}
            </p>
          )}
        </div>
        <div>
          <label htmlFor={`${id}-company`} className="mb-2 block text-[11px] leading-[16px] text-[#aaa]">
            {props.company.label}
          </label>
          <input
            id={`${id}-company`}
            type="text"
            autoComplete="organization"
            maxLength={200}
            value={company}
            onChange={(event) => setCompany(event.target.value)}
            placeholder={props.company.placeholder}
            className={inputClass}
          />
        </div>
      </div>

      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <input name={HONEYPOT} tabIndex={-1} autoComplete="off" />
      </div>

      <div className="mt-8 border-t border-white/10 pt-6">
        <h4 className="text-[10px] tracking-[0.12em] text-orange uppercase">{props.summaryLabel}</h4>
        <div aria-live="polite" className="mt-2.5 text-[12px] leading-[21.6px] text-[#999]">
          <p>{[locations, people].filter(Boolean).join(' · ')}</p>
          <p>{chosen.length ? chosen.map((tile) => tile.title).join(' · ') : props.emptyText}</p>
        </div>
      </div>

      <button type="submit" disabled={status === 'sending'} className={`${pillClass} mt-5`}>
        <span>{props.submitLabel}</span>
        <span aria-hidden="true" className="text-[13px]">
          ↗
        </span>
      </button>
      {status === 'error' && (
        <p role="alert" className="mt-3 text-[12px] text-orange">
          {messages.error}
        </p>
      )}
    </form>
  )
}

function SelectField({
  id,
  label,
  options,
  value,
  onChange,
}: {
  id: string
  label: string
  options: string[]
  value: string
  onChange: (value: string) => void
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-[11px] leading-[16px] text-[#aaa]">
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className={`${inputClass} cursor-pointer appearance-none pr-9`}
        >
          {options.map((option, index) => (
            <option key={`${index}-${option}`} value={option} className="bg-[#151515]">
              {option}
            </option>
          ))}
        </select>
        <svg
          aria-hidden="true"
          viewBox="0 0 12 12"
          className="pointer-events-none absolute top-1/2 right-3.5 size-3 -translate-y-1/2 text-fg-subtle"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="M2.5 4.5 6 8l3.5-3.5" />
        </svg>
      </div>
    </div>
  )
}
