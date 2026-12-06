import {blockSettings, imageFields} from '../../sanity/fragments'

export const workflowTabsBlockFields = /* groq */ `
  _type == "workflowTabsBlock" => {
    label,
    heading,
    items[]{_key, title, description, image{${imageFields}}},
    ${blockSettings}
  }
`
