import {blockSettings, imageFields} from '../../sanity/fragments'

export const moduleCarouselBlockFields = /* groq */ `
  _type == "moduleCarouselBlock" => {
    label,
    heading,
    items[]{_key, label, title, description, meta, status, image{${imageFields}}},
    previousLabel,
    nextLabel,
    ${blockSettings}
  }
`
