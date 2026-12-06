import {EnvelopeIcon} from '@sanity/icons/Envelope'
import {defineArrayMember, defineField, defineType} from 'sanity'

import {blockGroups, blockSettingsFields} from '../../sanity/schemaTypes/fields'

const text = (name: string, title: string, description?: string, type: 'string' | 'text' = 'string') =>
  defineField({name, title, type, description, ...(type === 'text' ? {rows: 3} : {})})

/** A form field: the label above it and the grey hint inside it. */
const inputField = (name: string, title: string) =>
  defineField({name, title, type: 'object', fields: [text('label', 'Label'), text('placeholder', 'Placeholder')]})

export const demoFormBlock = defineType({
  name: 'demoFormBlock',
  title: 'Demo request form',
  type: 'object',
  icon: EnvelopeIcon,
  groups: blockGroups,
  fields: [
    defineField({
      name: 'eyebrow',
      title: 'Label',
      type: 'string',
      group: 'content',
      description: 'Small text above the heading, on the left.',
    }),
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      group: 'content',
      description: 'The big line on the left.',
    }),
    defineField({name: 'body', title: 'Text', type: 'text', rows: 3, group: 'content'}),
    defineField({
      name: 'steps',
      title: 'Steps',
      type: 'array',
      group: 'content',
      description: 'Short steps shown as small numbered cards under the text. The first one is highlighted.',
      of: [defineArrayMember({type: 'string'})],
      validation: (rule) => rule.max(4),
    }),
    defineField({
      name: 'form',
      title: 'Form',
      type: 'object',
      group: 'content',
      description:
        'The card on the right. Requests are sent to the forms inbox. Visitors can also arrive with "?topic=" and "?integration=" in the link to prefill the details field.',
      fields: [
        text('title', 'Heading'),
        text('description', 'Text under the heading'),
        inputField('fullName', 'Field: full name'),
        inputField('email', 'Field: work email'),
        inputField('company', 'Field: company'),
        inputField('website', 'Field: website'),
        inputField('details', 'Field: details'),
        defineField({
          name: 'integrationTemplate',
          title: 'Details text for integration links',
          type: 'string',
          description: 'Added to the details field when the link has ?integration=. Use {integration} for the name.',
        }),
        defineField({
          name: 'consent',
          title: 'Consent checkbox text',
          type: 'richText',
          description: 'Required to send. Link to the privacy policy here.',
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
            text('consentRequired', 'Consent not ticked'),
            text('error', 'Sending failed'),
          ],
        }),
      ],
    }),
    ...blockSettingsFields({background: false}),
  ],
  preview: {
    select: {title: 'heading', subtitle: 'form.title'},
    prepare: ({title, subtitle}) => ({title: title || subtitle || 'Demo request form', subtitle: 'Demo request form'}),
  },
})
