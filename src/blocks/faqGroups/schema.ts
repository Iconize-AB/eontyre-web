import {HelpCircleIcon} from '@sanity/icons/HelpCircle'
import {defineArrayMember, defineField, defineType} from 'sanity'

import {blockGroups, blockSettingsFields, imageField} from '../../sanity/schemaTypes/fields'

export const faqGroupsBlock = defineType({
  name: 'faqGroupsBlock',
  title: 'Questions in groups',
  type: 'object',
  icon: HelpCircleIcon,
  groups: blockGroups,
  fields: [
    defineField({
      name: 'label',
      title: 'Small label',
      type: 'string',
      group: 'content',
      description: 'For example "QUESTIONS ABOUT EONTYRE".',
    }),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      group: 'content',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'groups',
      title: 'Groups',
      type: 'array',
      group: 'content',
      description: 'Each group becomes a tab. Visitors pick a group and open one question at a time.',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'faqGroup',
          title: 'Group',
          fields: [
            defineField({name: 'title', title: 'Group name', type: 'string', validation: (rule) => rule.required()}),
            defineField({
              name: 'questions',
              title: 'Questions',
              type: 'array',
              of: [
                defineArrayMember({
                  type: 'object',
                  name: 'faqGroupQuestion',
                  title: 'Question',
                  fields: [
                    defineField({name: 'question', title: 'Question', type: 'string', validation: (rule) => rule.required()}),
                    defineField({
                      name: 'answer',
                      title: 'Answer',
                      type: 'text',
                      rows: 4,
                      description: 'Plain text.',
                      validation: (rule) => rule.required(),
                    }),
                  ],
                  preview: {select: {title: 'question', subtitle: 'answer'}},
                }),
              ],
              validation: (rule) => rule.required().min(1),
            }),
          ],
          preview: {select: {title: 'title', questions: 'questions'}, prepare: ({title, questions}) => ({title, subtitle: `${questions?.length ?? 0} questions`})},
        }),
      ],
      validation: (rule) => rule.required().min(1),
    }),
    imageField({
      name: 'image',
      title: 'Image',
      group: 'content',
      description: 'A tall photo to the right of the questions.',
    }),
    defineField({
      name: 'contactTitle',
      title: 'Contact card: title',
      type: 'string',
      group: 'content',
      description: 'The small card under the group tabs, for example "Where do you fit in?".',
    }),
    defineField({name: 'contactBody', title: 'Contact card: text', type: 'text', rows: 3, group: 'content'}),
    defineField({name: 'contactButton', title: 'Contact card: button', type: 'button', group: 'content'}),
    ...blockSettingsFields(),
  ],
  preview: {
    select: {title: 'heading', subtitle: 'label'},
    prepare: ({title, subtitle}) => ({title: title || 'Questions in groups', subtitle}),
  },
})
