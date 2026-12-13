import {cacheLife} from 'next/cache'
import {stegaClean} from 'next-sanity'

import type {SettingsData} from '@/sanity/content-types'
import {cachedSanity, getDraftFetchOptions, publishedFetchOptions} from '@/sanity/live'
import {getLocale} from '@/i18n/server'
import {i18nParams} from '@/sanity/params'
import {imageUrl} from '@/sanity/image'
import {SETTINGS_QUERY} from '@/sanity/queries'
import {splitSvgLetters} from '@/lib/svg-letters'

import {HeaderNav} from './HeaderNav'
import {Logo} from './Logo'
import {Intro} from './motion/Intro'
import {Wordmark} from './motion/Wordmark'
import {NewsletterForm} from './NewsletterForm'
import {SanityImage} from './SanityImage'
import {SmartLink} from './SmartLink'

async function currentYear() {
  'use cache'
  cacheLife('days')
  return new Date().getFullYear()
}

async function getSettings(draft: boolean) {
  const options = draft ? await getDraftFetchOptions() : publishedFetchOptions
  const locale = await getLocale()
  const {data} = await cachedSanity({query: SETTINGS_QUERY, params: i18nParams(locale), ...options})
  return data as SettingsData | null
}

/** The letters of an SVG logo in Sanity, or null for other images. An asset's address never changes content. */
async function getLogoLetters(url: string) {
  'use cache'
  cacheLife('max')
  const response = await fetch(url)
  return response.ok ? splitSvgLetters(await response.text()) : null
}

async function lettersOf(image: SettingsData['logo'] | null) {
  if (!image?.asset?._id?.endsWith('-svg')) return null
  const url = imageUrl(image)?.url().split('?')[0]
  return url ? getLogoLetters(url) : null
}

/** The opening animation on the home page, drawn from the logo in Site settings. */
export async function SiteIntro() {
  const settings = await getSettings(false)
  const letters = await lettersOf(settings?.logo ?? null)
  return letters && <Intro {...letters} />
}

export async function SiteHeader({draft}: {draft: boolean}) {
  const settings = await getSettings(draft)
  if (!settings) return null
  const siteTitle = stegaClean(settings.siteTitle) ?? 'Eontyre'

  return (
    <header>
      <HeaderNav
        logo={<Logo image={settings.logo} height={24} siteTitle={siteTitle} />}
        navItems={settings.navItems ?? []}
        secondaryLink={settings.secondaryLink}
        primaryCta={settings.primaryCta}
      />
    </header>
  )
}

const socialPaths: Record<string, string> = {
  linkedin:
    'M6.94 5a2 2 0 1 1-4 0 2 2 0 0 1 4 0zM3 8.5h3.9V21H3zM9.5 8.5h3.7v1.7h.1c.5-1 1.8-2 3.7-2 4 0 4.7 2.6 4.7 6V21h-3.9v-5.7c0-1.4 0-3.1-1.9-3.1s-2.2 1.5-2.2 3V21H9.5z',
  facebook: 'M14 8.5V6.9c0-.8.2-1.2 1.3-1.2H17V2.1C16.6 2 15.8 2 14.9 2 12.5 2 11 3.4 11 6v2.5H8.5V12H11v10h3V12h2.7l.4-3.5z',
  instagram:
    'M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3zm5 3.5A4.5 4.5 0 1 1 7.5 12 4.5 4.5 0 0 1 12 7.5zm0 2A2.5 2.5 0 1 0 14.5 12 2.5 2.5 0 0 0 12 9.5zM17.3 6a1 1 0 1 1-1 1 1 1 0 0 1 1-1z',
  youtube:
    'M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15V9l5.2 3z',
}

const socialNames: Record<string, string> = {
  linkedin: 'LinkedIn',
  facebook: 'Facebook',
  instagram: 'Instagram',
  youtube: 'YouTube',
}

const footerLink = 'text-[13px] text-footer-link transition-colors duration-150 ease-in-out hover:text-fg'

export async function SiteFooter({draft}: {draft: boolean}) {
  const settings = await getSettings(draft)
  if (!settings) return null
  const siteTitle = stegaClean(settings.siteTitle) ?? 'Eontyre'
  const copyright = settings.legal?.copyright?.replace('{year}', String(await currentYear()))
  const wordmark = settings.footerWordmark?.asset ? settings.footerWordmark : settings.logo
  const wordmarkSize = wordmark?.asset?.metadata?.dimensions
  const letters = await lettersOf(wordmark)
  const newsletter = settings.newsletter

  return (
    <footer className="relative overflow-hidden bg-bg text-fg">
      <div className="container-site relative z-10 pt-[clamp(72px,10vw,140px)] pb-[26px]">
        <div className="flex flex-wrap justify-between gap-x-16 gap-y-12">
          <nav aria-label={siteTitle} className="flex min-w-[140px] flex-col gap-3">
            {settings.footerColumns?.flatMap((column) => column.links ?? []).map((item) => (
              <SmartLink key={item._key} link={item.link} className={footerLink}>
                {item.label}
              </SmartLink>
            ))}
          </nav>

          <div className="flex w-full max-w-[400px] flex-col gap-4">
            {newsletter?.title && <h2 className="type-subtitle">{newsletter.title}</h2>}
            {newsletter?.body && <p className="type-body">{newsletter.body}</p>}
            {newsletter?.submitLabel && (
              <NewsletterForm
                submitLabel={newsletter.submitLabel}
                successHeading={newsletter.successHeading ?? ''}
              />
            )}
            {newsletter?.finePrint && <p className="text-[11px] text-fg-subtle">{newsletter.finePrint}</p>}
            {settings.socialLinks && settings.socialLinks.length > 0 && (
              <ul className="mt-6 flex justify-end gap-2.5">
                {settings.socialLinks.map((item) => {
                  const platform = stegaClean(item.platform) ?? ''
                  if (!socialPaths[platform] || !item.url) return null
                  return (
                    <li key={item._key}>
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={socialNames[platform]}
                        className="flex size-9 items-center justify-center rounded-full border border-white/15 text-fg-muted transition-colors duration-200 hover:border-orange hover:bg-[#161616] hover:text-orange"
                      >
                        <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true">
                          <path d={socialPaths[platform]} />
                        </svg>
                      </a>
                    </li>
                  )
                })}
              </ul>
            )}
          </div>
        </div>
      </div>

      <div className="relative">
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[110%]">
          <SanityImage image={settings.footerImage} sizes="100vw" />
          <div className="absolute inset-0 bg-linear-to-b from-bg via-bg/40 to-transparent" />
        </div>
        <div className="container-site relative z-10 pt-[clamp(32px,6vw,80px)]">
          {letters ? (
            <Wordmark {...letters} title={siteTitle} />
          ) : wordmark?.asset && wordmarkSize ? (
            <div className="relative w-full" style={{aspectRatio: `${wordmarkSize.width} / ${wordmarkSize.height}`}}>
              <SanityImage image={wordmark} sizes="1488px" fit="contain" />
            </div>
          ) : null}
          <div className="mt-[clamp(32px,6vw,80px)] flex flex-wrap justify-between gap-4 pb-[26px] text-[13px] text-fg-subtle">
            <span className="flex flex-wrap gap-x-6 gap-y-1">
              {copyright && <span>{copyright}</span>}
              {settings.legal?.link && (
                <SmartLink link={settings.legal.link.link} className="transition-colors duration-150 hover:text-fg">
                  {settings.legal.link.label}
                </SmartLink>
              )}
            </span>
            {settings.tagline && <span>{settings.tagline}</span>}
          </div>
        </div>
      </div>
    </footer>
  )
}
