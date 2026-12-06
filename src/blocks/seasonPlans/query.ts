import {blockSettings, linkFields} from '../../sanity/fragments'

export const seasonPlansBlockFields = /* groq */ `
  _type == "seasonPlansBlock" => {
    label,
    heading,
    winterLabel,
    summerLabel,
    unit,
    plans[]{
      _key,
      label,
      title,
      winterText,
      summerText,
      list,
      buttonLabel,
      buttonLink{${linkFields}},
      highlighted,
      badge
    },
    footnote,
    ${blockSettings}
  }
`
