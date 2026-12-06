import {PlugIcon} from '@sanity/icons/Plug'
import {orderRankField, orderRankOrdering} from '@sanity/orderable-document-list'
import {defineArrayMember, defineField, defineType} from 'sanity'

import {blockTypeNames} from '../../../blocks/schemas'
import {imageField} from '../fields'
import {isUniqueInLanguage, languageField, sameLanguage} from '../language'

/** Documents shown in the integration marketplace (the /integrations page) have "marketplace" switched on. */
const isMarketplace = ({document}: {document?: unknown}) => Boolean((document as {marketplace?: boolean} | undefined)?.marketplace)

const isNotMarketplace = (args: {document?: unknown}) => !isMarketplace(args)

// The original directory's fields (slug, kind, category, short name…) are hidden on marketplace connections.
// The Studio doesn't validate hidden fields, so they can stay required for everything else.

export const integration = defineType({
  name: 'integration',
  title: 'Add-ons and integrations',
  type: 'document',
  icon: PlugIcon,
  orderings: [orderRankOrdering],
  groups: [
    {name: 'card', title: 'Card', default: true},
    {name: 'market', title: 'Marketplace'},
    {name: 'page', title: 'Detail page'},
    {name: 'seo', title: 'SEO'},
  ],
  fields: [
    languageField,
    defineField({
      name: 'marketplace',
      title: 'Show in the integration marketplace',
      type: 'boolean',
      group: 'card',
      description:
        'Switch on for a connection on the new Integrations page (the marketplace). Marketplace connections have their own set of fields under the "Marketplace" tab and never appear in the original add-ons and integrations directory.',
      initialValue: false,
    }),
    defineField({name: 'name', title: 'Name', type: 'string', group: 'card', validation: (rule) => rule.required()}),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      group: 'card',
      description: 'The detail page lives at /integrations/{slug}.',
      options: {source: 'name', maxLength: 96, isUnique: isUniqueInLanguage},
      hidden: isMarketplace,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'shortName',
      title: 'Short name',
      type: 'string',
      group: 'card',
      description: 'Two or three letters shown on the tile until a logo is uploaded, e.g. "Fx".',
      hidden: isMarketplace,
      validation: (rule) => rule.required().max(3),
    }),
    imageField({
      name: 'logo',
      title: 'Logo',
      group: 'card',
      description: 'Marketplace connections show it as a small dark icon on a light tile (about 24px), so a simple line icon works best.',
    }),
    defineField({
      name: 'kind',
      title: 'Kind',
      type: 'string',
      group: 'card',
      description: 'Add-on: a feature built into Eontyre that a garage switches on. Integration: connects Eontyre to another company’s system.',
      options: {
        list: [
          {title: 'Add-on (built into Eontyre)', value: 'addon'},
          {title: 'Integration (connects to another system)', value: 'integration'},
        ],
        layout: 'radio',
      },
      hidden: isMarketplace,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'reference',
      group: 'card',
      to: [{type: 'integrationCategory'}],
      options: sameLanguage,
      description: 'The filter group on the directory. Categories are managed under Integration categories.',
      hidden: isMarketplace,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'shortDescription',
      title: 'Short description',
      type: 'text',
      rows: 3,
      group: 'card',
      validation: (rule) => rule.max(200),
    }),
    defineField({
      name: 'status',
      title: 'Status',
      type: 'string',
      group: 'card',
      options: {
        list: [
          {title: 'Available', value: 'available'},
          {title: 'Coming soon', value: 'comingSoon'},
        ],
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: 'available',
      hidden: isMarketplace,
    }),
    defineField({
      name: 'linkOverride',
      title: 'Link somewhere else',
      type: 'link',
      group: 'card',
      hidden: isMarketplace,
      description: 'For integrations that have their own page, e.g. Webshop → /webshop. "Read more" goes here.',
    }),
    defineField({
      name: 'hasDetailPage',
      title: 'Has a detail page',
      type: 'boolean',
      group: 'page',
      description: 'Publishes /integrations/{slug} and shows "Read more" on the card.',
      hidden: isMarketplace,
      initialValue: false,
    }),
    defineField({
      name: 'relatedItems',
      title: 'Works well with',
      type: 'array',
      group: 'page',
      description: 'Up to three other add-ons or integrations, shown by a Feature grid block set to "Related items".',
      of: [defineArrayMember({type: 'reference', to: [{type: 'integration'}], options: sameLanguage})],
      validation: (rule) => rule.max(3),
      hidden: ({document}) => !document?.hasDetailPage || Boolean(document?.marketplace),
    }),
    defineField({
      name: 'faq',
      title: 'Questions and answers',
      type: 'array',
      group: 'page',
      description: 'Shown by a FAQ block set to "From this page", and used for FAQ search results.',
      of: [defineArrayMember({type: 'faqItem'})],
      hidden: ({document}) => !document?.hasDetailPage || Boolean(document?.marketplace),
    }),
    defineField({
      name: 'blocks',
      title: 'Blocks',
      type: 'array',
      group: 'page',
      hidden: ({document}) => !document?.hasDetailPage || Boolean(document?.marketplace),
      of: blockTypeNames.map((type) => defineArrayMember({type})),
      options: {insertMenu: {views: [{name: 'list'}]}},
    }),
    defineField({name: 'seo', title: 'SEO', type: 'seo', group: 'seo', hidden: isMarketplace}),

    // Marketplace connections (the cards and dialogs on the Integrations page).
    defineField({
      name: 'provider',
      title: 'Provider',
      type: 'string',
      group: 'market',
      description: 'Who is behind the connection, shown under the name, e.g. "Fortnox" or "Eontyre".',
      hidden: isNotMarketplace,
    }),
    defineField({
      name: 'marketCategory',
      title: 'Marketplace category',
      type: 'reference',
      group: 'market',
      to: [{type: 'marketplaceCategory'}],
      options: sameLanguage,
      description: 'The badge on the card and the category filter. Categories are managed under Integration marketplace → Categories.',
      hidden: isNotMarketplace,
      validation: (rule) =>
        rule.custom((value, context) => (!value && isMarketplace(context) ? 'Choose a category' : true)),
    }),
    defineField({
      name: 'markets',
      title: 'Markets',
      type: 'array',
      group: 'market',
      of: [defineArrayMember({type: 'string'})],
      options: {
        list: [
          {title: 'Sweden', value: 'SE'},
          {title: 'Norway', value: 'NO'},
          {title: 'Finland', value: 'FI'},
        ],
        layout: 'grid',
      },
      description:
        'Countries where the connection is offered. Shown with flags and used by the market filter. Leave empty when it depends on the workshop’s setup; the card then shows the availability text.',
      hidden: isNotMarketplace,
    }),
    defineField({
      name: 'availability',
      title: 'Availability text',
      type: 'string',
      group: 'market',
      description: 'Shown at the bottom of the card when no markets are chosen. Leave empty to use the text set on the Integrations page block.',
      hidden: isNotMarketplace,
    }),
    defineField({
      name: 'marketDetail',
      title: 'Detail text',
      type: 'text',
      rows: 4,
      group: 'market',
      description: 'The longer text in the dialog that opens when a visitor clicks the card. Leave empty to show the short description there.',
      hidden: isNotMarketplace,
    }),
    defineField({
      name: 'featured',
      title: 'Featured',
      type: 'boolean',
      group: 'market',
      description: 'Shows the connection in the “A few places to start” row at the top of the marketplace.',
      initialValue: false,
      hidden: isNotMarketplace,
    }),
    orderRankField({type: 'integration'}),
  ],
  preview: {
    select: {
      title: 'name',
      kind: 'kind',
      category: 'category.title',
      status: 'status',
      media: 'logo',
      marketplace: 'marketplace',
      marketCategory: 'marketCategory.title',
      provider: 'provider',
      featured: 'featured',
    },
    prepare: ({title, kind, category, status, media, marketplace, marketCategory, provider, featured}) => ({
      title,
      subtitle: marketplace
        ? ['Marketplace', marketCategory, provider, featured && 'Featured'].filter(Boolean).join(' · ')
        : [
        kind === 'addon' ? 'Add-on' : 'Integration',
        category,
        status === 'comingSoon' && 'Coming soon',
      ]
        .filter(Boolean)
        .join(' · '),
      media,
    }),
  },
})
