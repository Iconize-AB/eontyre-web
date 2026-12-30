import {BlockContentIcon} from '@sanity/icons/BlockContent'
import {defineArrayMember, defineField, defineType} from 'sanity'

import {blockGroups, blockSettingsFields, imageField} from '../../sanity/schemaTypes/fields'

export const bigCtaBlock = defineType({
  name: 'bigCtaBlock',
  title: 'Big call to action',
  type: 'object',
  icon: BlockContentIcon,
  groups: blockGroups,
  fields: [
    defineField({name: 'eyebrow', title: 'Label', type: 'string', group: 'content'}),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      group: 'content',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'buttons',
      title: 'Buttons',
      type: 'array',
      group: 'content',
      description: 'One or two. The second is an outline button.',
      of: [defineArrayMember({type: 'button'})],
      validation: (rule) => rule.max(2),
    }),
    defineField({
      name: 'showGlobe',
      title: 'Show the turning globe',
      type: 'boolean',
      group: 'content',
      description: 'A slowly turning globe of dots behind the text. Replaces the background image.',
      initialValue: false,
    }),
    imageField({
      name: 'image',
      title: 'Background image',
      group: 'content',
      description: 'Optional. Shown faintly behind the text.',
      hidden: ({parent}) => Boolean(parent?.showGlobe),
    }),
    ...blockSettingsFields(),
  ],
  preview: {
    select: {title: 'heading', subtitle: 'eyebrow'},
    prepare: ({title, subtitle}) => ({title: title || 'Big call to action', subtitle}),
  },
})
