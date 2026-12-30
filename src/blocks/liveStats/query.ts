import {blockSettings} from '../../sanity/fragments'

export const liveStatsBlockFields = /* groq */ `
  _type == "liveStatsBlock" => {
    eyebrow,
    heading,
    items[]{_key, value, suffix, label},
    note,
    ${blockSettings}
  }
`
