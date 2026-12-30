import {blockSettings, buttonFields} from '../../sanity/fragments'

export const globeHeroBlockFields = /* groq */ `
  _type == "globeHeroBlock" => {
    eyebrow,
    heading,
    body,
    buttons[]{_key, ${buttonFields}},
    morph,
    ${blockSettings}
  }
`
