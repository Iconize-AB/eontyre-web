import {DocumentsIcon} from '@sanity/icons/Documents'
import {defineField, defineType} from 'sanity'

import {blockGroups, blockSettingsFields} from '../../sanity/schemaTypes/fields'

export const latestPostsBlock = defineType({
  name: 'latestPostsBlock',
  title: 'Latest news',
  type: 'object',
  icon: DocumentsIcon,
  groups: blockGroups,
  fields: [
    defineField({name: 'eyebrow', title: 'Label', type: 'string', group: 'content'}),
    defineField({name: 'heading', title: 'Heading', type: 'string', group: 'content', validation: (rule) => rule.required()}),
    defineField({name: 'readLabel', title: 'Card link text', type: 'string', group: 'content', initialValue: 'Read more'}),
    defineField({name: 'allLink', title: 'Link to all news', type: 'button', group: 'content'}),
    ...blockSettingsFields(),
  ],
  preview: {select: {title: 'heading'}, prepare: ({title}) => ({title: title || 'Latest news', subtitle: 'Latest news · the three newest posts'})},
})
