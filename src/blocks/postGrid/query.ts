import {blockSettings, imageFields} from '../../sanity/fragments'

/** "posts" are all blog posts in the page's language, newest first; the filter and search run in the browser. */
export const postGridBlockFields = /* groq */ `
  _type == "postGridBlock" => {
    eyebrow,
    heading,
    searchPlaceholder,
    searchLabel,
    searchButton,
    counter,
    filterLabel,
    allLabel,
    readLabel,
    emptyHeading,
    emptyText,
    clearLabel,
    "posts": *[_type == "post" && language == $language && defined(slug.current)] | order(publishedAt desc, _id asc){
      _id,
      title,
      category,
      excerpt,
      "href": string($prefix) + "/blog/" + slug.current,
      mainImage{${imageFields}}
    },
    ${blockSettings}
  }
`
