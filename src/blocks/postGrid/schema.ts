import {BlockContentIcon} from '@sanity/icons/BlockContent'
import {defineField, defineType} from 'sanity'

import {blockGroups, blockSettingsFields, blockSubtitle} from '../../sanity/schemaTypes/fields'

const text = (name: string, title: string, description: string, initialValue: string, required = false) =>
  defineField({
    name,
    title,
    type: 'string',
    group: 'content',
    description,
    initialValue,
    validation: required ? (rule) => rule.required() : undefined,
  })

/**
 * The blog list: a search field, topic filters and a grid of cards for every blog post in the
 * visitor's language. The posts themselves are written under "Blog posts"; this block holds the
 * text around them.
 */
export const postGridBlock = defineType({
  name: 'postGridBlock',
  title: 'Blog post grid',
  type: 'object',
  icon: BlockContentIcon,
  groups: blockGroups,
  fields: [
    text('eyebrow', 'Label', 'Small text above the heading.', '01 / WORKSHOP NOTES'),
    text('heading', 'Heading', 'Shown above the search field.', 'Small habits. Smoother seasons.', true),
    text('searchPlaceholder', 'Search field: placeholder', 'The hint inside the empty search field.', 'Search bookings, tyre hotel, invoicing…'),
    text('searchLabel', 'Search field: accessibility label', 'Read out by screen readers.', 'Search workshop notes'),
    text('searchButton', 'Search button', 'The text on the button next to the search field.', 'Search'),
    text(
      'counter',
      'Result counter',
      'Shown beside the search field. {shown} is replaced by the number of visible posts and {total} by the number of all posts.',
      '{shown} of {total} guides',
    ),
    text('filterLabel', 'Filter buttons: accessibility label', 'Read out by screen readers for the row of topic buttons.', 'Filter workshop notes'),
    text('allLabel', 'Filter button for all posts', 'The first filter button. The other buttons come from the categories of the posts.', 'All notes'),
    text('readLabel', 'Card link text', 'Shown at the bottom of every card.', 'Read the guide'),
    text('emptyHeading', 'No results: heading', 'Shown when the search or filter finds no post.', 'No notes found.'),
    text('emptyText', 'No results: text', 'Shown under the heading when nothing is found.', 'Try another search or explore all workshop guides.'),
    text('clearLabel', 'No results: button', 'The button that removes the search and filter.', 'Clear filters'),
    ...blockSettingsFields(),
  ],
  preview: {
    select: {title: 'heading'},
    prepare: ({title}) => ({title: title || 'Blog post grid', subtitle: blockSubtitle('Blog post grid', 'All posts')}),
  },
})
