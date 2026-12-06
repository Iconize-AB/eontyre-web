import {BlockContentIcon} from '@sanity/icons/BlockContent'
import {defineArrayMember, defineField, defineType} from 'sanity'

import {blockGroups, blockSettingsFields} from '../../sanity/schemaTypes/fields'

export const seasonPlansBlock = defineType({
  name: 'seasonPlansBlock',
  title: 'Season plans',
  type: 'object',
  icon: BlockContentIcon,
  groups: blockGroups,
  fields: [
    defineField({
      name: 'label',
      title: 'Small label',
      type: 'string',
      group: 'content',
      description: 'For example "IN PRACTICE / SEASONAL TYRE CHANGES".',
    }),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      group: 'content',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'winterLabel',
      title: 'Winter toggle',
      type: 'string',
      group: 'content',
      initialValue: 'Winter',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'summerLabel',
      title: 'Summer toggle',
      type: 'string',
      group: 'content',
      initialValue: 'Summer',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'unit',
      title: 'Text after the card number',
      type: 'string',
      group: 'content',
      description: 'Shown small next to the big number on every card, for example "/ capability".',
    }),
    defineField({
      name: 'plans',
      title: 'Cards',
      type: 'array',
      group: 'content',
      description: 'The cards are numbered in this order. Each has one line for winter and one for summer.',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'seasonPlan',
          title: 'Card',
          fields: [
            defineField({name: 'label', title: 'Name', type: 'string', description: 'For example "Plan".'}),
            defineField({name: 'title', title: 'Short description', type: 'string', validation: (rule) => rule.required()}),
            defineField({name: 'winterText', title: 'Line in winter', type: 'string'}),
            defineField({name: 'summerText', title: 'Line in summer', type: 'string'}),
            defineField({
              name: 'list',
              title: 'List',
              type: 'array',
              of: [defineArrayMember({type: 'string'})],
              description: 'Short points, shown under the divider. Five fit best.',
            }),
            defineField({name: 'buttonLabel', title: 'Button text', type: 'string'}),
            defineField({name: 'buttonLink', title: 'Button link', type: 'link'}),
            defineField({
              name: 'highlighted',
              title: 'Highlight this card',
              type: 'boolean',
              description: 'Gives the card the orange glow and a light button.',
              initialValue: false,
            }),
            defineField({
              name: 'badge',
              title: 'Badge',
              type: 'string',
              description: 'Small tag in the top right corner, for example "WORKSHOP FLOW". Optional.',
            }),
          ],
          preview: {select: {title: 'label', subtitle: 'title'}},
        }),
      ],
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: 'footnote',
      title: 'Note below the cards',
      type: 'text',
      rows: 2,
      group: 'content',
    }),
    ...blockSettingsFields(),
  ],
  preview: {
    select: {title: 'heading', subtitle: 'label'},
    prepare: ({title, subtitle}) => ({title: title || 'Season plans', subtitle}),
  },
})
