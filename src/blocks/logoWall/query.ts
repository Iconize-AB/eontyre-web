import {blockSettings, buttonFields, imageFields} from '../../sanity/fragments'

export const logoWallBlockFields = /* groq */ `
  _type == "logoWallBlock" => {
    eyebrow,
    heading,
    body,
    logos[]{_key, name, logo{${imageFields}}},
    "connections": *[_type == "integration" && marketplace == true && language == $language] | order(orderRank)[0...24]{_id, name},
    button{${buttonFields}},
    ${blockSettings}
  }
`
