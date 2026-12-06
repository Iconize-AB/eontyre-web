/** Category lists shared by schemas and front-end blocks. Kept import-free to avoid import cycles. */

/**
 * @deprecated Blog posts use a free-text category now (see documents/post.ts). Only the old, unused
 * news list block still reads this list.
 */
export const postCategories = [
  {title: 'Product news', value: 'productNews'},
  {title: 'Integrations', value: 'integrations'},
  {title: 'Company', value: 'company'},
]
