import {ThLargeIcon} from '@sanity/icons/ThLarge'
import {defineArrayMember, defineField, defineType} from 'sanity'

import {blockGroups, blockSettingsFields, imageField} from '../../sanity/schemaTypes/fields'

export const logoWallBlock = defineType({
  name: 'logoWallBlock',
  title: 'Partner wall',
  type: 'object',
  icon: ThLargeIcon,
  groups: blockGroups,
  fields: [
    defineField({name: 'eyebrow', title: 'Label', type: 'string', group: 'content'}),
    defineField({name: 'heading', title: 'Heading', type: 'string', group: 'content', validation: (rule) => rule.required()}),
    defineField({name: 'body', title: 'Text', type: 'text', rows: 3, group: 'content'}),
    defineField({
      name: 'logos',
      title: 'Logos',
      type: 'array',
      group: 'content',
      description: 'Approved partner logos. Leave empty to show the names of the connections in the integration marketplace instead.',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'partnerLogo',
          fields: [
            defineField({name: 'name', title: 'Partner', type: 'string', validation: (rule) => rule.required()}),
            imageField({name: 'logo', title: 'Logo', required: true}),
          ],
          preview: {select: {title: 'name', media: 'logo'}},
        }),
      ],
    }),
    defineField({name: 'button', title: 'Button', type: 'button', group: 'content'}),
    ...blockSettingsFields(),
  ],
  preview: {select: {title: 'heading'}, prepare: ({title}) => ({title: title || 'Partner wall', subtitle: 'Partner wall'})},
})
