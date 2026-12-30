import {defineField} from 'sanity'

import {globeHeroBlock} from './globeHero/schema'
import {liveStatsBlock} from './liveStats/schema'
import {splitFeatureBlock} from './splitFeature/schema'
import {logoWallBlock} from './logoWall/schema'
import {latestPostsBlock} from './latestPosts/schema'
import {teamBlock} from './team/schema'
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
/** Every block can be switched off without deleting it, e.g. while its claims are being checked. */
const hideField = defineField({
  name: 'hideOnSite',
  title: 'Hide on the website',
  type: 'boolean',
  group: 'style',
  description: 'The block stays here in the Studio but is not shown on the site.',
  initialValue: false,
})

const withHideField = <T extends {fields: unknown[]}>(schema: T): T => ({...schema, fields: [...schema.fields, hideField]})

export const blockSchemas = [
  // The redesign (new blocks first)
  globeHeroBlock,
  liveStatsBlock,
  splitFeatureBlock,
  logoWallBlock,
  latestPostsBlock,
  teamBlock,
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
].map(withHideField)

export const blockTypeNames = blockSchemas.map((schema) => schema.name)
