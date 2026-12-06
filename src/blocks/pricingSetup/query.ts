import {blockSettings, buttonFields} from '../../sanity/fragments'

export const pricingSetupBlockFields = /* groq */ `
  _type == "pricingSetupBlock" => {
    eyebrow,
    heading,
    intro{
      eyebrow,
      heading,
      body,
      title,
      description,
      list,
      button{${buttonFields}},
      note
    },
    configurator{
      title,
      resetLabel,
      locations{label, options},
      people{label, options},
      workflows{label, items[]{_key, title, description, selected}},
      summary{label, emptyText},
      contact{email{label, placeholder}, company{label, placeholder}},
      submitLabel,
      successHeading,
      successBody,
      messages{required, invalidEmail, error}
    },
    ${blockSettings}
  }
`
