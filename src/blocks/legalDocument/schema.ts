import {DocumentTextIcon} from '@sanity/icons/DocumentText'
import {defineArrayMember, defineField, defineType} from 'sanity'

import {blockGroups, blockSettingsFields} from '../../sanity/schemaTypes/fields'

export const legalDocumentBlock = defineType({
  name: 'legalDocumentBlock',
  title: 'Legal document',
  type: 'object',
  icon: DocumentTextIcon,
  groups: blockGroups,
  fields: [
    defineField({
      name: 'eyebrow',
      title: 'Label',
      type: 'string',
      group: 'content',
      description: 'Small text above the title, for example "LEGAL / INFORMATION".',
    }),
    defineField({
      name: 'heading',
      title: 'Title',
      type: 'string',
      group: 'content',
      description: 'The page title (H1), for example "Privacy Policy".',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'lastUpdated',
      title: 'Last updated',
      type: 'string',
      group: 'content',
      description: 'Optional line under the title, for example "Last updated: 1 March 2026".',
    }),
    defineField({
      name: 'body',
      title: 'Text',
      type: 'array',
      group: 'content',
      description: 'The document. Use Heading and Subheading for sections; lists and links are supported.',
      of: [
        defineArrayMember({
          type: 'block',
          styles: [
            {title: 'Paragraph', value: 'normal'},
            {title: 'Heading', value: 'h2'},
            {title: 'Subheading', value: 'h3'},
          ],
          lists: [
            {title: 'Bullets', value: 'bullet'},
            {title: 'Numbered', value: 'number'},
          ],
          marks: {
            decorators: [
              {title: 'Bold', value: 'strong'},
              {title: 'Italic', value: 'em'},
            ],
            annotations: [defineArrayMember({name: 'link', type: 'link'})],
          },
        }),
      ],
      validation: (rule) => rule.required().min(1),
    }),
    ...blockSettingsFields({background: false}),
  ],
  preview: {
    select: {title: 'heading', subtitle: 'eyebrow'},
    prepare: ({title, subtitle}) => ({title: title || 'Legal document', subtitle}),
  },
})
