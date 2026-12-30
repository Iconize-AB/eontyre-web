import {EarthGlobeIcon} from '@sanity/icons/EarthGlobe'
import {defineArrayMember, defineField, defineType} from 'sanity'

import {blockGroups, blockSettingsFields} from '../../sanity/schemaTypes/fields'

export const globeHeroBlock = defineType({
  name: 'globeHeroBlock',
  title: 'Globe hero',
  type: 'object',
  icon: EarthGlobeIcon,
  groups: blockGroups,
  fields: [
    defineField({name: 'eyebrow', title: 'Label', type: 'string', group: 'content'}),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      group: 'content',
      description: 'The page title (H1).',
      validation: (rule) => rule.required(),
    }),
    defineField({name: 'body', title: 'Text', type: 'text', rows: 2, group: 'content'}),
    defineField({
      name: 'buttons',
      title: 'Buttons',
      type: 'array',
      group: 'content',
      of: [defineArrayMember({type: 'button'})],
      validation: (rule) => rule.max(2),
    }),
    defineField({
      name: 'morph',
      title: 'Turn the globe into a tyre when scrolling',
      type: 'boolean',
      group: 'content',
      initialValue: true,
    }),
    ...blockSettingsFields({paddingTop: false}),
  ],
  preview: {select: {title: 'heading', subtitle: 'eyebrow'}, prepare: ({title, subtitle}) => ({title: title || 'Globe hero', subtitle})},
})
