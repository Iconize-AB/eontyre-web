import {globeHeroBlockFields} from './globeHero/query'
import {liveStatsBlockFields} from './liveStats/query'
import {splitFeatureBlockFields} from './splitFeature/query'
import {logoWallBlockFields} from './logoWall/query'
import {latestPostsBlockFields} from './latestPosts/query'
import {teamBlockFields} from './team/query'
import {bigCtaBlockFields} from './bigCta/query'
import {heroSceneBlockFields} from './heroScene/query'
import {platformBlockFields} from './platform/query'
import {workflowTabsBlockFields} from './workflowTabs/query'
import {connectedStackBlockFields} from './connectedStack/query'
import {moduleCarouselBlockFields} from './moduleCarousel/query'
import {seasonPlansBlockFields} from './seasonPlans/query'
import {storiesBlockFields} from './stories/query'
import {faqGroupsBlockFields} from './faqGroups/query'
import {integrationMarketBlockFields} from './integrationMarket/query'
import {pricingSetupBlockFields} from './pricingSetup/query'
import {nextStepsBlockFields} from './nextSteps/query'
import {demoFormBlockFields} from './demoForm/query'
import {legalDocumentBlockFields} from './legalDocument/query'
import {postGridBlockFields} from './postGrid/query'
import {anchorNavBlockFields} from './anchorNav/query'
import {ctaBannerBlockFields} from './ctaBanner/query'
import {faqBlockFields} from './faq/query'
import {featureGridBlockFields} from './featureGrid/query'
import {featureRowsBlockFields} from './featureRows/query'
import {formBlockFields} from './form/query'
import {heroBlockFields} from './hero/query'
import {imageBlockFields} from './image/query'
import {integrationDirectoryBlockFields} from './integrationDirectory/query'
import {linkListBlockFields} from './linkList/query'
import {logoGridBlockFields} from './logoGrid/query'
import {newsListBlockFields} from './newsList/query'
import {pageHeroBlockFields} from './pageHero/query'
import {productScreenBlockFields} from './productScreen/query'
import {richTextBlockFields} from './richTextBlock/query'
import {statsBlockFields} from './stats/query'
import {textMediaBlockFields} from './textMedia/query'

export const blocksProjection = /* groq */ `
  blocks[]{
    _key,
    _type,
    hideOnSite,
    ${globeHeroBlockFields},
    ${liveStatsBlockFields},
    ${splitFeatureBlockFields},
    ${logoWallBlockFields},
    ${latestPostsBlockFields},
    ${teamBlockFields},
    ${heroBlockFields},
    ${bigCtaBlockFields},
    ${heroSceneBlockFields},
    ${platformBlockFields},
    ${workflowTabsBlockFields},
    ${connectedStackBlockFields},
    ${moduleCarouselBlockFields},
    ${seasonPlansBlockFields},
    ${storiesBlockFields},
    ${faqGroupsBlockFields},
    ${integrationMarketBlockFields},
    ${pricingSetupBlockFields},
    ${nextStepsBlockFields},
    ${demoFormBlockFields},
    ${legalDocumentBlockFields},
    ${postGridBlockFields},
    ${pageHeroBlockFields},
    ${anchorNavBlockFields},
    ${productScreenBlockFields},
    ${textMediaBlockFields},
    ${featureGridBlockFields},
    ${featureRowsBlockFields},
    ${linkListBlockFields},
    ${richTextBlockFields},
    ${imageBlockFields},
    ${statsBlockFields},
    ${logoGridBlockFields},
    ${integrationDirectoryBlockFields},
    ${newsListBlockFields},
    ${faqBlockFields},
    ${formBlockFields},
    ${ctaBannerBlockFields}
  }
`
