import {bigCta, image, key, page, pageHero, pt} from '../seed-helpers'
import type {AssetFn} from './types'

// The six cover illustrations come from the captured Framer site and are uploaded by the seed.
export const assetFiles: string[] = [
  'jYOCcWQ46d1MzwqmVFQ6kgZY8tE.svg',
  'FBWX5QzIUqjvdWnsNzX2bwy28pg.svg',
  '3vnDxkphK3qEt3DjaM9j0zyTvE.svg',
  'IjzOuOilNjWeNE3HQDCYRviDkA.png',
  'XtB21JXI0LMl1C6WhoyJ0kuwa8.svg',
  '34lQB4VB0dc9Gwc9EQZfLY07u6Y.png',
]

const settings = () => ({theme: 'dark', background: 'default', paddingTop: 'default'})

type Section = {heading: string; text: string}

interface Article {
  slug: string
  title: string
  category: string
  /** Date only; it decides the order of the list. The design shows no dates. */
  publishedAt: string
  excerpt: string
  cover: {file: string; alt: string}
  intro: string
  sections: Section[]
  checklist: string[]
}

/** The articles in the order of the blog list (newest first). */
const ARTICLES: Article[] = [
  {
    slug: 'connect-workshop-tools',
    title: 'Connect the tools around your workshop',
    category: 'Connected tools',
    publishedAt: '2026-11-20',
    excerpt:
      'Start with the information your team enters twice. Map the handoffs between Eontyre, tyre suppliers, accounting and workshop equipment, then confirm the connections and formats that fit your setup.',
    cover: {file: 'jYOCcWQ46d1MzwqmVFQ6kgZY8tE.svg', alt: 'Eontyre workshop integrations'},
    intro:
      'A useful connection starts with a specific handoff. Identify the information your team enters twice, then explore how Eontyre and the other tools in your workshop can support that process.',
    sections: [
      {
        heading: 'Map one real working day',
        text: 'Follow a booking through the workshop, stock and supplier activity, invoice preparation and accounting. Note where a person copies information from one system into another. Choose a handoff that happens regularly and describe the information it needs, who owns it and what a successful result looks like.',
      },
      {
        heading: 'Check the actual systems',
        text: 'Bring the names of your accounting system, supplier accounts, payment provider and workshop equipment to the conversation. Include the product version or equipment model where relevant. A familiar brand name alone does not confirm compatibility. Supported markets, formats and setup requirements need to be checked for the connection you intend to use.',
      },
      {
        heading: 'Introduce the connection with a clear owner',
        text: 'Agree who will configure the connection, review its output and handle exceptions. Walk through an example before making it part of the normal working day. The Eontyre marketplace brings connections and workshop tools together as a place to explore your options. If your tool is missing, request an integration and explain the workflow it would help.',
      },
    ],
    checklist: [
      'Choose a repeated handoff to improve.',
      'List the systems, accounts and equipment involved.',
      'Confirm availability and supported formats.',
      'Agree who reviews results and handles exceptions.',
    ],
  },
  {
    slug: 'completed-work-to-invoice',
    title: 'From completed job to invoice',
    category: 'Invoicing',
    publishedAt: '2026-11-13',
    excerpt:
      'Review the services, products and completed work in the Eontyre order before preparing the invoice. Keeping the order current throughout the visit makes the final handoff clearer for the service desk.',
    cover: {file: 'FBWX5QzIUqjvdWnsNzX2bwy28pg.svg', alt: 'Eontyre invoice preparation'},
    intro:
      'Invoice preparation is easier when the work order already reflects the job that was completed. Build a clear handoff between the workshop and service desk while the details are still fresh.',
    sections: [
      {
        heading: 'Review the completed order',
        text: 'Check the customer and vehicle, then compare the order with the work performed. Review the services, product lines and quantities that belong to the visit. Clarify anything uncertain with the person who completed the job rather than leaving the next person to reconstruct it.',
      },
      {
        heading: 'Resolve changes before the handoff',
        text: 'An extra service, a changed product or work that was not carried out should be reflected in the order. Keep supporting notes clear enough for the service desk to explain the visit. The aim is a consistent record of the work, rather than a second version assembled during invoice preparation.',
      },
      {
        heading: 'Confirm the accounting process',
        text: 'Eontyre connects workshop orders with invoice preparation. The next handoff depends on the accounting system and workflow your business uses. Confirm the supported connection or export format with the Eontyre team, including the information your accountant needs. When introducing a connection, agree how the team will review the result before relying on it in the daily process.',
      },
    ],
    checklist: [
      'Check customer, vehicle and completed work.',
      'Review services, products and quantities.',
      'Resolve unclear changes with the workshop.',
      'Confirm the accounting handoff for your setup.',
    ],
  },
  {
    slug: 'record-wheel-condition',
    title: 'Record condition at the change',
    category: 'Wheel records',
    publishedAt: '2026-11-06',
    excerpt:
      'Use the seasonal change to update tread depth and wheel condition in Eontyre. Four individual wheel records keep the detail with the vehicle, ready for the next visit and the next season.',
    cover: {file: '3vnDxkphK3qEt3DjaM9j0zyTvE.svg', alt: 'Eontyre wheel condition records'},
    intro:
      'The seasonal change is a useful moment to update the record of each wheel. Keep observations attached to the individual wheel so the detail remains understandable at the next visit.',
    sections: [
      {
        heading: 'Work wheel by wheel',
        text: 'Eontyre keeps four individual wheel records within a set. Check that you are updating the intended wheel before entering a measurement or observation. Use the same identification approach across the team so a later reader can connect the record with the physical wheel.',
      },
      {
        heading: 'Keep measurements and observations together',
        text: 'Record tread depth and relevant condition observations during the workshop process. Use clear notes that describe what was observed, and follow your workshop’s established inspection procedure. If you use measurement equipment, confirm its supported connection and setup with the Eontyre team. Equipment compatibility should be checked for the actual model your workshop uses.',
      },
      {
        heading: 'Carry the information into the next season',
        text: 'Before putting a set into the tyre hotel, check that the wheel records and storage position are current. Share observations that need a customer conversation with the service desk. A useful record gives the team context for the next appointment; it should complement the workshop’s professional assessment and the checks performed at each visit.',
      },
    ],
    checklist: [
      'Confirm the wheel before editing its record.',
      'Record tread depth and relevant observations.',
      'Pass customer questions to the service desk.',
      'Update the set and storage position before finishing.',
    ],
  },
  {
    slug: 'find-every-stored-wheel-set',
    title: 'Make every set easy to find',
    category: 'Tyre hotel',
    publishedAt: '2026-10-30',
    excerpt:
      'In Eontyre, keep the vehicle, seasonal wheel set and storage position together. Check the label when wheels arrive, update their location when they move, and give the workshop a reliable starting point for retrieval.',
    cover: {
      file: 'IjzOuOilNjWeNE3HQDCYRviDkA.png',
      alt: 'Illustrative tyre hotel with seasonal wheel sets organised on storage racks',
    },
    intro:
      'A tyre hotel works well when the physical set and its digital record tell the same story. A clear storage position is useful only when the team keeps it current as wheels move.',
    sections: [
      {
        heading: 'Identify the set on arrival',
        text: 'Check the customer, vehicle and seasonal set before placing wheels into storage. Confirm that the label matches the record your team is using. Eontyre keeps seasonal sets with the vehicle, helping the service desk and workshop refer to the same information. Resolve uncertain labels before the set joins the racks.',
      },
      {
        heading: 'Record the actual position',
        text: 'Use a location format your whole team understands. Record the position where the set has actually been placed, rather than a planned or temporary destination. When a set moves, update its location as part of that move. Consistent habits are more useful than a detailed location system that people do not maintain.',
      },
      {
        heading: 'Prepare retrieval before the visit',
        text: 'Before a booked seasonal change, review the stored set and its position. Check whether the previous condition record raises a question that the service desk should discuss with the customer. After the change, confirm which set is going into storage and update its records and location. This keeps the next visit connected with what happened today.',
      },
    ],
    checklist: [
      'Match the label with the correct vehicle and set.',
      'Record the position after placing the wheels.',
      'Update the record whenever a set moves.',
      'Confirm the new stored set after the seasonal change.',
    ],
  },
  {
    slug: 'booking-to-work-order',
    title: 'From booking to work order',
    category: 'Work orders',
    publishedAt: '2026-10-23',
    excerpt:
      'Bring the customer, vehicle, services and workshop instructions together in Eontyre. A well-prepared work order gives the next person the context they need, from arrival through to completion.',
    cover: {file: 'XtB21JXI0LMl1C6WhoyJ0kuwa8.svg', alt: 'Eontyre booking and work order preview'},
    intro:
      'A booking tells you who is coming. A prepared work order helps the team understand what needs to happen when they arrive. Keep that context with the job from the first conversation.',
    sections: [
      {
        heading: 'Connect the customer and vehicle',
        text: 'Start by checking the customer and vehicle attached to the appointment. Confirm the contact details the service desk will need and make sure the booking refers to the right vehicle. A small correction at this stage can prevent confusion when several customers arrive at the same time.',
      },
      {
        heading: 'Make the requested work clear',
        text: 'Add the services and products that belong to the visit and record instructions in language another person can follow. Include useful customer requests and workshop notes, while keeping the scope clear. For a seasonal wheel change, check the relevant wheel set and tyre-hotel information before the order reaches the workshop.',
      },
      {
        heading: 'Keep the order current',
        text: 'When the plan changes, update the work order as part of the handoff. Record the work that was completed and keep service and product lines aligned with it. Eontyre brings these details together so the order can support the next step, including invoice preparation. Before closing the job, check that someone outside the original conversation could understand the record.',
      },
    ],
    checklist: [
      'Confirm the customer, vehicle and appointment.',
      'Record the services and useful instructions.',
      'Check any seasonal set needed for the visit.',
      'Update completed work before the invoicing handoff.',
    ],
  },
  {
    slug: 'prepare-for-tyre-change-season',
    title: 'Get ready for tyre-change season',
    category: 'Seasonal planning',
    publishedAt: '2026-10-16',
    excerpt:
      'Before the first busy week, use the Eontyre calendar to review appointments and workshop capacity. Check the seasonal sets due to return, so the service desk and workshop start with the same plan.',
    cover: {
      file: '34lQB4VB0dc9Gwc9EQZfLY07u6Y.png',
      alt: 'Illustrative tyre workshop service desk preparing the seasonal schedule',
    },
    intro:
      'A busy season is easier to manage when the service desk and workshop begin with the same plan. Prepare the information behind each visit before the first peak week arrives.',
    sections: [
      {
        heading: 'Start with the calendar',
        text: 'Review the appointments already in your calendar and the capacity available for the weeks ahead. Look at the services being booked, the time each job needs and the people available to do the work. Leave room for the unexpected rather than filling every gap. In Eontyre, keep bookings connected with the customer and vehicle so the team has a shared starting point.',
      },
      {
        heading: 'Check the returning wheel sets',
        text: 'For customers returning from the tyre hotel, check that the seasonal set has a clear storage position and that its condition was recorded at the previous visit. Missing information is easier to investigate before the customer arrives. Bring any questions about the set to the service desk so they can be discussed when the visit is planned.',
      },
      {
        heading: 'Agree on the daily handoff',
        text: 'Decide how your team will handle arrivals, changes and jobs that need more time. At the start of each day, review the bookings and the garage queue together. Keep changes with the relevant order so the next person can understand what has happened without repeating the conversation.',
      },
    ],
    checklist: [
      'Review appointments against workshop capacity.',
      'Check storage positions for returning sets.',
      'Identify records that need an update before arrival.',
      'Agree who handles booking changes and customer questions.',
    ],
  },
]

const CHECKLIST_HEADING = 'A quick workshop checklist'

const span = (text: string) => ({_type: 'span', _key: key(), text, marks: []})
const heading = (text: string) => ({_type: 'block', _key: key(), style: 'h2', markDefs: [], children: [span(text)]})
const bullet = (text: string) => ({
  _type: 'block',
  _key: key(),
  style: 'normal',
  listItem: 'bullet',
  level: 1,
  markDefs: [],
  children: [span(text)],
})

/** Portable Text of an article: intro, a heading and paragraph per section, then the checklist. */
function body(article: Article) {
  return [
    ...pt(article.intro),
    ...article.sections.flatMap((section) => [heading(section.heading), ...pt(section.text)]),
    heading(CHECKLIST_HEADING),
    ...article.checklist.map(bullet),
  ]
}

const closingCta = () => {
  const {_key: _unused, ...block} = bigCta({
    eyebrow: 'PUT THE IDEAS INTO PRACTICE',
    heading: 'See a connected working day in Eontyre.',
    button: ['Request a demo', '/request-demo'],
  })
  void _unused
  return block
}

/** The blog page (hero, list, closing call to action) and the six posts. */
export function build(asset: AssetFn): object[] {
  const blogPage = page(
    'blog',
    'Blog',
    'Practical ideas for seasonal planning, tyre storage and a more connected working day.',
    [
      pageHero({
        eyebrow: 'EONTYRE / BLOG',
        heading: 'Notes from the workshop.',
        body: pt('Practical ideas for seasonal planning, tyre storage and a more connected working day.'),
      }),
      {
        _key: key(),
        _type: 'postGridBlock',
        eyebrow: '01 / WORKSHOP NOTES',
        heading: 'Small habits. Smoother seasons.',
        searchPlaceholder: 'Search bookings, tyre hotel, invoicing…',
        searchLabel: 'Search workshop notes',
        searchButton: 'Search',
        counter: '{shown} of {total} guides',
        filterLabel: 'Filter workshop notes',
        allLabel: 'All notes',
        readLabel: 'Read the guide',
        emptyHeading: 'No notes found.',
        emptyText: 'Try another search or explore all workshop guides.',
        clearLabel: 'Clear filters',
        ...settings(),
      },
      bigCta({
        eyebrow: 'PUT THE IDEAS INTO PRACTICE',
        heading: 'See a connected working day in Eontyre.',
        button: ['Request a demo', '/request-demo'],
      }),
    ],
  )

  const posts = ARTICLES.map((article) => ({
    _id: `post-${article.slug}`,
    _type: 'post',
    title: article.title,
    slug: {_type: 'slug', current: article.slug},
    category: article.category,
    publishedAt: article.publishedAt,
    excerpt: article.excerpt,
    mainImage: image(asset(article.cover.file), article.cover.alt),
    body: body(article),
    closingCta: closingCta(),
    backLabel: 'Back to all notes',
    previousLabel: 'Previous guide',
    nextLabel: 'Next guide',
  }))

  return [blogPage, ...posts]
}
