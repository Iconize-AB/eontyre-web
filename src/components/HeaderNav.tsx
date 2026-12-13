'use client'

import {usePathname} from 'next/navigation'
import {useState, type ReactNode} from 'react'

import {LanguageSwitcher} from '@/i18n/LanguageSwitcher'
import {useDictionary} from '@/i18n/LocaleProvider'
import {pathWithoutLocale} from '@/i18n/paths'
import type {NavItemData} from '@/sanity/content-types'

import {RollingLabel} from './motion/RollingLabel'
import {SmartLink} from './SmartLink'

interface HeaderNavProps {
  logo: ReactNode
  navItems: (NavItemData & {_key: string})[]
  secondaryLink: NavItemData | null
  primaryCta: NavItemData | null
}

const navLink =
  'whitespace-nowrap text-[14px] text-fg-muted transition-colors duration-150 hover:text-fg aria-[current=page]:text-fg'

const ctaLink =
  'rolling inline-flex h-[46px] items-center whitespace-nowrap rounded-full bg-accent px-5 text-[14px] font-medium text-on-accent'

/** The floating menu pill. It stays at the top while the page scrolls. */
export function HeaderNav({logo, navItems, primaryCta}: HeaderNavProps) {
  const pathname = usePathname()
  const {header} = useDictionary()
  const [open, setOpen] = useState(false)

  // The home page ("/", or "/sv" under a path prefix) is never marked as the active page.
  const isActive = (href: string | null | undefined) =>
    !!href && pathWithoutLocale(href) !== '/' && (pathname === href || pathname.startsWith(`${href}/`))

  const links = navItems.map((item) => (
    <SmartLink
      key={item._key}
      link={item.link}
      className={navLink}
      aria-current={isActive(item.link?.href) ? 'page' : undefined}
    >
      {item.label}
    </SmartLink>
  ))

  return (
    <div className="pointer-events-none fixed inset-x-0 top-5 z-50 px-4 sm:px-6">
      <div className="pointer-events-auto mx-auto max-w-[1120px] rounded-[40px] border border-white/10 bg-bg/70 backdrop-blur-xl">
        <div className="flex min-h-[64px] items-center justify-between gap-4 py-2 pr-2 pl-6 sm:pl-[30px]">
          {logo}

          <nav aria-label={header.mainNav} className="hidden items-center gap-8 nav:flex">
            {links}
          </nav>

          <div className="flex items-center gap-3">
            <LanguageSwitcher className="hidden nav:block" />
            {primaryCta && (
              <SmartLink link={primaryCta.link} data-cursor="cta" className={`${ctaLink} hidden sm:inline-flex`}>
                <RollingLabel>{primaryCta.label ?? ''}</RollingLabel>
              </SmartLink>
            )}
            <button
              type="button"
              className="mr-2 cursor-pointer px-2 py-2 text-[14px] text-fg nav:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((value) => !value)}
            >
              {open ? header.closeMenu : header.menu}
            </button>
          </div>
        </div>

        {open && (
          // Clicking any link in the panel closes it.
          <div id="mobile-menu" className="flex flex-col px-6 pb-6 nav:hidden" onClick={() => setOpen(false)}>
            <nav aria-label={header.mainNav} className="flex flex-col border-t border-white/10 pt-3 [&>a]:py-3 [&>a]:text-[18px]">
              {links}
            </nav>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
              <LanguageSwitcher labels="full" />
              {primaryCta && (
                <SmartLink link={primaryCta.link} className={ctaLink}>
                  <RollingLabel>{primaryCta.label ?? ''}</RollingLabel>
                </SmartLink>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
