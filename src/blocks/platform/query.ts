import {blockSettings, imageFields} from '../../sanity/fragments'

export const platformBlockFields = /* groq */ `
  _type == "platformBlock" => {
    label,
    heading,
    description,
    metrics[]{_key, label, value},
    showcaseImage{${imageFields}},
    ${blockSettings}
  }
`
