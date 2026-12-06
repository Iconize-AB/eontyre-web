import {bigCtaBlock} from './bigCta/schema'
import {heroSceneBlock} from './heroScene/schema'
import {platformBlock} from './platform/schema'
import {workflowTabsBlock} from './workflowTabs/schema'
import {connectedStackBlock} from './connectedStack/schema'
import {moduleCarouselBlock} from './moduleCarousel/schema'
import {seasonPlansBlock} from './seasonPlans/schema'
import {storiesBlock} from './stories/schema'
import {faqGroupsBlock} from './faqGroups/schema'
import {integrationMarketBlock} from './integrationMarket/schema'
import {pricingSetupBlock} from './pricingSetup/schema'
import {nextStepsBlock} from './nextSteps/schema'
import {demoFormBlock} from './demoForm/schema'
import {legalDocumentBlock} from './legalDocument/schema'
import {postGridBlock} from './postGrid/schema'
import {anchorNavBlock} from './anchorNav/schema'
import {ctaBannerBlock} from './ctaBanner/schema'
import {faqBlock} from './faq/schema'
import {featureGridBlock} from './featureGrid/schema'
import {featureRowsBlock} from './featureRows/schema'
import {formBlock} from './form/schema'
import {heroBlock} from './hero/schema'
import {imageBlock} from './image/schema'
import {integrationDirectoryBlock} from './integrationDirectory/schema'
import {linkListBlock} from './linkList/schema'
import {logoGridBlock} from './logoGrid/schema'
import {newsListBlock} from './newsList/schema'
import {pageHeroBlock} from './pageHero/schema'
import {productScreenBlock} from './productScreen/schema'
import {richTextBlock} from './richTextBlock/schema'
import {statsBlock} from './stats/schema'
import {textMediaBlock} from './textMedia/schema'

/**
 * Page-builder blocks, in the order they appear in the Studio's insert menu.
 * To add a block: create `src/blocks/<name>/` with schema.ts, query.ts and a
 * component, then register it here and in `./index.tsx` and `./query.ts`.
 */
export const blockSchemas = [
  // The redesign (new blocks first)
  bigCtaBlock,
  heroSceneBlock,
  platformBlock,
  workflowTabsBlock,
  connectedStackBlock,
  moduleCarouselBlock,
  seasonPlansBlock,
  storiesBlock,
  faqGroupsBlock,
  integrationMarketBlock,
  pricingSetupBlock,
  nextStepsBlock,
  demoFormBlock,
  legalDocumentBlock,
  postGridBlock,
  // Earlier design
  // Page tops
  heroBlock,
  pageHeroBlock,
  anchorNavBlock,
  // Content
  productScreenBlock,
  textMediaBlock,
  featureGridBlock,
  featureRowsBlock,
  linkListBlock,
  richTextBlock,
  imageBlock,
  statsBlock,
  // Lists from other documents
  logoGridBlock,
  integrationDirectoryBlock,
  newsListBlock,
  // Endings
  faqBlock,
  formBlock,
  ctaBannerBlock,
]

export const blockTypeNames = blockSchemas.map((schema) => schema.name)
