import {ListIcon} from '@sanity/icons/List'
import {defineArrayMember, defineField, defineType} from 'sanity'

import {blockGroups, blockSettingsFields, blockSubtitle} from '../../sanity/schemaTypes/fields'

export const nextStepsBlock = defineType({
  name: 'nextStepsBlock',
  title: 'Next steps',
  type: 'object',
  icon: ListIcon,
  groups: blockGroups,
  fields: [
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      group: 'content',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'body',
      title: 'Text beside the heading',
      type: 'text',
      rows: 2,
      group: 'content',
      description: 'Short text on the right, level with the heading. Optional.',
    }),
    defineField({
      name: 'label',
      title: 'Label on every card',
      type: 'string',
      group: 'content',
      description: 'Shown after the step number, for example "THE NEXT STEP" gives "01 / THE NEXT STEP".',
    }),
    defineField({
      name: 'items',
      title: 'Steps',
      type: 'array',
      group: 'content',
      description: 'Numbered 01, 02, 03 in this order.',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'nextStep',
          fields: [
            defineField({name: 'title', title: 'Title', type: 'string', validation: (rule) => rule.required()}),
            defineField({name: 'body', title: 'Text', type: 'text', rows: 3}),
          ],
          preview: {select: {title: 'title', subtitle: 'body'}},
        }),
      ],
      validation: (rule) => rule.required().min(1).max(4),
    }),
    defineField({
      name: 'onGlow',
      title: 'Continue the orange glow',
      type: 'boolean',
      group: 'style',
      description: 'Turn on when this block comes right after the orange "Pricing setup" section: the glow fades out behind the cards.',
      initialValue: false,
    }),
    ...blockSettingsFields({background: false}),
  ],
  preview: {
    select: {title: 'heading', glow: 'onGlow'},
    prepare: ({title, glow}) => ({title: title || 'Next steps', subtitle: blockSubtitle('Next steps', glow ? 'On glow' : null)}),
  },
})
