import {blockSettings} from '../../sanity/fragments'

export const nextStepsBlockFields = /* groq */ `
  _type == "nextStepsBlock" => {
    heading,
    body,
    label,
    onGlow,
    items[]{_key, title, body},
    ${blockSettings}
  }
`
