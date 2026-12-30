import {blockSettings, imageFields} from '../../sanity/fragments'

export const teamBlockFields = /* groq */ `
  _type == "teamBlock" => {
    eyebrow,
    heading,
    body,
    people[]{_key, name, role, photo{${imageFields}}},
    ${blockSettings}
  }
`
