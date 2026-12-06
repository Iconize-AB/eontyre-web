import {BlockContentIcon} from '@sanity/icons/BlockContent'
import {defineArrayMember, defineField, defineType} from 'sanity'

import {blockGroups, blockSettingsFields} from '../../sanity/schemaTypes/fields'

const text = (name: string, title: string, description?: string, type: 'string' | 'text' = 'string') =>
  defineField({name, title, type, description, ...(type === 'text' ? {rows: 3} : {})})

/** A select box of the configurator: its label and the choices (the first choice is the default). */
const selectField = (name: string, title: string) =>
  defineField({
    name,
    title,
    type: 'object',
    fields: [
      text('label', 'Label'),
      defineField({
        name: 'options',
        title: 'Choices',
        type: 'array',
        description: 'The first choice is selected from the start.',
        of: [defineArrayMember({type: 'string'})],
        validation: (rule) => rule.required().min(1),
      }),
    ],
  })

const inputField = (name: string, title: string) =>
  defineField({name, title, type: 'object', fields: [text('label', 'Label'), text('placeholder', 'Placeholder')]})

export const pricingSetupBlock = defineType({
  name: 'pricingSetupBlock',
  title: 'Pricing setup',
  type: 'object',
  icon: BlockContentIcon,
  groups: blockGroups,
  fields: [
    defineField({name: 'eyebrow', title: 'Label', type: 'string', group: 'content', description: 'Small text above the heading.'}),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      group: 'content',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'intro',
      title: 'Left card: the offer',
      type: 'object',
      group: 'content',
      description: 'The card on the left of the orange section.',
      fields: [
        text('eyebrow', 'Label'),
        text('heading', 'Heading', 'A line break starts a new line.', 'text'),
        text('body', 'Text', undefined, 'text'),
        text('title', 'Panel heading'),
        text('description', 'Panel text'),
        defineField({
          name: 'list',
          title: 'Checklist',
          type: 'array',
          of: [defineArrayMember({type: 'string'})],
        }),
        defineField({name: 'button', title: 'Button', type: 'button'}),
        text('note', 'Small print under the button', undefined, 'text'),
      ],
    }),
    defineField({
      name: 'configurator',
      title: 'Right card: setup form',
      type: 'object',
      group: 'content',
      description:
        'The form where visitors pick their setup. It is sent as a quote request; every text and choice is edited here.',
      fields: [
        text('title', 'Heading'),
        text('resetLabel', 'Reset button label', 'Shown next to the heading.'),
        selectField('locations', 'Select: workshop locations'),
        selectField('people', 'Select: people using Eontyre'),
        defineField({
          name: 'workflows',
          title: 'Workflow tiles',
          type: 'object',
          fields: [
            text('label', 'Label above the tiles'),
            defineField({
              name: 'items',
              title: 'Tiles',
              type: 'array',
              of: [
                defineArrayMember({
                  type: 'object',
                  name: 'workflowTile',
                  fields: [
                    defineField({name: 'title', title: 'Name', type: 'string', validation: (rule) => rule.required()}),
                    text('description', 'Description'),
                    defineField({name: 'selected', title: 'Selected from the start', type: 'boolean', initialValue: false}),
                  ],
                  preview: {select: {title: 'title', subtitle: 'description'}},
                }),
              ],
            }),
          ],
        }),
        defineField({
          name: 'summary',
          title: 'Summary',
          type: 'object',
          fields: [
            text('label', 'Label'),
            text('emptyText', 'Text when no workflow is selected'),
          ],
        }),
        defineField({
          name: 'contact',
          title: 'Contact fields',
          type: 'object',
          description: 'Where the quote is sent.',
          fields: [inputField('email', 'Work email'), inputField('company', 'Company')],
        }),
        text('submitLabel', 'Submit button label'),
        text('successHeading', 'Message after sending: heading'),
        text('successBody', 'Message after sending: text', undefined, 'text'),
        defineField({
          name: 'messages',
          title: 'Validation messages',
          type: 'object',
          fields: [
            text('required', 'Missing field'),
            text('invalidEmail', 'Invalid email address'),
            text('error', 'Sending failed'),
          ],
        }),
      ],
    }),
    ...blockSettingsFields({background: false}),
  ],
  preview: {
    select: {title: 'heading', subtitle: 'eyebrow'},
    prepare: ({title, subtitle}) => ({title: title || 'Pricing setup', subtitle}),
  },
})
