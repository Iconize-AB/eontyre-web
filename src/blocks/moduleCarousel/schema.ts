import {BlockContentIcon} from '@sanity/icons/BlockContent'
import {defineArrayMember, defineField, defineType} from 'sanity'

import {blockGroups, blockSettingsFields, imageField} from '../../sanity/schemaTypes/fields'

export const moduleCarouselBlock = defineType({
  name: 'moduleCarouselBlock',
  title: 'Module carousel',
  type: 'object',
  icon: BlockContentIcon,
  groups: blockGroups,
  fields: [
    defineField({
      name: 'label',
      title: 'Small label',
      type: 'string',
      group: 'content',
      description: 'Small capital letters above the heading, for example "04 / COMMERCE & AUTOMATION".',
    }),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      group: 'content',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'items',
      title: 'Cards',
      type: 'array',
      group: 'content',
      description: 'Each card shows a small screenshot, a title, a short text and a status line. The cards scroll sideways.',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'moduleCard',
          title: 'Card',
          fields: [
            defineField({
              name: 'label',
              title: 'Small label',
              type: 'string',
              description: 'For example "01 / WORKSHOP PLANNING".',
            }),
            defineField({name: 'title', title: 'Title', type: 'string', validation: (rule) => rule.required()}),
            defineField({name: 'description', title: 'Text', type: 'text', rows: 3}),
            imageField({name: 'image', title: 'Screenshot', description: 'A square app screenshot or illustration.'}),
            defineField({
              name: 'meta',
              title: 'Status box: reference',
              type: 'string',
              description: 'Small capital letters in the status box, for example "DEMO01 · 09:30". Optional.',
            }),
            defineField({
              name: 'status',
              title: 'Status box: status',
              type: 'string',
              description: 'The status line, for example "Ready for the workshop". Optional.',
            }),
          ],
          preview: {select: {title: 'title', subtitle: 'label', media: 'image'}},
        }),
      ],
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: 'previousLabel',
      title: 'Previous button (screen readers)',
      type: 'string',
      group: 'content',
      initialValue: 'Previous',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'nextLabel',
      title: 'Next button (screen readers)',
      type: 'string',
      group: 'content',
      initialValue: 'Next',
      validation: (rule) => rule.required(),
    }),
    ...blockSettingsFields(),
  ],
  preview: {
    select: {title: 'heading', subtitle: 'label'},
    prepare: ({title, subtitle}) => ({title: title || 'Module carousel', subtitle}),
  },
})
