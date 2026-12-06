import {BlockContentIcon} from '@sanity/icons/BlockContent'
import {defineArrayMember, defineField, defineType} from 'sanity'

import {blockGroups, blockSettingsFields, imageField} from '../../sanity/schemaTypes/fields'

export const workflowTabsBlock = defineType({
  name: 'workflowTabsBlock',
  title: 'Workflow tabs',
  type: 'object',
  icon: BlockContentIcon,
  groups: blockGroups,
  fields: [
    defineField({
      name: 'label',
      title: 'Label',
      type: 'string',
      group: 'content',
      description: 'Small capital letters above the heading, e.g. "02 / DATA & CONNECTIVITY".',
    }),
    defineField({name: 'heading', title: 'Heading', type: 'string', group: 'content', validation: (rule) => rule.required()}),
    defineField({
      name: 'items',
      title: 'Steps',
      type: 'array',
      group: 'content',
      description: 'Each step is a card on the left. Its image shows on the right when the card is active. Four fit best.',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'workflowStep',
          title: 'Step',
          fields: [
            defineField({name: 'title', title: 'Title', type: 'string', validation: (rule) => rule.required()}),
            defineField({name: 'description', title: 'Description', type: 'text', rows: 2}),
            imageField({
              name: 'image',
              title: 'Image',
              required: true,
              description: 'Shown in a square tile on an orange glow. A window screenshot with a transparent background works best.',
            }),
          ],
          preview: {select: {title: 'title', subtitle: 'description', media: 'image'}},
        }),
      ],
      validation: (rule) => rule.min(1),
    }),
    ...blockSettingsFields(),
  ],
  preview: {
    select: {title: 'heading', subtitle: 'label'},
    prepare: ({title, subtitle}) => ({
      title: title || 'Workflow tabs',
      subtitle: subtitle ? `Workflow tabs · ${subtitle}` : 'Workflow tabs',
    }),
  },
})
