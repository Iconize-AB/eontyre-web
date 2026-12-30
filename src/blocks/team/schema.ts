import {UsersIcon} from '@sanity/icons/Users'
import {defineArrayMember, defineField, defineType} from 'sanity'

import {blockGroups, blockSettingsFields, imageField} from '../../sanity/schemaTypes/fields'

export const teamBlock = defineType({
  name: 'teamBlock',
  title: 'Team',
  type: 'object',
  icon: UsersIcon,
  groups: blockGroups,
  fields: [
    defineField({name: 'eyebrow', title: 'Label', type: 'string', group: 'content'}),
    defineField({name: 'heading', title: 'Heading', type: 'string', group: 'content', validation: (rule) => rule.required()}),
    defineField({name: 'body', title: 'Text', type: 'text', rows: 3, group: 'content'}),
    defineField({
      name: 'people',
      title: 'People',
      type: 'array',
      group: 'content',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'person',
          fields: [
            defineField({name: 'name', title: 'Name', type: 'string', validation: (rule) => rule.required()}),
            defineField({name: 'role', title: 'Role', type: 'string'}),
            imageField({name: 'photo', title: 'Photo'}),
          ],
          preview: {select: {title: 'name', subtitle: 'role', media: 'photo'}},
        }),
      ],
    }),
    ...blockSettingsFields(),
  ],
  preview: {select: {title: 'heading', people: 'people'}, prepare: ({title, people}) => ({title: title || 'Team', subtitle: `Team · ${people?.length ?? 0} people`})},
})
