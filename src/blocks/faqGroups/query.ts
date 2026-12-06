import {blockSettings, buttonFields, imageFields} from '../../sanity/fragments'

export const faqGroupsBlockFields = /* groq */ `
  _type == "faqGroupsBlock" => {
    label,
    heading,
    groups[]{_key, title, questions[]{_key, question, answer}},
    image{${imageFields}},
    contactTitle,
    contactBody,
    contactButton{${buttonFields}},
    ${blockSettings}
  }
`
