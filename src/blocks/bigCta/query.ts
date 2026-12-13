import {blockSettings, buttonFields, imageFields} from '../../sanity/fragments'

export const bigCtaBlockFields = /* groq */ `
  _type == "bigCtaBlock" => {
    eyebrow,
    heading,
    buttons[]{_key, ${buttonFields}},
    showGlobe,
    image{${imageFields}},
    ${blockSettings}
  }
`
