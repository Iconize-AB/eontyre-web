import {blockSettings, richTextFields} from '../../sanity/fragments'

export const legalDocumentBlockFields = /* groq */ `
  _type == "legalDocumentBlock" => {
    eyebrow,
    heading,
    lastUpdated,
    body[]{${richTextFields}},
    ${blockSettings}
  }
`
