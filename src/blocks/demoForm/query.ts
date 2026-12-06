import {blockSettings, richTextFields} from '../../sanity/fragments'

const field = `{label, placeholder}`

export const demoFormBlockFields = /* groq */ `
  _type == "demoFormBlock" => {
    eyebrow,
    heading,
    body,
    steps,
    form{
      title,
      description,
      fullName${field},
      email${field},
      company${field},
      website${field},
      details${field},
      integrationTemplate,
      consent[]{${richTextFields}},
      submitLabel,
      successHeading,
      successBody,
      messages{required, invalidEmail, consentRequired, error}
    },
    ${blockSettings}
  }
`
