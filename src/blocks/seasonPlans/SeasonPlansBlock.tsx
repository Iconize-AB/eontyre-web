import {Section} from '@/components/Section'
import type {BlockOf} from '@/sanity/content-types'

import {SeasonPlans} from './SeasonPlans'

type Block = BlockOf<'seasonPlansBlock'>

export function SeasonPlansBlock({block}: {block: Block}) {
  const plans = block.plans ?? []
  if (!plans.length) return null

  return (
    <Section settings={block}>
      <SeasonPlans
        label={block.label}
        heading={block.heading}
        winterLabel={block.winterLabel}
        summerLabel={block.summerLabel}
        unit={block.unit}
        plans={plans}
        footnote={block.footnote}
      />
    </Section>
  )
}
