import {blockSettings, buttonFields, imageFields} from '../../sanity/fragments'

export const heroSceneBlockFields = /* groq */ `
  _type == "heroSceneBlock" => {
    overline,
    heading,
    subtitle,
    button{${buttonFields}},
    laptopImage{${imageFields}},
    landscapeImage{${imageFields}},
    ${blockSettings}
  }
`
