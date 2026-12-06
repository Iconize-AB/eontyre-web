import {LexoRank} from 'lexorank'

import {bigCta, image, key, link, page, pageHero, pt} from '../seed-helpers'
import type {AssetFn} from './types'

/** The 24px line icons of the captured site, shown dark on the light icon tile. */
const ICONS = {
  calculator: 'xajcUXii1qnTmdVFajF7L0n2nYQ.svg',
  cart: '1oBkzxqWBvRKTfqM4swd1PqCKfo.svg',
  store: '5yUEMSb1RfD0Zj1MyBLL8j2Hg.svg',
  payments: 'pzsbxx7kdxgkXp6A0VyTh6imZyk.svg',
  hardware: '1Xcw4YLY1i1fnPzB8pbTotCEE.svg',
  storage: '7C7Z1qHRhBEViwiqnWipzV3LfgE.svg',
  delivery: '6X5XP8cO8cLnxlgP7TlIJW11gb8.svg',
  booking: 'WRdoGxafoZKdYRU1yObEAl4Cnsc.svg',
} as const
type Icon = keyof typeof ICONS

export const assetFiles: string[] = Object.values(ICONS)

/** Marketplace categories, in the order of the filter chips. */
const categories = [
  ['accounting', 'Accounting'],
  ['point-of-sale', 'Point of sale'],
  ['e-commerce', 'E-commerce'],
  ['payments', 'Payments'],
  ['communication', 'Communication'],
  ['hardware', 'Hardware'],
  ['workshop', 'Workshop'],
  ['logistics', 'Logistics'],
  ['developers', 'Developers'],
] as const
type CategoryId = (typeof categories)[number][0]

interface Connection {
  id: string
  name: string
  provider: string
  category: CategoryId
  icon?: Icon
  /** The line on the card. */
  summary: string
  /** The longer text in the dialog; the summary is shown when empty. */
  detail?: string
  markets?: ('SE' | 'NO' | 'FI')[]
  featured?: boolean
  /** Shown instead of the block's "Availability for your setup". */
  availability?: string
}

/** The 31 connections: the 15 designed cards first, then the add-ons and integrations of the original directory. */
const connections: Connection[] = [
  {
    id: 'fortnox',
    name: 'Fortnox',
    provider: 'Fortnox',
    category: 'accounting',
    icon: 'calculator',
    summary: 'Connect workshop invoicing with your accounting workflow.',
    detail:
      'Explore customer records, sales invoices and the accounting handoff. The Eontyre team will confirm the supported scope and setup for your business.',
    markets: ['SE'],
    featured: true,
  },
  {
    id: 'dackonline',
    name: 'Däckonline',
    provider: 'Däckonline',
    category: 'e-commerce',
    icon: 'cart',
    summary: 'Bring tyre purchasing closer to the work in your workshop.',
    detail:
      'Connect tyre searches, supplier selection and purchasing workflows. Availability depends on your supplier account and workshop setup.',
    featured: true,
  },
  {
    id: 'visma',
    name: 'Visma',
    provider: 'Visma',
    category: 'accounting',
    icon: 'calculator',
    summary: 'Explore exports for Visma Business and Visma Global.',
    detail:
      'Discuss the accounting format, invoice information and export requirements your business needs. Supported systems and formats are confirmed during setup.',
  },
  {
    id: 'duett-unimicro',
    name: 'Duett & UniMicro',
    provider: 'Duett / UniMicro',
    category: 'accounting',
    icon: 'calculator',
    summary: 'Prepare a clear handoff from workshop work to accounts.',
    detail: 'Explore available accounting exports and confirm the supported format for the system your business uses.',
    markets: ['NO'],
  },
  {
    id: 'tripletex',
    name: 'Tripletex',
    provider: 'Tripletex AS',
    category: 'accounting',
    icon: 'calculator',
    summary: 'Explore a Norwegian cloud accounting connection.',
    detail:
      'Tell us how you use Tripletex and which information you want to move between systems. We will help confirm availability, scope and setup.',
    markets: ['NO'],
  },
  {
    id: 'netvisor',
    name: 'Netvisor',
    provider: 'Visma Solutions',
    category: 'accounting',
    icon: 'calculator',
    summary: 'Explore accounting workflows for your Finnish workshop.',
    detail:
      'Discuss the information your workshop needs to share with Netvisor. We will confirm the connection and supported workflows for your setup.',
    markets: ['FI'],
  },
  {
    id: 'cashier',
    name: 'Eontyre Cashier',
    provider: 'Eontyre',
    category: 'point-of-sale',
    icon: 'store',
    summary: 'Keep the service desk and point of sale connected.',
    detail:
      'Explore point-of-sale workflows alongside workshop orders and invoicing. Ask our team about the configuration that fits your service desk.',
    featured: true,
  },
  {
    id: 'tyre-webshop',
    name: 'Tyre webshop',
    provider: 'Eontyre',
    category: 'e-commerce',
    icon: 'cart',
    summary: 'Let customers explore tyres with stock close at hand.',
    detail:
      'Explore a tyre webshop connected with workshop products and stock. Discuss your catalogue, supplier accounts and the experience your customers need.',
  },
  {
    id: 'payment-workflows',
    name: 'Payment workflows',
    provider: 'Your payment provider',
    category: 'payments',
    icon: 'payments',
    summary: 'Connect completed jobs with the way you take payment.',
    detail:
      'Bring your current payment provider and checkout process. Compatibility, payment methods and requirements are confirmed for your workshop.',
  },
  {
    id: 'sms-payment',
    name: 'SMS payment',
    provider: 'Eontyre',
    category: 'payments',
    icon: 'payments',
    summary: 'Explore payment links sent directly to customers.',
    detail:
      'Discuss payment links over SMS and the provider requirements for your market. The team will confirm the available workflow and setup.',
  },
  {
    id: 'wheel-scanning',
    name: 'Wheel scanning',
    provider: 'Workshop equipment',
    category: 'hardware',
    icon: 'hardware',
    summary: 'Keep tread-depth measurements with individual wheel records.',
    detail:
      'Explore supported tread-depth readers and wheel-scanning equipment. Tell us the equipment model you use so we can confirm compatibility.',
  },
  {
    id: 'tyre-hotel',
    name: 'Tyre hotel',
    provider: 'Eontyre',
    category: 'workshop',
    icon: 'storage',
    summary: 'Keep seasonal sets, wheel condition and storage together.',
    detail:
      'Explore seasonal tyre storage, four individual wheel records, labels and storage positions in the Eontyre web app.',
  },
  {
    id: 'tyre-delivery',
    name: 'Tyre delivery',
    provider: 'Eontyre',
    category: 'logistics',
    icon: 'delivery',
    summary: 'Coordinate incoming tyres and supplier deliveries.',
    detail:
      'Discuss the handoff between your wholesaler, deliveries and workshop stock. We will help confirm the supported process for your supplier setup.',
    markets: ['SE', 'NO'],
  },
  {
    id: 'online-booking',
    name: 'Online booking',
    provider: 'Eontyre',
    category: 'workshop',
    icon: 'booking',
    summary: 'Let customers book while your team focuses on the workshop.',
    detail: 'Explore customer-facing booking connected with services, workshop capacity, customers and vehicles.',
  },
  {
    id: 'sms-reminders',
    name: 'SMS reminders',
    provider: 'Eontyre',
    category: 'communication',
    icon: 'payments',
    summary: 'Keep customers informed before their workshop visit.',
    detail:
      'Explore booking reminders and customer communication. Discuss message timing, sender setup and the workflow that fits your workshop.',
  },

  // The add-ons and integrations of the original directory, now also connections to explore.
  {
    id: 'unit4',
    name: 'Unit4',
    provider: 'Eontyre',
    category: 'accounting',
    icon: 'calculator',
    summary: 'Receipts, invoices, stock and sales data are transferred to Unit4 in real time.',
  },
  {
    id: 'integrated-point-of-sale',
    name: 'Integrated point of sale',
    provider: 'Eontyre',
    category: 'point-of-sale',
    icon: 'store',
    summary:
      'Take payment inside Eontyre. Approved by the Swedish Tax Agency, and the wheel change closes when the customer pays.',
  },
  {
    id: 'auto-booking',
    name: 'Auto-booking',
    provider: 'Eontyre',
    category: 'communication',
    icon: 'booking',
    summary:
      'Book all your storage customers before the season by SMS, e-mail or letter. Book 1,000 customers in 10 minutes.',
  },
  {
    id: 'quote-by-sms',
    name: 'Quote by SMS',
    provider: 'Eontyre',
    category: 'communication',
    icon: 'payments',
    summary: 'Send a package price for complete wheels, fitted on the car, to the customer’s phone in under 60 seconds.',
  },
  {
    id: 'delivery-notifications',
    name: 'Delivery notifications',
    provider: 'Eontyre',
    category: 'communication',
    icon: 'delivery',
    summary: 'When you receive the tyres, Eontyre lets the customer know.',
  },
  {
    id: 'check-in',
    name: 'Check-in',
    provider: 'Eontyre',
    category: 'workshop',
    icon: 'booking',
    summary:
      'Customers check in on a tablet at reception. Name, mobile number and e-mail are collected correctly every time.',
  },
  {
    id: 'vecheck',
    name: 'Vecheck',
    provider: 'Eontyre',
    category: 'workshop',
    icon: 'hardware',
    summary:
      'Inspect the car at drop-off and send photos, reports and repair offers straight to the customer’s phone.',
  },
  {
    id: 'tread-scanning',
    name: 'Tread scanning',
    provider: 'Eontyre',
    category: 'hardware',
    icon: 'hardware',
    summary: 'Automatic scans give exact tread data and ready-made sales recommendations.',
  },
  {
    id: 'sales-tool',
    name: 'Sales tool',
    provider: 'Eontyre',
    category: 'workshop',
    icon: 'cart',
    summary: 'Every employee can find recommended products and prices on a tablet or computer.',
  },
  {
    id: 'storage-adapters',
    name: 'Storage adapters',
    provider: 'Eontyre',
    category: 'workshop',
    icon: 'storage',
    summary:
      'Enter the dimensions of shelves, cages, containers or racks and Eontyre calculates the most space-efficient storage.',
  },
  {
    id: 'storage-systems',
    name: 'Storage systems',
    provider: 'Eontyre',
    category: 'hardware',
    icon: 'storage',
    summary: 'Works with SSI Schäfer racks, containers, pallets or stacks of tyres on the floor.',
  },
  {
    id: 'european-tyre-suppliers',
    name: 'European tyre suppliers',
    provider: 'Eontyre',
    category: 'logistics',
    icon: 'delivery',
    summary: 'Live stock, prices and ordering from tyre suppliers all over Europe.',
  },
  {
    id: 'eontyre-partner-garages',
    name: 'Eontyre partner garages',
    provider: 'Eontyre',
    category: 'logistics',
    icon: 'delivery',
    summary: 'Use other Eontyre garages as suppliers to complement your own stock.',
  },
  {
    id: 'webshop',
    name: 'Webshop',
    provider: 'Eontyre',
    category: 'e-commerce',
    icon: 'cart',
    summary: 'A tyre webshop with registration number search, live stock and fitting bookings.',
  },
  {
    id: 'premium-consumer-shop',
    name: 'Premium consumer shop',
    provider: 'Eontyre',
    category: 'e-commerce',
    icon: 'cart',
    summary: 'A consumer tyre shop with everything extra.',
    availability: 'Coming soon',
  },
  {
    id: 'eontyre-api',
    name: 'Eontyre API',
    provider: 'Eontyre',
    category: 'developers',
    summary: 'Automate flows and connect your own systems, apps and partners.',
  },
]

const MARKETPLACE_BLOCK = {
  eyebrow: '02 / CONNECTIONS TO EXPLORE',
  heading: 'Build around the tools you use.',
  searchPlaceholder: 'Search Fortnox, booking, payments…',
  searchLabel: 'Search',
  searchInputLabel: 'Search integrations',
  requestLabel: 'Request integration',
  marketsLabel: 'Filter by market',
  allMarkets: 'All markets',
  categoriesLabel: 'Filter by category',
  allCategories: 'All categories',
  countLabel: 'Showing {shown} of {total} connections',
  clearLabel: 'Clear filters',
  featuredTitle: 'A connected working day.',
  featuredIntro: 'A few places to start.',
  listTitle: 'Explore the marketplace.',
  listIntro: 'Connections, add-ons and workshop tools.',
  availability: 'Availability for your setup',
  viewLabel: 'View',
  emptyTitle: 'Let’s find your connection.',
  emptyText: 'Try another search or tell us what your workshop needs.',
  note: 'Availability, supported markets and setup requirements vary by connection. We’ll confirm what fits your workshop before you get started.',
  detailNote: 'Our team will confirm availability, compatibility and the setup requirements for your workshop.',
  setupLabel: 'Request setup',
  closeLabel: 'Keep exploring',
  closeAriaLabel: 'Close integration details',
  partnerLabel: 'FOR DEVELOPERS & PARTNERS',
  partnerTitle: 'Build the next connection.',
  partnerText:
    'Have a tool that belongs in the Eontyre ecosystem? Tell us what you’re building. Or request a connection that would make your working day easier.',
  addLabel: 'Add integration',
}

export function build(asset: AssetFn): object[] {
  let categoryRank = LexoRank.middle()
  const categoryDocs = categories.map(([id, title]) => {
    const doc = {
      _id: `marketplace-category-${id}`,
      _type: 'marketplaceCategory',
      title,
      orderRank: categoryRank.toString(),
    }
    categoryRank = categoryRank.genNext().genNext()
    return doc
  })

  let rank = LexoRank.middle()
  const connectionDocs = connections.map((item) => {
    const doc = {
      _id: `integration-mk-${item.id}`,
      _type: 'integration',
      marketplace: true,
      name: item.name,
      provider: item.provider,
      marketCategory: {_type: 'reference', _ref: `marketplace-category-${item.category}`},
      shortDescription: item.summary,
      ...(item.detail && {marketDetail: item.detail}),
      ...(item.markets && {markets: item.markets}),
      ...(item.availability && {availability: item.availability}),
      featured: Boolean(item.featured),
      ...(item.icon && {logo: image(asset(ICONS[item.icon]), item.name)}),
      status: 'available',
      hasDetailPage: false,
      orderRank: rank.toString(),
    }
    rank = rank.genNext().genNext()
    return doc
  })

  const market = {
    _key: key(),
    _type: 'integrationMarketBlock',
    ...MARKETPLACE_BLOCK,
    requestLink: link('/request-demo?topic=Request%20an%20integration'),
    setupLink: link('/request-demo?topic=Set%20up%20an%20integration'),
    addLink: link('/request-demo?topic=Add%20an%20integration'),
    marketNames: [
      {_key: key(), _type: 'marketName', code: 'SE', name: 'Sweden'},
      {_key: key(), _type: 'marketName', code: 'NO', name: 'Norway'},
      {_key: key(), _type: 'marketName', code: 'FI', name: 'Finland'},
    ],
    theme: 'dark',
    background: 'default',
    paddingTop: 'default',
  }

  const integrationsPage = page(
    'integrations',
    'Eontyre Integrations — Connect your workshop tools',
    'Connect the work in Eontyre with accounting, tyre suppliers and workshop equipment. We’ll help confirm the right connections for your setup.',
    [
      pageHero({
        eyebrow: 'EONTYRE / INTEGRATIONS',
        heading: 'Your workshop. Your tools. Connected.',
        body: pt(
          'Connect the work in Eontyre with accounting, tyre suppliers and workshop equipment. We’ll help confirm the right connections for your setup.',
        ),
      }),
      market,
      bigCta({
        eyebrow: 'LET’S CHECK YOUR SETUP',
        heading: 'Bring your tools. We’ll explore the connections.',
        button: ['Request a demo', '/request-demo'],
      }),
    ],
  )

  return [integrationsPage, ...categoryDocs, ...connectionDocs]
}
