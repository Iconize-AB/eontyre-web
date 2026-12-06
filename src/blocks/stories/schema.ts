import {BlockContentIcon} from '@sanity/icons/BlockContent'
import {defineArrayMember, defineField, defineType} from 'sanity'

import {blockGroups, blockSettingsFields, imageField} from '../../sanity/schemaTypes/fields'

export const storiesBlock = defineType({
  name: 'storiesBlock',
  title: 'Stories and vision',
  type: 'object',
  icon: BlockContentIcon,
  groups: blockGroups,
  fields: [
    defineField({
      name: 'label',
      title: 'Small label',
      type: 'string',
      group: 'content',
      description: 'For example "05 / OPEN ECOSYSTEM".',
    }),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      group: 'content',
      validation: (rule) => rule.required(),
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
    defineField({
      name: 'scenes',
      title: 'Stories',
      type: 'array',
      group: 'content',
      description: 'Each story is a dark card with a quote next to a photo. The stories scroll sideways.',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'scene',
          title: 'Story',
          fields: [
            defineField({
              name: 'label',
              title: 'Small label',
              type: 'string',
              description: 'Top left, for example "AT THE COUNTER".',
            }),
            defineField({
              name: 'description',
              title: 'Quote',
              type: 'text',
              rows: 4,
              description: 'The big text on the card.',
              validation: (rule) => rule.required(),
            }),
            defineField({name: 'title', title: 'Title', type: 'string', description: 'Bottom left, for example "Workshops & suppliers".'}),
            defineField({name: 'caption', title: 'Caption', type: 'string', description: 'Small text under the title.'}),
            imageField({name: 'image', title: 'Photo', description: 'A portrait photo, shown to the right of the card.'}),
          ],
          preview: {select: {title: 'title', subtitle: 'label', media: 'image'}},
        }),
      ],
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: 'vision',
      title: 'Vision',
      type: 'object',
      group: 'content',
      description: 'The statement below the stories.',
      fields: [
        defineField({name: 'title', title: 'Statement', type: 'text', rows: 3}),
        defineField({name: 'label', title: 'Small label', type: 'string', description: 'For example "OUR VISION".'}),
        defineField({name: 'description', title: 'Text', type: 'string'}),
        defineField({
          name: 'icons',
          title: 'Small round icons',
          type: 'array',
          description: 'Optional. Shown overlapping next to the label.',
          of: [defineArrayMember(imageField({name: 'icon', title: 'Icon'}))],
        }),
      ],
    }),
    defineField({
      name: 'visionStats',
      title: 'Numbers',
      type: 'array',
      group: 'content',
      description: 'Two big numbers to the right of the vision.',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'visionStat',
          title: 'Number',
          fields: [
            defineField({name: 'value', title: 'Number', type: 'string', validation: (rule) => rule.required()}),
            defineField({name: 'description', title: 'Text', type: 'string'}),
            defineField({name: 'label', title: 'Small label', type: 'string', description: 'For example "TYRE HOTEL".'}),
          ],
          preview: {select: {title: 'value', subtitle: 'label'}},
        }),
      ],
      validation: (rule) => rule.max(3),
    }),
    ...blockSettingsFields(),
  ],
  preview: {
    select: {title: 'heading', subtitle: 'label'},
    prepare: ({title, subtitle}) => ({title: title || 'Stories and vision', subtitle}),
  },
})
