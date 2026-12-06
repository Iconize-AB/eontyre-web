import {BlockContentIcon} from '@sanity/icons/BlockContent'
import {defineArrayMember, defineField, defineType} from 'sanity'

import {blockGroups, blockSettingsFields, imageField} from '../../sanity/schemaTypes/fields'

export const platformBlock = defineType({
  name: 'platformBlock',
  title: 'Platform',
  type: 'object',
  icon: BlockContentIcon,
  groups: blockGroups,
  fields: [
    defineField({
      name: 'label',
      title: 'Label',
      type: 'string',
      group: 'content',
      description: 'Small capital letters at the far left, e.g. "01 / BUSINESS SOLUTIONS".',
    }),
    defineField({name: 'heading', title: 'Heading', type: 'string', group: 'content', validation: (rule) => rule.required()}),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 4,
      group: 'content',
      description: 'A short paragraph shown at the right, under the heading.',
    }),
    defineField({
      name: 'metrics',
      title: 'Metrics',
      type: 'array',
      group: 'content',
      description: 'Big numbers shown in a row. Three fit best.',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'platformMetric',
          title: 'Metric',
          fields: [
            defineField({
              name: 'label',
              title: 'Label',
              type: 'string',
              description: 'Small label above the number, e.g. "Wheels in every set".',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'value',
              title: 'Number',
              type: 'string',
              description: 'The big figure, e.g. "04".',
              validation: (rule) => rule.required(),
            }),
          ],
          preview: {select: {title: 'value', subtitle: 'label'}},
        }),
      ],
    }),
    imageField({
      name: 'showcaseImage',
      title: 'Showcase image',
      group: 'content',
      description: 'Large image across the full width below the metrics (about 3:2 or wider works well).',
    }),
    ...blockSettingsFields(),
  ],
  preview: {
    select: {title: 'heading', subtitle: 'label'},
    prepare: ({title, subtitle}) => ({title: title || 'Platform', subtitle: subtitle ? `Platform · ${subtitle}` : 'Platform'}),
  },
})
