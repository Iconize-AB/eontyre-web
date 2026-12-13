'use client'

import {stegaClean} from 'next-sanity'
import {useEffect, useId, useMemo, useRef, useState, type FormEvent, type ReactNode} from 'react'

import {SanityImage} from '@/components/SanityImage'
import {Reveal} from '@/components/motion/Reveal'
import {SmartLink} from '@/components/SmartLink'
import type {BlockOf, ImageData} from '@/sanity/content-types'

import {metaLabel, pill, pillPrimary} from './styles'

type Block = BlockOf<'integrationMarketBlock'>
type Connection = NonNullable<Block['connections']>[number]

interface IntegrationMarketProps {
  block: Block
  /** Server-rendered content shown at the end of the panel (the partner section). */
  children?: ReactNode
}

/** Flag emoji from a two-letter country code ("SE" → 🇸🇪). */
function flag(code: string) {
  const letters = code.toUpperCase().replace(/[^A-Z]/g, '')
  if (letters.length !== 2) return ''
  return String.fromCodePoint(...[...letters].map((letter) => 0x1f1e6 + letter.charCodeAt(0) - 65))
}

/** Adds ?name=value (or &name=value) to a link, keeping any #anchor. */
function withParam(href: string | null | undefined, name: string, value: string) {
  const clean = stegaClean(href)
  if (!clean) return null
  const [path, hash] = clean.split('#')
  return `${path}${path.includes('?') ? '&' : '?'}${name}=${encodeURIComponent(value)}${hash ? `#${hash}` : ''}`
}

const fillCount = (template: string | null | undefined, shown: number, total: number) =>
  (template ?? '').replace('{shown}', String(shown)).replace('{total}', String(total))

/** The icon tile: the connection's logo on a light square, or its first letter. */
function Tile({connection}: {connection: Connection}) {
  const logo = connection.logo as ImageData | null
  return (
    <span
      aria-hidden="true"
      className="relative grid size-12 flex-none place-items-center rounded-xl border border-[#e4e5e7] bg-[#f4f5f6]"
    >
      {logo?.asset ? (
        <span className="relative block size-6">
          <SanityImage image={{...logo, alt: ''}} sizes="24px" fit="contain" />
        </span>
      ) : (
        <span className="text-[19px] font-medium text-[#181818]">{stegaClean(connection.name)?.charAt(0)}</span>
      )}
    </span>
  )
}

export function IntegrationMarket({block, children}: IntegrationMarketProps) {
  const connections = useMemo(() => block.connections ?? [], [block.connections])
  const dialogId = useId()
  const dialogRef = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLElement | null>(null)

  const [query, setQuery] = useState('')
  const [market, setMarket] = useState('')
  const [category, setCategory] = useState('')
  const [openId, setOpenId] = useState<string | null>(null)

  // Categories come from the documents: the marketplace categories that at least one connection uses, in Studio order.
  const categories = useMemo(() => {
    const used = new Set(connections.map((connection) => connection.categoryId))
    return (block.categories ?? []).filter((item) => used.has(item._id))
  }, [block.categories, connections])
  const categoryTitle = (id: string | null | undefined) => categories.find((item) => item._id === id)?.title ?? null

  // Markets come from the documents too: the codes that connections are tagged with, named by the block.
  const markets = useMemo(() => {
    const names = new Map((block.marketNames ?? []).map((item) => [stegaClean(item.code).toUpperCase(), item.name]))
    const codes = new Set(connections.flatMap((connection) => (connection.markets ?? []).map((code) => stegaClean(code).toUpperCase())))
    const ordered = [...names.keys()].filter((code) => codes.has(code))
    const rest = [...codes].filter((code) => !names.has(code)).sort()
    return [...ordered, ...rest].map((code) => ({code, name: names.get(code) ?? code, flag: flag(code)}))
  }, [block.marketNames, connections])
  const marketLabel = (code: string) => {
    const found = markets.find((item) => item.code === code)
    return found ? `${found.flag} ${found.name}`.trim() : code
  }

  const needle = stegaClean(query).trim().toLowerCase()
  const filtered = connections.filter((connection) => {
    if (category && connection.categoryId !== category) return false
    // A connection without markets depends on the workshop's setup, so it stays when a market is chosen.
    const codes = (connection.markets ?? []).map((code) => stegaClean(code).toUpperCase())
    if (market && codes.length && !codes.includes(market)) return false
    if (!needle) return true
    const haystack = [
      connection.name,
      connection.provider,
      connection.shortDescription,
      connection.marketDetail,
      categoryTitle(connection.categoryId),
      ...codes.map((code) => markets.find((item) => item.code === code)?.name ?? code),
    ]
      .map((part) => stegaClean(part ?? ''))
      .join(' ')
      .toLowerCase()
    return haystack.includes(needle)
  })

  const filtering = Boolean(needle || market || category)
  const featured = connections.filter((connection) => connection.featured)
  const selected = connections.find((connection) => connection._id === openId) ?? null

  function clearFilters() {
    setQuery('')
    setMarket('')
    setCategory('')
  }

  function open(connection: Connection, event: {currentTarget: HTMLElement}) {
    trigger.current = event.currentTarget
    setOpenId(connection._id)
  }

  // The native <dialog> handles focus trapping, Escape and the backdrop; this keeps it in step with state.
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (openId && !dialog.open) dialog.showModal()
    if (!openId && dialog.open) dialog.close()
  }, [openId])

  useEffect(() => {
    if (!openId) return
    const html = document.documentElement
    const previous = html.style.overflow
    html.style.overflow = 'hidden'
    return () => {
      html.style.overflow = previous
    }
  }, [openId])

  function onClosed() {
    setOpenId(null)
    trigger.current?.focus()
  }

  // "Request integration" in the empty state carries what the visitor searched for.
  const emptyRequestHref = needle ? withParam(block.requestLink?.href, 'integration', stegaClean(query).trim()) : stegaClean(block.requestLink?.href)

  const detailText = selected ? selected.marketDetail || selected.shortDescription : null
  const setupHref = selected ? withParam(block.setupLink?.href, 'integration', stegaClean(selected.name)) : null

  function availabilityText(connection: Connection) {
    const codes = (connection.markets ?? []).map((code) => stegaClean(code).toUpperCase())
    if (codes.length) return codes.map(marketLabel).join(' · ')
    return connection.availability || block.availability
  }

  const markCard = 'transition-[border-color,transform] duration-200 motion-reduce:transition-none'

  return (
    <div className="@container mx-auto w-full max-w-[1120px] pb-7">
      <div className="mb-7 flex flex-col gap-3 @min-[521px]:flex-row @min-[521px]:items-center">
        <form
          role="search"
          onSubmit={(event: FormEvent) => event.preventDefault()}
          className="relative min-w-0 flex-1"
        >
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-label={stegaClean(block.searchInputLabel) ?? undefined}
            placeholder={stegaClean(block.searchPlaceholder) ?? undefined}
            className="h-[60px] w-full rounded-[16px] border border-[#333] bg-[#0b0b0b] pl-4 pr-[110px] text-[13px] text-white placeholder:text-[#8d8d8d] focus-visible:outline-2 focus-visible:outline-orange @min-[521px]:pl-[22px] @min-[521px]:text-[15px] [&::-webkit-search-cancel-button]:hidden"
          />
          {block.searchLabel && (
            <button
              type="submit"
              className="absolute right-2 top-2 h-11 cursor-pointer rounded-[11px] bg-[#f5f5f5] px-5 text-[13px] text-bg hover:bg-white"
            >
              {block.searchLabel}
            </button>
          )}
        </form>
        {block.requestLabel && block.requestLink?.href && (
          <SmartLink link={block.requestLink} className={pill}>
            {block.requestLabel} <span aria-hidden="true">↗</span>
          </SmartLink>
        )}
      </div>

      <div className="flex flex-col gap-3.5 @min-[851px]:flex-row @min-[851px]:items-center @min-[851px]:justify-between @min-[851px]:gap-5">
        {markets.length > 0 ? (
          <div
            role="group"
            aria-label={stegaClean(block.marketsLabel) ?? undefined}
            className="grid grid-cols-2 gap-1 rounded-xl border border-[#292929] bg-bg p-1 @min-[521px]:flex @min-[521px]:flex-wrap @min-[521px]:self-start"
          >
            <MarketButton pressed={market === ''} onClick={() => setMarket('')}>
              <span aria-hidden="true">◎</span> {block.allMarkets}
            </MarketButton>
            {markets.map((item) => (
              <MarketButton key={item.code} pressed={market === item.code} onClick={() => setMarket(market === item.code ? '' : item.code)}>
                {item.flag && <span aria-hidden="true">{item.flag} </span>}
                {item.name}
              </MarketButton>
            ))}
          </div>
        ) : (
          <span />
        )}
        <div className="flex items-center gap-4">
          <p role="status" aria-live="polite" className="text-[12px] text-[#999]">
            {fillCount(block.countLabel, filtered.length, connections.length)}
          </p>
          {filtering && block.clearLabel && (
            <button
              type="button"
              onClick={clearFilters}
              className="cursor-pointer text-[12px] text-[#e9e9e9] underline underline-offset-4 hover:text-white"
            >
              {block.clearLabel}
            </button>
          )}
        </div>
      </div>

      {categories.length > 0 && (
        <div
          role="group"
          aria-label={stegaClean(block.categoriesLabel) ?? undefined}
          className="mb-[30px] mt-[22px] flex flex-wrap gap-[7px] @min-[521px]:mb-10 @min-[521px]:gap-2"
        >
          <CategoryButton pressed={category === ''} onClick={() => setCategory('')}>
            {block.allCategories}
          </CategoryButton>
          {categories.map((item) => (
            <CategoryButton key={item._id} pressed={category === item._id} onClick={() => setCategory(category === item._id ? '' : item._id)}>
              {item.title}
            </CategoryButton>
          ))}
        </div>
      )}

      {!filtering && featured.length > 0 && (
        <>
          <SectionTitle title={block.featuredTitle} intro={block.featuredIntro} />
          <ul className="mb-10 grid grid-cols-1 gap-[10px] @min-[521px]:grid-cols-3 @min-[851px]:mb-14 @min-[851px]:gap-4">
            {featured.map((connection) => (
              <li key={connection._id} className="flex">
                <button
                  type="button"
                  onClick={(event) => open(connection, event)}
                  aria-haspopup="dialog"
                  className={`${markCard} flex w-full cursor-pointer flex-row items-center gap-3 rounded-[22px] border border-[#3b302b] bg-[linear-gradient(140deg,rgba(246,114,29,0.12),rgba(10,10,10,0.95)_80%)] p-[18px] text-left text-white hover:border-[#6b452e] @min-[521px]:@max-[850px]:flex-col @min-[521px]:@max-[850px]:items-start @min-[851px]:gap-4 @min-[851px]:p-6`}
                >
                  <Tile connection={connection} />
                  <span className="min-w-0 flex-1">
                    <span className="mb-1.5 block text-[17px] tracking-[-0.4px]">{connection.name}</span>
                    <span className="block text-[12px] text-[#999]">{categoryTitle(connection.categoryId)}</span>
                  </span>
                  <span aria-hidden="true" className="text-[14px] text-orange">
                    ↗
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </>
      )}

      <SectionTitle title={block.listTitle} intro={block.listIntro} level={filtering || !featured.length ? 'first' : 'next'} />

      {filtered.length > 0 ? (
        <ul className="grid grid-cols-1 gap-4 @min-[521px]:grid-cols-2 @min-[851px]:grid-cols-3">
          {filtered.map((connection, index) => {
            const title = categoryTitle(connection.categoryId)
            return (
              <Reveal as="li" effect="rise" delay={(index % 3) * 50} key={connection._id} className="flex">
                <article
                  className={`${markCard} group relative flex min-h-[280px] w-full flex-col overflow-hidden rounded-[24px] border border-[#2c2c2c] bg-[linear-gradient(150deg,rgba(40,40,40,0.45),rgba(6,6,6,0.96)_76%)] p-[25px] hover:border-[#6b452e] motion-safe:hover:-translate-y-[3px] @min-[521px]:min-h-[290px] @min-[521px]:p-[26px]`}
                >
                  <div className="mb-[26px] flex items-center justify-between gap-3">
                    <Tile connection={connection} />
                    {title && (
                      <span className="rounded-full border border-[#4d3526] bg-[#1c1510] px-2.5 py-1.5 text-[10px] uppercase tracking-[1px] text-[#c3a38e]">
                        {title}
                      </span>
                    )}
                  </div>
                  <h3 className="mb-2 text-[24px] font-normal leading-[1.2] tracking-[-0.7px]">{connection.name}</h3>
                  {connection.provider && <p className="mb-4 text-[11px] text-[#858585]">{connection.provider}</p>}
                  <p className="mb-[25px] text-[14px] leading-[1.6] text-[#aaa]">{connection.shortDescription}</p>
                  <div className="mt-auto flex items-center justify-between gap-3 border-t border-[#242424] pt-[17px]">
                    <span className="text-[10px] leading-[1.5] text-[#8d8d8d]">{availabilityText(connection)}</span>
                    <button
                      type="button"
                      onClick={(event) => open(connection, event)}
                      aria-haspopup="dialog"
                      aria-label={`${stegaClean(block.viewLabel) ?? ''} ${stegaClean(connection.name) ?? ''}`.trim()}
                      className="flex cursor-pointer items-center gap-2 py-1 text-[12px] text-[#e9e9e9] after:absolute after:inset-0 after:rounded-[24px] after:content-['']"
                    >
                      {block.viewLabel} <span aria-hidden="true" className="text-orange">↗</span>
                    </button>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </ul>
      ) : (
        <div className="rounded-[24px] border border-[#333] px-6 py-[55px] text-center">
          <h3 className="mb-3 text-[24px] font-normal tracking-[-0.7px]">{block.emptyTitle}</h3>
          <p className="mx-auto mb-6 max-w-[480px] text-[14px] text-[#aaa]">{block.emptyText}</p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {block.clearLabel && (
              <button type="button" onClick={clearFilters} className={`${pill} cursor-pointer`}>
                {block.clearLabel}
              </button>
            )}
            {block.requestLabel && emptyRequestHref && (
              <SmartLink link={{href: emptyRequestHref, openInNewTab: block.requestLink?.openInNewTab ?? false}} className={pillPrimary}>
                {block.requestLabel} <span aria-hidden="true">↗</span>
              </SmartLink>
            )}
          </div>
        </div>
      )}

      {block.note && <p className="mt-5 max-w-[740px] text-[12px] leading-[1.6] text-[#777]">{block.note}</p>}

      {children}

      <dialog
        ref={dialogRef}
        aria-labelledby={`${dialogId}-title`}
        onClose={onClosed}
        onClick={(event) => {
          // A click on the backdrop lands on the dialog element itself.
          if (event.target === event.currentTarget) dialogRef.current?.close()
        }}
        className="m-auto max-h-[calc(100dvh-32px)] w-[min(560px,calc(100%-32px))] overflow-visible bg-transparent p-0 text-fg backdrop:bg-black/75 backdrop:backdrop-blur-[9px]"
      >
        {selected && (
          <div className="relative max-h-[calc(100dvh-32px)] overflow-auto rounded-[28px] border border-[#3a3a3a] bg-[#101010] p-7 shadow-[0_30px_100px_#000] @min-[521px]:p-[34px]">
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label={stegaClean(block.closeAriaLabel) ?? undefined}
              className="absolute right-5 top-[17px] cursor-pointer p-2 text-[25px] leading-none text-[#aaa] hover:text-white"
            >
              <span aria-hidden="true">×</span>
            </button>
            <div className="mb-6">
              <Tile connection={selected} />
            </div>
            <p className={`${metaLabel} mb-4`}>
              {[categoryTitle(selected.categoryId), selected.provider].filter(Boolean).join(' / ')}
            </p>
            <h2 id={`${dialogId}-title`} className="my-[18px] text-[30px] font-normal leading-[1.12] tracking-[-1.3px] @min-[521px]:text-[36px]">
              {selected.name}
            </h2>
            {detailText && <p className="mb-6 text-[15px] leading-[1.7] text-[#aaa]">{detailText}</p>}
            {block.detailNote && <small className="my-6 block text-[12px] leading-[1.6] text-[#777]">{block.detailNote}</small>}
            <div className="flex flex-wrap gap-3">
              {block.setupLabel && setupHref && (
                <SmartLink link={{href: setupHref, openInNewTab: block.setupLink?.openInNewTab ?? false}} className={pillPrimary}>
                  {block.setupLabel} <span aria-hidden="true">↗</span>
                </SmartLink>
              )}
              {block.closeLabel && (
                <button type="button" onClick={() => dialogRef.current?.close()} className={`${pill} cursor-pointer`}>
                  {block.closeLabel}
                </button>
              )}
            </div>
          </div>
        )}
      </dialog>
    </div>
  )
}

function SectionTitle({title, intro, level = 'next'}: {title?: string | null; intro?: string | null; level?: 'first' | 'next'}) {
  if (!title && !intro) return null
  return (
    <div className={`mb-[22px] flex flex-col items-start gap-1 @min-[521px]:flex-row @min-[521px]:items-end @min-[521px]:justify-between @min-[521px]:gap-4 ${level === 'first' ? 'mt-0' : 'mt-[34px]'}`}>
      {title && <h2 className="text-[28px] font-normal leading-[1.2] tracking-[-1px] @min-[521px]:text-[30px]">{title}</h2>}
      {intro && <p className="text-[12px] leading-normal text-[#888]">{intro}</p>}
    </div>
  )
}

function MarketButton({pressed, onClick, children}: {pressed: boolean; onClick: () => void; children: ReactNode}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={`cursor-pointer rounded-lg px-3.5 py-2.5 text-[12px] transition-colors duration-150 ${
        pressed ? 'bg-[#f5f5f5] text-[#0a0a0a]' : 'bg-transparent text-[#aaa] hover:text-white'
      }`}
    >
      {children}
    </button>
  )
}

function CategoryButton({pressed, onClick, children}: {pressed: boolean; onClick: () => void; children: ReactNode}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={`cursor-pointer rounded-full border px-3 py-[9px] text-[11px] transition-colors duration-150 @min-[521px]:px-3.5 @min-[521px]:text-[12px] ${
        pressed
          ? 'border-[#f5f5f5] bg-[#f5f5f5] text-[#0a0a0a]'
          : 'border-[#333] bg-[#0c0c0c] text-[#aaa] hover:border-[#555] hover:text-white'
      }`}
    >
      {children}
    </button>
  )
}
