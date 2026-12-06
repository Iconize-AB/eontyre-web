import {CogIcon} from '@sanity/icons/Cog'
import {defineArrayMember, defineField, defineType} from 'sanity'

import {imageField} from '../fields'
import {languageField, sameLanguage} from '../language'

/** One Site settings document per language: "siteSettings-sv", "siteSettings-en" … */
export const siteSettingsId = (language: string) => `siteSettings-${language}`

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site settings',
  type: 'document',
  icon: CogIcon,
  groups: [
    {name: 'general', title: 'General', default: true},
    {name: 'header', title: 'Header'},
    {name: 'footer', title: 'Footer'},
  ],
  fields: [
    languageField,
    defineField({
      name: 'siteTitle',
      title: 'Site title',
      type: 'string',
      group: 'general',
      description: 'Appended to page titles, e.g. "Webshop | Eontyre".',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'homePage',
      title: 'Home page',
      type: 'reference',
      to: [{type: 'page'}],
      options: sameLanguage,
      group: 'general',
      description: 'The page shown at eontyre.com/.',
      validation: (rule) => rule.required(),
    }),
    defineField({name: 'seo', title: 'Default SEO', type: 'seo', group: 'general'}),

    imageField({name: 'logo', title: 'Logo (for dark backgrounds)', group: 'header', required: true}),
    imageField({name: 'logoOnLight', title: 'Logo (for light backgrounds)', group: 'header'}),
    defineField({
      name: 'navItems',
      title: 'Navigation',
      type: 'array',
      group: 'header',
      of: [defineArrayMember({type: 'navItem'})],
    }),
    defineField({name: 'secondaryLink', title: 'Secondary link', type: 'navItem', group: 'header'}),
    defineField({name: 'primaryCta', title: 'Primary button', type: 'navItem', group: 'header'}),

    defineField({
      name: 'tagline',
      title: 'Statement',
      type: 'text',
      rows: 2,
      group: 'footer',
      description: 'The line at the bottom right of the footer.',
    }),
    imageField({
      name: 'footerWordmark',
      title: 'Large logo',
      group: 'footer',
      description: 'The big logo across the footer. An SVG works best. Falls back to the header logo.',
    }),
    imageField({
      name: 'footerImage',
      title: 'Background image',
      group: 'footer',
      description: 'Shown behind the large logo.',
    }),
    defineField({
      name: 'newsletter',
      title: 'Newsletter',
      type: 'object',
      group: 'footer',
      fields: [
        defineField({name: 'title', title: 'Title', type: 'string'}),
        defineField({name: 'body', title: 'Text', type: 'text', rows: 3}),
        defineField({name: 'submitLabel', title: 'Button', type: 'string'}),
        defineField({name: 'finePrint', title: 'Small print', type: 'string'}),
        defineField({name: 'successHeading', title: 'Thank-you message', type: 'string'}),
      ],
    }),
    defineField({
      name: 'socialLinks',
      title: 'Social links',
      type: 'array',
      group: 'footer',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'socialLink',
          fields: [
            defineField({
              name: 'platform',
              title: 'Network',
              type: 'string',
              options: {
                list: [
                  {title: 'LinkedIn', value: 'linkedin'},
                  {title: 'Facebook', value: 'facebook'},
                  {title: 'Instagram', value: 'instagram'},
                  {title: 'YouTube', value: 'youtube'},
                ],
              },
              validation: (rule) => rule.required(),
            }),
            defineField({name: 'url', title: 'Address', type: 'url', validation: (rule) => rule.required()}),
          ],
          preview: {select: {title: 'platform', subtitle: 'url'}},
        }),
      ],
    }),
    defineField({
      name: 'footerColumns',
      title: 'Link columns',
      type: 'array',
      group: 'footer',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'footerColumn',
          fields: [
            defineField({name: 'title', title: 'Title', type: 'string', description: 'Not shown in the current design.'}),
            defineField({
              name: 'links',
              title: 'Links',
              type: 'array',
              of: [defineArrayMember({type: 'navItem'})],
            }),
          ],
          preview: {select: {title: 'title'}},
        }),
      ],
    }),
    defineField({
      name: 'contact',
      title: 'Contact',
      type: 'object',
      group: 'footer',
      fields: [
        defineField({name: 'title', title: 'Title', type: 'string'}),
        defineField({name: 'lines', title: 'Lines', type: 'array', of: [defineArrayMember({type: 'string'})]}),
        defineField({name: 'link', title: 'Link', type: 'navItem'}),
      ],
    }),
    defineField({
      name: 'legal',
      title: 'Legal',
      type: 'object',
      group: 'footer',
      fields: [
        defineField({
          name: 'copyright',
          title: 'Copyright',
          type: 'string',
          description: '{year} is replaced with the current year.',
        }),
        defineField({name: 'link', title: 'Link', type: 'navItem'}),
      ],
    }),
  ],
  preview: {
    prepare: () => ({title: 'Site settings'}),
  },
})
