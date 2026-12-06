/** Pill buttons of the marketplace panel (request, add, setup, clear filters). */
const pillBase =
  'inline-flex items-center justify-center gap-[10px] whitespace-nowrap rounded-full border px-[22px] py-[15px] text-[14px] transition-colors duration-150'

export const pill = `${pillBase} border-[#383838] bg-[#111] text-[#f5f5f5] hover:bg-[#222]`
export const pillPrimary = `${pillBase} border-[#f5f5f5] bg-[#f5f5f5] text-[#050505] hover:bg-white`

/** Small meta label above headings inside the panel ("FOR DEVELOPERS & PARTNERS", "ACCOUNTING / FORTNOX"). */
export const metaLabel = 'text-[11px] uppercase tracking-[1px] text-[#888]'
