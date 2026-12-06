import {blockSettings, imageFields} from '../../sanity/fragments'

export const storiesBlockFields = /* groq */ `
  _type == "storiesBlock" => {
    label,
    heading,
    previousLabel,
    nextLabel,
    scenes[]{_key, label, title, caption, description, image{${imageFields}}},
    vision{title, label, description, icons[]{_key, ${imageFields}}},
    visionStats[]{_key, label, value, description},
    ${blockSettings}
  }
`
