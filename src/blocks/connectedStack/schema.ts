import {BlockContentIcon} from '@sanity/icons/BlockContent'
import {defineArrayMember, defineField, defineType} from 'sanity'

import {blockGroups, blockSettingsFields, imageField} from '../../sanity/schemaTypes/fields'

export const connectedStackBlock = defineType({
  name: 'connectedStackBlock',
  title: 'Connected stack',
  type: 'object',
  icon: BlockContentIcon,
  groups: blockGroups,
  fields: [
    defineField({
      name: 'label',
      title: 'Label',
      type: 'string',
      group: 'content',
      description: 'Small capital letters above the heading, e.g. "03 / AI & INTELLIGENCE".',
    }),
    defineField({name: 'heading', title: 'Heading', type: 'string', group: 'content', validation: (rule) => rule.required()}),
    imageField({
      name: 'image',
      title: 'App image',
      group: 'content',
      required: true,
      description: 'The app window shown in the middle of the dark panel (square, transparent background).',
    }),
    defineField({
      name: 'composerLabel',
      title: 'Composer label',
      type: 'string',
      group: 'content',
      description: 'Small grey text in the floating AI box, e.g. "Eontyre AI · Concept preview".',
    }),
    defineField({
      name: 'prompts',
      title: 'Example questions',
      type: 'array',
      group: 'content',
      description: 'Typed out one after another in the AI box. The first one is shown as is if visitors prefer reduced motion.',
      of: [defineArrayMember({type: 'string'})],
      validation: (rule) => rule.min(1),
    }),
    defineField({
      name: 'placeholder',
      title: 'Placeholder',
      type: 'string',
      group: 'content',
      description: 'Optional. Shown in the AI box while it is empty between two questions.',
    }),
    ...blockSettingsFields(),
  ],
  preview: {
    select: {title: 'heading', subtitle: 'label'},
    prepare: ({title, subtitle}) => ({
      title: title || 'Connected stack',
      subtitle: subtitle ? `Connected stack · ${subtitle}` : 'Connected stack',
    }),
  },
})
