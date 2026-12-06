import {BlockContentIcon} from '@sanity/icons/BlockContent'
import {defineField, defineType} from 'sanity'

import {blockGroups, blockSettingsFields, imageField} from '../../sanity/schemaTypes/fields'

export const heroSceneBlock = defineType({
  name: 'heroSceneBlock',
  title: 'Hero scene',
  type: 'object',
  icon: BlockContentIcon,
  groups: blockGroups,
  fields: [
    defineField({
      name: 'overline',
      title: 'Overline',
      type: 'string',
      group: 'content',
      description: 'Small capital letters above the heading, e.g. "EONTYRE".',
    }),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      group: 'content',
      description: 'The main title of the page (the H1).',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'subtitle',
      title: 'Subtitle',
      type: 'text',
      rows: 2,
      group: 'content',
      description: 'One or two sentences under the heading.',
    }),
    defineField({
      name: 'button',
      title: 'Button',
      type: 'button',
      group: 'content',
      description: 'Optional. Shown under the subtitle.',
    }),
    imageField({
      name: 'laptopImage',
      title: 'Laptop image',
      group: 'content',
      required: true,
      description:
        'The product on a laptop, with a transparent background. It is shown about 1050px wide and rises out of the landscape.',
    }),
    imageField({
      name: 'landscapeImage',
      title: 'Landscape image',
      group: 'content',
      required: true,
      description:
        'Dark landscape along the bottom of the hero (wide, about 1536 x 624). It fades into the page below. The alt text can describe it briefly; it is treated as decoration.',
    }),
    ...blockSettingsFields(),
  ],
  preview: {
    select: {title: 'heading', subtitle: 'overline'},
    prepare: ({title, subtitle}) => ({title: title || 'Hero scene', subtitle: subtitle ? `Hero scene · ${subtitle}` : 'Hero scene'}),
  },
})
