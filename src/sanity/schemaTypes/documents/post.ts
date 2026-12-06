import {DocumentTextIcon} from '@sanity/icons/DocumentText'
import {defineField, defineType} from 'sanity'

import {PostCategoryInput} from '../components/PostCategoryInput'
import {imageField} from '../fields'
import {isUniqueInLanguage, languageField} from '../language'

export const post = defineType({
  name: 'post',
  title: 'Blog post',
  type: 'document',
  icon: DocumentTextIcon,
  groups: [
    {name: 'content', title: 'Content', default: true},
    {name: 'labels', title: 'Page text'},
    {name: 'seo', title: 'SEO'},
  ],
  fields: [
    languageField,
    defineField({name: 'title', title: 'Title', type: 'string', group: 'content', validation: (rule) => rule.required()}),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      group: 'content',
      description: 'The post lives at /blog/{slug}.',
      options: {source: 'title', maxLength: 96, isUnique: isUniqueInLanguage},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      group: 'content',
      description:
        'A short topic such as "Work orders" or "Tyre hotel". It is shown on the card and the article, and the blog page builds its filter buttons from the categories in use.',
      components: {input: PostCategoryInput},
      validation: (rule) => rule.required(),
    }),
    imageField({
      name: 'mainImage',
      title: 'Cover image',
      group: 'content',
      description: 'Shown at the top of the article and on its card in the blog list. A square image works best.',
    }),
    defineField({
      name: 'excerpt',
      title: 'Excerpt',
      type: 'text',
      rows: 3,
      group: 'content',
      description: 'Shown on the card in the blog list and used for search engines. Max 300 characters.',
      validation: (rule) => rule.required().max(300),
    }),
    defineField({
      name: 'publishedAt',
      title: 'Published',
      type: 'date',
      group: 'content',
      description: 'The blog list shows the newest post first, and the article page links to the posts before and after it.',
      options: {dateFormat: 'D MMMM YYYY'},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'readTime',
      title: 'Reading time',
      type: 'string',
      group: 'content',
      description: 'Optional, shown next to the category on the article. Write it as you want it shown, for example "4 min read".',
    }),
    defineField({name: 'body', title: 'Article', type: 'postBody', group: 'content'}),
    defineField({
      name: 'closingCta',
      title: 'Closing call to action',
      type: 'bigCtaBlock',
      group: 'content',
      description: 'The large banner at the bottom of the article. Leave it empty for no banner.',
    }),
    defineField({
      name: 'backLabel',
      title: 'Link back to the blog',
      type: 'string',
      group: 'labels',
      description: 'The link above the title, for example "Back to all notes".',
      initialValue: 'Back to all notes',
    }),
    defineField({
      name: 'previousLabel',
      title: 'Previous post (accessibility label)',
      type: 'string',
      group: 'labels',
      description: 'Read out by screen readers before the title of the previous post.',
      initialValue: 'Previous guide',
    }),
    defineField({
      name: 'nextLabel',
      title: 'Next post (accessibility label)',
      type: 'string',
      group: 'labels',
      description: 'Read out by screen readers before the title of the next post.',
      initialValue: 'Next guide',
    }),
    defineField({name: 'seo', title: 'SEO', type: 'seo', group: 'seo'}),
  ],
  orderings: [{title: 'Newest first', name: 'publishedDesc', by: [{field: 'publishedAt', direction: 'desc'}]}],
  preview: {
    select: {title: 'title', date: 'publishedAt', category: 'category', media: 'mainImage'},
    prepare: ({title, date, category, media}) => ({
      title,
      subtitle: [category, date].filter(Boolean).join(' · '),
      media,
    }),
  },
})
