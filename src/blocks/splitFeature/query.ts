import {blockSettings, buttonFields, imageFields, richTextFields} from '../../sanity/fragments'

export const splitFeatureBlockFields = /* groq */ `
  _type == "splitFeatureBlock" => {
    eyebrow,
    heading,
    body[]{${richTextFields}},
    points[]{_key, title, text},
    buttons[]{_key, ${buttonFields}},
    image{${imageFields}},
    screen{${imageFields}},
    imagePosition,
    ${blockSettings}
  }
`
