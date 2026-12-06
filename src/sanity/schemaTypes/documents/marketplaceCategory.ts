import {TagIcon} from '@sanity/icons/Tag'
import {orderRankField, orderRankOrdering} from '@sanity/orderable-document-list'
import {defineField, defineType} from 'sanity'

import {languageField} from '../language'

/** A category chip of the integration marketplace: "Accounting", "Point of sale"… Shown in the order set in the Studio. */
export const marketplaceCategory = defineType({
  name: 'marketplaceCategory',
  title: 'Marketplace category',
  type: 'document',
  icon: TagIcon,
  orderings: [orderRankOrdering],
  fields: [
    languageField,
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      description:
        'Shown on the category filter and on the badge of each connection card. Categories without connections are not shown.',
      validation: (rule) => rule.required(),
    }),
    orderRankField({type: 'marketplaceCategory'}),
  ],
  preview: {select: {title: 'title'}},
})
