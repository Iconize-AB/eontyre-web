import {BarChartIcon} from '@sanity/icons/BarChart'
import {defineArrayMember, defineField, defineType} from 'sanity'

import {blockGroups, blockSettingsFields} from '../../sanity/schemaTypes/fields'

export const liveStatsBlock = defineType({
  name: 'liveStatsBlock',
  title: 'Numbers',
  type: 'object',
  icon: BarChartIcon,
  groups: blockGroups,
  fields: [
    defineField({name: 'eyebrow', title: 'Label', type: 'string', group: 'content'}),
    defineField({name: 'heading', title: 'Heading', type: 'string', group: 'content'}),
    defineField({
      name: 'items',
      title: 'Numbers',
      type: 'array',
      group: 'content',
      description: 'Each number counts up when it comes into view. Write it without spaces, e.g. 2400000; it is shown with the right separators for each language.',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'liveStat',
          fields: [
            defineField({name: 'value', title: 'Number', type: 'string', validation: (rule) => rule.required()}),
            defineField({name: 'suffix', title: 'After the number', type: 'string', description: 'Optional, e.g. "+" or " M".'}),
            defineField({name: 'label', title: 'Label', type: 'string', validation: (rule) => rule.required()}),
          ],
          preview: {select: {title: 'value', subtitle: 'label'}},
        }),
      ],
      validation: (rule) => rule.max(4),
    }),
    defineField({name: 'note', title: 'Small print', type: 'string', group: 'content', description: 'E.g. what period the numbers cover.'}),
    ...blockSettingsFields(),
  ],
  preview: {select: {title: 'heading'}, prepare: ({title}) => ({title: title || 'Numbers', subtitle: 'Numbers'})},
})
