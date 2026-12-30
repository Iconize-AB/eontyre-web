import {blockSettings, buttonFields, imageFields} from '../../sanity/fragments'

/** The three newest posts in the page's language. */
export const latestPostsBlockFields = /* groq */ `
  _type == "latestPostsBlock" => {
    eyebrow,
    heading,
    readLabel,
    allLink{${buttonFields}},
    "posts": *[_type == "post" && language == $language && defined(slug.current)] | order(publishedAt desc, _id asc)[0...3]{
      _id,
      title,
      category,
      excerpt,
      "href": string($prefix) + "/news/" + slug.current,
      mainImage{${imageFields}}
    },
    ${blockSettings}
  }
`
