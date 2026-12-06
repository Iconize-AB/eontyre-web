import {BlockContentIcon} from '@sanity/icons/BlockContent'
import {defineArrayMember, defineField, defineType} from 'sanity'

import {blockGroups, blockSettingsFields} from '../../sanity/schemaTypes/fields'

const fieldsets = [
  {name: 'search', title: 'Search', options: {collapsible: true, collapsed: true}},
  {name: 'filters', title: 'Market and category filters', options: {collapsible: true, collapsed: true}},
  {name: 'featured', title: 'Featured row and list headings', options: {collapsible: true, collapsed: true}},
  {name: 'cards', title: 'Cards and empty state', options: {collapsible: true, collapsed: true}},
  {name: 'dialog', title: 'Details dialog', options: {collapsible: true, collapsed: true}},
  {name: 'partner', title: 'Partner section', options: {collapsible: true, collapsed: true}},
]

/** A plain text field with an English starting value, so a new block is complete straight away. */
function text(
  name: string,
  title: string,
  initialValue: string,
  fieldset?: string,
  description?: string,
  type: 'string' | 'text' = 'string',
) {
  return defineField({
    name,
    title,
    type,
    group: 'content',
    fieldset,
    description,
    initialValue,
    ...(type === 'text' && {rows: 3}),
  })
}

function linkTo(name: string, title: string, fieldset: string, description: string, url: string) {
  return defineField({
    name,
    title,
    type: 'link',
    group: 'content',
    fieldset,
    description,
    initialValue: {_type: 'link', linkType: 'external', url, openInNewTab: false},
  })
}

/**
 * The integration marketplace: search, filters, featured row, connection cards and a details dialog.
 * The connections themselves are documents (Integration marketplace → Connections in the Studio);
 * this block holds the texts around them.
 */
export const integrationMarketBlock = defineType({
  name: 'integrationMarketBlock',
  title: 'Integration marketplace',
  type: 'object',
  icon: BlockContentIcon,
  groups: blockGroups,
  fieldsets,
  fields: [
    defineField({
      name: 'eyebrow',
      title: 'Label',
      type: 'string',
      group: 'content',
      description: 'Small label above the heading.',
      initialValue: '02 / CONNECTIONS TO EXPLORE',
    }),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      group: 'content',
      initialValue: 'Build around the tools you use.',
      validation: (rule) => rule.required(),
    }),

    text('searchPlaceholder', 'Search placeholder', 'Search Fortnox, booking, payments…', 'search'),
    text('searchLabel', 'Search button', 'Search', 'search'),
    text('searchInputLabel', 'Search field description for screen readers', 'Search integrations', 'search'),
    text('requestLabel', 'Request button', 'Request integration', 'search', 'The outline button next to the search field. Also used in the empty state and the partner section.'),
    linkTo(
      'requestLink',
      'Request button link',
      'search',
      'Where visitors go to ask for a connection.',
      '/request-demo?topic=Request%20an%20integration',
    ),

    text('marketsLabel', 'Market filter description for screen readers', 'Filter by market', 'filters'),
    text('allMarkets', 'All markets', 'All markets', 'filters'),
    defineField({
      name: 'marketNames',
      title: 'Market names',
      type: 'array',
      group: 'content',
      fieldset: 'filters',
      description:
        'The market filter shows the markets that connections are tagged with. Give each market code its name here; the flag comes from the code. Markets without a name here show their code.',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'marketName',
          fields: [
            defineField({
              name: 'code',
              title: 'Country code',
              type: 'string',
              description: 'Two letters, e.g. SE, NO or FI.',
              validation: (rule) => rule.required().regex(/^[A-Za-z]{2}$/, {name: 'country code'}).error('Two letters, e.g. SE'),
            }),
            defineField({name: 'name', title: 'Name', type: 'string', validation: (rule) => rule.required()}),
          ],
          preview: {select: {title: 'name', subtitle: 'code'}},
        }),
      ],
      initialValue: [
        {_type: 'marketName', _key: 'market-se', code: 'SE', name: 'Sweden'},
        {_type: 'marketName', _key: 'market-no', code: 'NO', name: 'Norway'},
        {_type: 'marketName', _key: 'market-fi', code: 'FI', name: 'Finland'},
      ],
    }),
    text('categoriesLabel', 'Category filter description for screen readers', 'Filter by category', 'filters'),
    text('allCategories', 'All categories', 'All categories', 'filters'),
    text(
      'countLabel',
      'Result counter',
      'Showing {shown} of {total} connections',
      'filters',
      'Keep {shown} and {total}; they are replaced with the numbers.',
    ),
    text('clearLabel', 'Clear filters', 'Clear filters', 'filters'),

    text('featuredTitle', 'Featured row heading', 'A connected working day.', 'featured'),
    text('featuredIntro', 'Featured row note', 'A few places to start.', 'featured'),
    text('listTitle', 'List heading', 'Explore the marketplace.', 'featured'),
    text('listIntro', 'List note', 'Connections, add-ons and workshop tools.', 'featured'),

    text(
      'availability',
      'Availability text',
      'Availability for your setup',
      'cards',
      'Shown at the bottom of a card that has no markets. A connection can have its own text instead.',
    ),
    text('viewLabel', 'View button', 'View', 'cards'),
    text('emptyTitle', 'Empty state heading', 'Let’s find your connection.', 'cards', 'Shown when no connection matches the search and filters.'),
    text('emptyText', 'Empty state text', 'Try another search or tell us what your workshop needs.', 'cards', undefined, 'text'),
    text(
      'note',
      'Note below the cards',
      'Availability, supported markets and setup requirements vary by connection. We’ll confirm what fits your workshop before you get started.',
      'cards',
      undefined,
      'text',
    ),

    text('detailNote', 'Note in the dialog', 'Our team will confirm availability, compatibility and the setup requirements for your workshop.', 'dialog', 'Small print under the connection text.', 'text'),
    text('setupLabel', 'Setup button', 'Request setup', 'dialog'),
    linkTo(
      'setupLink',
      'Setup button link',
      'dialog',
      'The connection’s name is added to the address as "integration", e.g. /request-demo?topic=Set up an integration&integration=Fortnox.',
      '/request-demo?topic=Set%20up%20an%20integration',
    ),
    text('closeLabel', 'Close button', 'Keep exploring', 'dialog'),
    text('closeAriaLabel', 'Close (×) description for screen readers', 'Close integration details', 'dialog'),

    text('partnerLabel', 'Partner section label', 'FOR DEVELOPERS & PARTNERS', 'partner'),
    text('partnerTitle', 'Partner section heading', 'Build the next connection.', 'partner'),
    text(
      'partnerText',
      'Partner section text',
      'Have a tool that belongs in the Eontyre ecosystem? Tell us what you’re building. Or request a connection that would make your working day easier.',
      'partner',
      undefined,
      'text',
    ),
    text('addLabel', 'Add button', 'Add integration', 'partner', 'The light button in the partner section. The second button is the request button above.'),
    linkTo('addLink', 'Add button link', 'partner', 'Where partners go to suggest a connection.', '/request-demo?topic=Add%20an%20integration'),

    ...blockSettingsFields(),
  ],
  preview: {
    select: {title: 'heading', subtitle: 'eyebrow'},
    prepare: ({title, subtitle}) => ({title: title || 'Integration marketplace', subtitle: subtitle || 'Integration marketplace'}),
  },
})
