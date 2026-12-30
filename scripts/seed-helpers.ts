import {randomUUID} from 'node:crypto'

export const key = () => randomUUID().slice(0, 12)

/** Image asset IDs by short name, resolved in seed.ts. */
export type Images = Record<
  | 'logoWhite'
  | 'logoBlack'
  | 'hero'
  | 'warehouse'
  | 'counter'
  | 'truck'
  | 'repair'
  | 'carDust'
  | 'liftWheel'
  | 'mechanicTyre'
  | 'stackAlloy'
  | 'tyreHotel'
  | 'wheelChange',
  string
>

/** Pages created by the seed, by path. Links to these become references; anything else stays a URL. */
export const PAGE_IDS: Record<string, string> = {
  '/': 'page-home',
  '/business-system': 'page-business-system',
  '/webshop': 'page-webshop',
  '/api': 'page-api',
  '/integrations': 'page-integrations',
  '/who-its-for': 'page-who-its-for',
  '/news': 'page-news',
  '/pricing': 'page-pricing',
  '/blog': 'page-blog',
  '/tire-software': 'page-tire-software',
  '/e-commerce': 'page-e-commerce',
  '/data': 'page-data',
  '/request-demo': 'page-request-demo',
  '/legal/privacy-policy': 'page-legal-privacy-policy',
  '/legal/data-processing': 'page-legal-data-processing',
  '/about': 'page-about',
  '/support': 'page-support',
  '/start': 'page-start',
}

export function image(assetId: string, alt: string, hotspot?: {x: number; y: number}) {
  return {
    _type: 'image',
    asset: {_type: 'reference', _ref: assetId},
    alt,
    ...(hotspot && {
      hotspot: {_type: 'sanity.imageHotspot', x: hotspot.x, y: hotspot.y, width: 0.4, height: 0.4},
      crop: {_type: 'sanity.imageCrop', top: 0, bottom: 0, left: 0, right: 0},
    }),
  }
}

/** A path such as "/about#contact" links to that page and block; other values stay URLs. */
export function link(target: string) {
  const [path, anchor] = target.split('#')
  const pageId = PAGE_IDS[path]
  if (pageId) {
    return {
      _type: 'link',
      linkType: 'internal',
      page: {_type: 'reference', _ref: pageId},
      ...(anchor && {anchor}),
      openInNewTab: false,
    }
  }
  if (target.startsWith('/integrations/')) {
    return {
      _type: 'link',
      linkType: 'internal',
      page: {_type: 'reference', _ref: `integration-${target.split('/')[2]}`},
      openInNewTab: false,
    }
  }
  return {_type: 'link', linkType: 'external', url: target, openInNewTab: false}
}

export const navItem = (label: string, target: string) => ({_key: key(), _type: 'navItem', label, link: link(target)})

export const button = (label: string, target: string, variant: 'primary' | 'outline' = 'primary') => ({
  _key: key(),
  _type: 'button',
  label,
  variant,
  link: link(target),
})

/** Portable Text. Strings are paragraphs; arrays mix text and `{text, href}` links in one paragraph. */
type Inline = string | {text: string; href: string}
export function pt(...paragraphs: (string | Inline[])[]) {
  return paragraphs.map((paragraph) => {
    const parts = typeof paragraph === 'string' ? [paragraph] : paragraph
    const markDefs: Record<string, unknown>[] = []
    const children = parts.map((part) => {
      if (typeof part === 'string') return {_type: 'span', _key: key(), text: part, marks: []}
      const markKey = key()
      markDefs.push({_key: markKey, ...link(part.href)})
      return {_type: 'span', _key: key(), text: part.text, marks: [markKey]}
    })
    return {_type: 'block', _key: key(), style: 'normal', markDefs, children}
  })
}

const settings = (overrides: {background?: 'surface'; anchorId?: string; paddingTop?: 'none'; hidden?: boolean} = {}) => ({
  theme: 'dark',
  background: overrides.background ?? 'default',
  paddingTop: overrides.paddingTop ?? 'default',
  ...(overrides.anchorId && {anchorId: overrides.anchorId}),
  // Built but not shown on the site until someone switches it on in the Studio.
  hideOnSite: Boolean(overrides.hidden),
})

type Settings = Parameters<typeof settings>[0]

// Block builders. Keep field names in step with src/blocks/*/schema.ts.

export const pageHero = (
  fields: {
    eyebrow?: string
    heading: string
    body?: ReturnType<typeof pt>
    buttons?: ReturnType<typeof button>[]
    contactLines?: {label: string; href: string}[]
    media?: 'none' | 'image' | 'imageTop' | 'code'
    image?: ReturnType<typeof image>
    code?: {method: string; path: string; code: string}
  },
  anchorId?: string,
) => ({
  _key: key(),
  _type: 'pageHeroBlock',
  eyebrow: fields.eyebrow,
  heading: fields.heading,
  body: fields.body,
  buttons: fields.buttons,
  contactLines: fields.contactLines?.map((line) => ({_key: key(), _type: 'contactLine', ...line})),
  media: fields.media ?? 'none',
  image: fields.image,
  ...(fields.code && {codeMethod: fields.code.method, codePath: fields.code.path, code: fields.code.code}),
  theme: 'dark',
  ...(anchorId && {anchorId}),
})

export const anchorNav = (items: [label: string, anchorId: string][]) => ({
  _key: key(),
  _type: 'anchorNavBlock',
  items: items.map(([label, anchorId]) => ({_key: key(), _type: 'anchorNavItem', label, anchorId})),
  // This block has no "space above" setting.
  theme: 'dark',
  background: 'default',
})

export const productScreen = (
  fields: {heading: string; body: ReturnType<typeof pt>; note?: string; screen: string; layout?: 'split' | 'stacked'},
  options?: Settings,
) => ({_key: key(), _type: 'productScreenBlock', ...fields, ...settings(options)})

export const textMedia = (
  fields: {
    eyebrow?: string
    heading: string
    body: ReturnType<typeof pt>
    image: ReturnType<typeof image>
    imagePosition: 'left' | 'right'
    list?: string[]
    listStyle?: 'numbered' | 'plain'
  },
  options?: Settings,
) => ({_key: key(), _type: 'textMediaBlock', ...fields, ...settings(options)})

export const featureGrid = (
  fields: {
    heading?: string
    body?: ReturnType<typeof pt>
    headerLink?: ReturnType<typeof navItem>
    variant: 'topRule' | 'numbered' | 'steps' | 'cards'
    layout?: 'full' | 'split'
    items: {title: string; body?: ReturnType<typeof pt>; link?: string}[]
  },
  options?: Settings,
) => ({
  _key: key(),
  _type: 'featureGridBlock',
  heading: fields.heading,
  body: fields.body,
  headerLink: fields.headerLink && {...fields.headerLink, _key: undefined},
  variant: fields.variant,
  layout: fields.layout ?? 'full',
  source: 'manual',
  items: fields.items.map((item) => ({
    _key: key(),
    _type: 'featureGridItem',
    title: item.title,
    body: item.body,
    ...(item.link && {link: link(item.link)}),
  })),
  ...settings(options),
})

/** Questions for an add-on or integration document, or for a FAQ block that writes its own. */
export const faqItems = (questions: [question: string, answer: string][]) =>
  questions.map(([question, answer]) => ({_key: key(), _type: 'faqItem', question, answer: pt(answer)}))

export const faqBlock = (
  fields: {heading?: string; source: 'document' | 'custom'; items?: ReturnType<typeof faqItems>},
  options?: Settings,
) => ({_key: key(), _type: 'faqBlock', openFirst: true, ...fields, ...settings(options)})

export const linkList = (
  fields: {
    heading: string
    body: ReturnType<typeof pt>
    button?: ReturnType<typeof button>
    items: {label: string; meta?: string; link?: string}[]
  },
  options?: Settings,
) => ({
  _key: key(),
  _type: 'linkListBlock',
  heading: fields.heading,
  body: fields.body,
  button: fields.button && {...fields.button, _key: undefined},
  items: fields.items.map((item) => ({
    _key: key(),
    _type: 'linkListItem',
    label: item.label,
    meta: item.meta,
    ...(item.link && {link: link(item.link)}),
  })),
  ...settings(options),
})

export const richTextBlock = (fields: {heading: string; body: ReturnType<typeof pt>; layout?: 'split' | 'single'}, options?: Settings) => ({
  _key: key(),
  _type: 'richTextBlock',
  layout: 'split',
  ...fields,
  ...settings(options),
})

export const imageBlock = (img: ReturnType<typeof image>, aspect: '21:8' | '16:9' | '3:2', options?: Settings) => ({
  _key: key(),
  _type: 'imageBlock',
  image: img,
  aspect,
  ...settings(options),
})

export const featureRows = (
  rows: {title: string; body: string; image: ReturnType<typeof image>; link?: string; linkLabel?: string}[],
  options: {style?: 'panels' | 'editorial'; imagePosition?: 'right' | 'alternate'} & Settings = {},
) => ({
  _key: key(),
  _type: 'featureRowsBlock',
  rows: rows.map((row) => ({
    _key: key(),
    _type: 'featureRow',
    title: row.title,
    body: row.body,
    image: row.image,
    ...(row.link && {link: link(row.link)}),
    linkLabel: row.linkLabel,
  })),
  style: options.style ?? 'panels',
  imagePosition: options.imagePosition ?? 'right',
  ...settings(options),
})

/** The closing call to action: small label, big heading, one button. See src/blocks/bigCta. */
export const bigCta = (
  fields: {
    eyebrow?: string
    heading: string
    button: [label: string, target: string]
    secondButton?: [label: string, target: string]
    image?: ReturnType<typeof image>
    showGlobe?: boolean
  },
  options?: Settings,
) => ({
  _key: key(),
  _type: 'bigCtaBlock',
  eyebrow: fields.eyebrow,
  heading: fields.heading,
  buttons: [
    button(fields.button[0], fields.button[1]),
    ...(fields.secondButton ? [button(fields.secondButton[0], fields.secondButton[1], 'outline')] : []),
  ],
  showGlobe: Boolean(fields.showGlobe),
  image: fields.image,
  ...settings(options),
})

export const stats = (items: [string, string][]) => ({
  _key: key(),
  _type: 'statsBlock',
  items: items.map(([value, label]) => ({_key: key(), _type: 'stat', value, label})),
  theme: 'dark',
  background: 'default',
})

export const logoGrid = (fields: {
  heading: string
  body: string
  button?: ReturnType<typeof button>
  /** Integration IDs without the "integration-" prefix. */
  items: string[]
  paddingTop?: 'default' | 'none'
}) => ({
  _key: key(),
  _type: 'logoGridBlock',
  heading: fields.heading,
  body: fields.body,
  button: fields.button && {...fields.button, _key: undefined},
  items: fields.items.map((id) => ({_key: key(), _type: 'reference', _ref: `integration-${id}`})),
  ...settings({paddingTop: fields.paddingTop === 'none' ? 'none' : undefined}),
})

export const integrationDirectory = (options?: Settings) => ({
  _key: key(),
  _type: 'integrationDirectoryBlock',
  showFilter: true,
  ...settings(options),
})

export const newsList = (options?: Settings) => ({
  _key: key(),
  _type: 'newsListBlock',
  showFeatured: true,
  showFilter: true,
  pageSize: 10,
  ...settings(options),
})

export const form = (
  fields: {
    formType: 'contact' | 'trial' | 'newsletter'
    heading: string
    body?: ReturnType<typeof pt>
    submitLabel: string
    finePrint?: ReturnType<typeof pt>
    successHeading: string
    successBody?: string
    layout: 'split' | 'withImage' | 'inline'
    headingLevel?: 'h1' | 'h2'
    image?: ReturnType<typeof image>
  },
  options?: Settings,
) => ({
  _key: key(),
  _type: 'formBlock',
  headingLevel: 'h2',
  errorText: 'Something went wrong. Please try again, or call us.',
  ...fields,
  ...settings(options),
})

export const ctaBanner = (
  fields: {
    heading: string
    body?: string
    buttons: ReturnType<typeof button>[]
    style: 'photo' | 'accent' | 'surface'
    image?: ReturnType<typeof image>
  },
  anchorId?: string,
) => ({
  _key: key(),
  _type: 'ctaBannerBlock',
  ...fields,
  ...(fields.style === 'photo' && {overlayOpacity: 0.55}),
  theme: 'dark',
  ...(anchorId && {anchorId}),
})

export function page(slug: string, title: string, description: string, blocks: unknown[]) {
  // The home page has its own slug but is served at "/".
  const _id = PAGE_IDS[slug === 'home' ? '/' : `/${slug}`]
  if (!_id) throw new Error(`Add "/${slug}" to PAGE_IDS`)
  return {
    _id,
    _type: 'page',
    title,
    slug: {_type: 'slug', current: slug},
    seo: {_type: 'seo', description, noIndex: false},
    blocks,
  }
}

/** Home page, "Connect orders, deliveries and invoices": a sideways row of module cards. See src/blocks/moduleCarousel. */
export const moduleCarousel = (
  fields: {
    label?: string
    heading: string
    items: {label: string; title: string; description: string; image: ReturnType<typeof image>; meta?: string; status?: string}[]
    previousLabel?: string
    nextLabel?: string
  },
  options?: Settings,
) => ({
  _key: key(),
  _type: 'moduleCarouselBlock',
  label: fields.label,
  heading: fields.heading,
  items: fields.items.map((item) => ({_key: key(), _type: 'moduleCard', ...item})),
  previousLabel: fields.previousLabel ?? 'Previous',
  nextLabel: fields.nextLabel ?? 'Next',
  ...settings(options),
})

/** Home page, "See what changes with the season": four cards with a winter/summer switch. See src/blocks/seasonPlans. */
export const seasonPlans = (
  fields: {
    label?: string
    heading: string
    winterLabel: string
    summerLabel: string
    unit?: string
    plans: {
      label: string
      title: string
      winterText: string
      summerText: string
      list: string[]
      buttonLabel: string
      buttonLink: string
      highlighted?: boolean
      badge?: string
    }[]
    footnote?: string
  },
  options?: Settings,
) => ({
  _key: key(),
  _type: 'seasonPlansBlock',
  label: fields.label,
  heading: fields.heading,
  winterLabel: fields.winterLabel,
  summerLabel: fields.summerLabel,
  unit: fields.unit,
  plans: fields.plans.map(({buttonLink, ...plan}) => ({
    _key: key(),
    _type: 'seasonPlan',
    highlighted: false,
    ...plan,
    buttonLink: link(buttonLink),
  })),
  footnote: fields.footnote,
  ...settings(options),
})

/** Home page, "One industry. Six ways to take part.": story slides, the vision and two numbers. See src/blocks/stories. */
export const stories = (
  fields: {
    label?: string
    heading: string
    previousLabel?: string
    nextLabel?: string
    scenes: {label: string; title: string; caption: string; description: string; image: ReturnType<typeof image>}[]
    vision: {label: string; title: string; description: string; icons?: ReturnType<typeof image>[]}
    visionStats: {label: string; value: string; description: string}[]
  },
  options?: Settings,
) => ({
  _key: key(),
  _type: 'storiesBlock',
  label: fields.label,
  heading: fields.heading,
  previousLabel: fields.previousLabel ?? 'Previous',
  nextLabel: fields.nextLabel ?? 'Next',
  scenes: fields.scenes.map((scene) => ({_key: key(), _type: 'scene', ...scene})),
  vision: {
    ...fields.vision,
    icons: fields.vision.icons?.map((icon) => ({_key: key(), ...icon})),
  },
  visionStats: fields.visionStats.map((stat) => ({_key: key(), _type: 'visionStat', ...stat})),
  ...settings(options),
})

/** Home page FAQ with group tabs, a contact card and a tall image. See src/blocks/faqGroups. */
export const faqGroups = (
  fields: {
    label?: string
    heading: string
    groups: {title: string; questions: [question: string, answer: string][]}[]
    image?: ReturnType<typeof image>
    contactTitle?: string
    contactBody?: string
    contactButton?: ReturnType<typeof button>
  },
  options?: Settings,
) => ({
  _key: key(),
  _type: 'faqGroupsBlock',
  label: fields.label,
  heading: fields.heading,
  groups: fields.groups.map((group) => ({
    _key: key(),
    _type: 'faqGroup',
    title: group.title,
    questions: group.questions.map(([question, answer]) => ({_key: key(), _type: 'faqGroupQuestion', question, answer})),
  })),
  image: fields.image,
  contactTitle: fields.contactTitle,
  contactBody: fields.contactBody,
  contactButton: fields.contactButton && {...fields.contactButton, _key: undefined},
  ...settings(options),
})

// ---- Blocks of the content plan (December 2026). Keep field names in step with src/blocks/*/schema.ts.

export const globeHero = (fields: {eyebrow?: string; heading: string; body?: string; buttons?: ReturnType<typeof button>[]; morph?: boolean}) => ({
  _key: key(),
  _type: 'globeHeroBlock',
  ...fields,
  morph: fields.morph ?? true,
  theme: 'dark',
  background: 'default',
  hideOnSite: false,
})

export const liveStats = (
  fields: {eyebrow?: string; heading: string; items: [value: string, label: string, suffix?: string][]; note?: string},
  options?: Settings,
) => ({
  _key: key(),
  _type: 'liveStatsBlock',
  eyebrow: fields.eyebrow,
  heading: fields.heading,
  items: fields.items.map(([value, label, suffix]) => ({_key: key(), _type: 'liveStat', value, label, ...(suffix && {suffix})})),
  note: fields.note,
  ...settings(options),
})

export const splitFeature = (
  fields: {
    eyebrow?: string
    heading: string
    body?: ReturnType<typeof pt>
    points?: [title: string, text?: string][]
    buttons?: ReturnType<typeof button>[]
    image?: ReturnType<typeof image>
    screen?: ReturnType<typeof image>
    imagePosition?: 'left' | 'right'
  },
  options?: Settings,
) => ({
  _key: key(),
  _type: 'splitFeatureBlock',
  eyebrow: fields.eyebrow,
  heading: fields.heading,
  body: fields.body,
  points: fields.points?.map(([title, text]) => ({_key: key(), _type: 'featurePoint', title, ...(text && {text})})),
  buttons: fields.buttons,
  image: fields.image,
  screen: fields.screen,
  imagePosition: fields.imagePosition ?? 'right',
  ...settings(options),
})

export const logoWall = (fields: {eyebrow?: string; heading: string; body?: string; button?: ReturnType<typeof button>}, options?: Settings) => ({
  _key: key(),
  _type: 'logoWallBlock',
  eyebrow: fields.eyebrow,
  heading: fields.heading,
  body: fields.body,
  button: fields.button && {...fields.button, _key: undefined},
  ...settings(options),
})

export const latestPosts = (fields: {eyebrow?: string; heading: string; readLabel: string; allLink?: ReturnType<typeof button>}, options?: Settings) => ({
  _key: key(),
  _type: 'latestPostsBlock',
  eyebrow: fields.eyebrow,
  heading: fields.heading,
  readLabel: fields.readLabel,
  allLink: fields.allLink && {...fields.allLink, _key: undefined},
  ...settings(options),
})

export const team = (fields: {eyebrow?: string; heading: string; body?: string; people?: [name: string, role: string][]}, options?: Settings) => ({
  _key: key(),
  _type: 'teamBlock',
  eyebrow: fields.eyebrow,
  heading: fields.heading,
  body: fields.body,
  people: (fields.people ?? []).map(([name, role]) => ({_key: key(), _type: 'person', name, role})),
  ...settings(options),
})
