import {blockSettings, imageFields} from '../../sanity/fragments'

export const connectedStackBlockFields = /* groq */ `
  _type == "connectedStackBlock" => {
    label,
    heading,
    image{${imageFields}},
    composerLabel,
    prompts,
    placeholder,
    ${blockSettings}
  }
`
