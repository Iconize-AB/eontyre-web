import {SplitHorizontalIcon} from '@sanity/icons/SplitHorizontal'
import {defineArrayMember, defineField, defineType} from 'sanity'

import {blockGroups, blockSettingsFields, imageField} from '../../sanity/schemaTypes/fields'

export const splitFeatureBlock = defineType({
  name: 'splitFeatureBlock',
  title: 'Text and image',
  type: 'object',
  icon: SplitHorizontalIcon,
  groups: blockGroups,
  fields: [
    defineField({name: 'eyebrow', title: 'Label', type: 'string', group: 'content'}),
    defineField({name: 'heading', title: 'Heading', type: 'string', group: 'content', validation: (rule) => rule.required()}),
    defineField({name: 'body', title: 'Text', type: 'richText', group: 'content'}),
    defineField({
      name: 'points',
      title: 'Points',
      type: 'array',
      group: 'content',
      description: 'Optional short points, shown as a list with hairlines.',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'featurePoint',
          fields: [
            defineField({name: 'title', title: 'Title', type: 'string', validation: (rule) => rule.required()}),
            defineField({name: 'text', title: 'Text', type: 'string'}),
          ],
          preview: {select: {title: 'title', subtitle: 'text'}},
        }),
      ],
    }),
    defineField({
      name: 'buttons',
      title: 'Buttons',
      type: 'array',
      group: 'content',
      of: [defineArrayMember({type: 'button'})],
      validation: (rule) => rule.max(2),
    }),
    imageField({name: 'image', title: 'Image', group: 'content', description: 'A photo or a product screen.'}),
    imageField({
      name: 'screen',
      title: 'Second image',
      group: 'content',
      description: 'Optional. A product screen shown on top of the image, in a corner.',
    }),
    defineField({
      name: 'imagePosition',
      title: 'Image position',
      type: 'string',
      group: 'style',
      options: {
        list: [
          {title: 'Right', value: 'right'},
          {title: 'Left', value: 'left'},
        ],
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: 'right',
    }),
    ...blockSettingsFields(),
  ],
  preview: {
    select: {title: 'heading', subtitle: 'eyebrow', media: 'image'},
    prepare: ({title, subtitle, media}) => ({title: title || 'Text and image', subtitle: subtitle || 'Text and image', media}),
  },
})
