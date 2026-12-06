'use client'

import {useState, type ReactNode} from 'react'

export interface PostGridItem {
  id: string
  category: string
  /** Lower-case title, category and excerpt, searched by the search field. */
  searchText: string
  /** The server-rendered card. */
  card: ReactNode
}

interface PostGridListProps {
  items: PostGridItem[]
  /** One filter button per category, after the "all" button. */
  categories: string[]
  labels: {
    placeholder: string
    searchLabel: string
    searchButton: string
    /** With {shown} and {total} in place of the numbers. */
    counter: string
    filterLabel: string
    allLabel: string
    emptyHeading: string
    emptyText: string
    clearLabel: string
  }
}

/**
 * Search field, filter buttons and the card grid. Every card is in the HTML; the filter only
 * hides the ones that do not match, so search engines and visitors without scripts see them all.
 */
export function PostGridList({items, categories, labels}: PostGridListProps) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('')

  const terms = query.toLowerCase().split(/\s+/).filter(Boolean)
  const matching = new Set(
    items
      .filter((item) => (!category || item.category === category) && terms.every((term) => item.searchText.includes(term)))
      .map((item) => item.id),
  )

  const shown = matching.size
  const counter = labels.counter.replace('{shown}', String(shown)).replace('{total}', String(items.length))
  const filtered = Boolean(query || category)

  function clear() {
    setQuery('')
    setCategory('')
  }

  return (
    <div className="mt-[clamp(32px,4.5vw,64px)]">
      <div className="flex flex-col gap-5 rounded-[24px] border border-white/[0.14] bg-[#0a0a0a] p-5 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-5">
          <form
            role="search"
            onSubmit={(event) => event.preventDefault()}
            className="flex w-full max-w-[540px] flex-1 items-center gap-2 rounded-full border border-white/[0.16] bg-[#111] py-1.5 pr-1.5 pl-5 focus-within:outline-2 focus-within:outline-offset-[3px] focus-within:outline-orange"
          >
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={labels.placeholder}
              aria-label={labels.searchLabel}
              className="min-w-0 flex-1 bg-transparent text-[14px] text-white outline-none placeholder:text-fg-subtle [&::-webkit-search-cancel-button]:hidden"
            />
            <button
              type="submit"
              className="cursor-pointer rounded-full bg-accent px-[18px] py-3 text-[12px] text-on-accent transition-colors duration-150 hover:bg-accent-hover"
            >
              {labels.searchButton}
            </button>
          </form>
          <p role="status" aria-live="polite" className="text-[12px] whitespace-nowrap text-fg-subtle">
            {counter}
          </p>
        </div>

        {categories.length > 0 && (
          <div role="group" aria-label={labels.filterLabel} className="flex flex-wrap gap-2">
            <FilterButton active={!category} onClick={() => setCategory('')}>
              {labels.allLabel}
            </FilterButton>
            {categories.map((name) => (
              <FilterButton key={name} active={category === name} onClick={() => setCategory(category === name ? '' : name)}>
                {name}
              </FilterButton>
            ))}
          </div>
        )}
      </div>

      <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <li key={item.id} hidden={!matching.has(item.id)}>
            {item.card}
          </li>
        ))}
      </ul>

      {shown === 0 && (
        <div className="mt-6 rounded-[24px] border border-white/[0.14] bg-[#0b0b0b] p-9 text-center">
          <h3 className="text-[24px] font-normal tracking-[-0.03em] text-fg">{labels.emptyHeading}</h3>
          <p className="mx-auto mt-3 max-w-[480px] text-[14px] leading-[1.6] text-[#aaa]">{labels.emptyText}</p>
          {filtered && (
            <button
              type="button"
              onClick={clear}
              className="mt-[22px] cursor-pointer rounded-full bg-accent px-[18px] py-3 text-[12px] text-on-accent transition-colors duration-150 hover:bg-accent-hover"
            >
              {labels.clearLabel}
            </button>
          )}
        </div>
      )}
    </div>
  )
}

function FilterButton({active, onClick, children}: {active: boolean; onClick: () => void; children: ReactNode}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className="cursor-pointer rounded-full border border-white/[0.16] bg-[#111] px-3 py-[9px] text-[11px] text-[#aaa] transition-colors duration-150 hover:text-fg aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-on-accent aria-pressed:hover:text-on-accent sm:px-[15px] sm:py-2.5 sm:text-[12px]"
    >
      {children}
    </button>
  )
}
