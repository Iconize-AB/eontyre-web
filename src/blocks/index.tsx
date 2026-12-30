import type {ComponentType} from 'react'

import type {BlockOf, PageBlock} from '@/sanity/content-types'

import {GlobeHeroBlock} from './globeHero/GlobeHeroBlock'
import {LiveStatsBlock} from './liveStats/LiveStatsBlock'
import {SplitFeatureBlock} from './splitFeature/SplitFeatureBlock'
import {LogoWallBlock} from './logoWall/LogoWallBlock'
import {LatestPostsBlock} from './latestPosts/LatestPostsBlock'
import {TeamBlock} from './team/TeamBlock'
import {BigCtaBlock} from './bigCta/BigCtaBlock'
import {HeroSceneBlock} from './heroScene/HeroSceneBlock'
import {PlatformBlock} from './platform/PlatformBlock'
import {WorkflowTabsBlock} from './workflowTabs/WorkflowTabsBlock'
import {ConnectedStackBlock} from './connectedStack/ConnectedStackBlock'
import {ModuleCarouselBlock} from './moduleCarousel/ModuleCarouselBlock'
import {SeasonPlansBlock} from './seasonPlans/SeasonPlansBlock'
import {StoriesBlock} from './stories/StoriesBlock'
import {FaqGroupsBlock} from './faqGroups/FaqGroupsBlock'
import {IntegrationMarketBlock} from './integrationMarket/IntegrationMarketBlock'
import {PricingSetupBlock} from './pricingSetup/PricingSetupBlock'
import {NextStepsBlock} from './nextSteps/NextStepsBlock'
import {DemoFormBlock} from './demoForm/DemoFormBlock'
import {LegalDocumentBlock} from './legalDocument/LegalDocumentBlock'
import {PostGridBlock} from './postGrid/PostGridBlock'
import {AnchorNavBlock} from './anchorNav/AnchorNavBlock'
import {CtaBannerBlock} from './ctaBanner/CtaBannerBlock'
import {FaqBlock} from './faq/FaqBlock'
import {FeatureGridBlock} from './featureGrid/FeatureGridBlock'
import {FeatureRowsBlock} from './featureRows/FeatureRowsBlock'
import {FormBlock} from './form/FormBlock'
import {HeroBlock} from './hero/HeroBlock'
import {ImageBlock} from './image/ImageBlock'
import {IntegrationDirectoryBlock} from './integrationDirectory/IntegrationDirectoryBlock'
import {LinkListBlock} from './linkList/LinkListBlock'
import {LogoGridBlock} from './logoGrid/LogoGridBlock'
import {NewsListBlock} from './newsList/NewsListBlock'
import {PageHeroBlock} from './pageHero/PageHeroBlock'
import {ProductScreenBlock} from './productScreen/ProductScreenBlock'
import {RichTextBlock} from './richTextBlock/RichTextBlock'
import {StatsBlock} from './stats/StatsBlock'
import {TextMediaBlock} from './textMedia/TextMediaBlock'

/** Facts about the page that blocks can use, e.g. the hero eyebrow an add-on page computes from its kind and category. */
export interface BlocksContext {
  eyebrow?: string
}

type BlockProps<T extends PageBlock['_type']> = {block: BlockOf<T>; isFirst: boolean; context?: BlocksContext}

const components: {[T in PageBlock['_type']]: ComponentType<BlockProps<T>>} = {
  heroBlock: HeroBlock,
  globeHeroBlock: GlobeHeroBlock,
  liveStatsBlock: LiveStatsBlock,
  splitFeatureBlock: SplitFeatureBlock,
  logoWallBlock: LogoWallBlock,
  latestPostsBlock: LatestPostsBlock,
  teamBlock: TeamBlock,
  bigCtaBlock: BigCtaBlock,
  heroSceneBlock: HeroSceneBlock,
  platformBlock: PlatformBlock,
  workflowTabsBlock: WorkflowTabsBlock,
  connectedStackBlock: ConnectedStackBlock,
  moduleCarouselBlock: ModuleCarouselBlock,
  seasonPlansBlock: SeasonPlansBlock,
  storiesBlock: StoriesBlock,
  faqGroupsBlock: FaqGroupsBlock,
  integrationMarketBlock: IntegrationMarketBlock,
  pricingSetupBlock: PricingSetupBlock,
  nextStepsBlock: NextStepsBlock,
  demoFormBlock: DemoFormBlock,
  legalDocumentBlock: LegalDocumentBlock,
  postGridBlock: PostGridBlock,
  pageHeroBlock: PageHeroBlock,
  anchorNavBlock: AnchorNavBlock,
  productScreenBlock: ProductScreenBlock,
  textMediaBlock: TextMediaBlock,
  featureGridBlock: FeatureGridBlock,
  featureRowsBlock: FeatureRowsBlock,
  linkListBlock: LinkListBlock,
  richTextBlock: RichTextBlock,
  imageBlock: ImageBlock,
  statsBlock: StatsBlock,
  logoGridBlock: LogoGridBlock,
  integrationDirectoryBlock: IntegrationDirectoryBlock,
  newsListBlock: NewsListBlock,
  faqBlock: FaqBlock,
  formBlock: FormBlock,
  ctaBannerBlock: CtaBannerBlock,
}

export function Blocks({blocks, context}: {blocks: PageBlock[] | null | undefined; context?: BlocksContext}) {
  if (!blocks?.length) return null

  return blocks.filter((block) => !block.hideOnSite).map((block, index) => {
    const Component = components[block._type] as ComponentType<BlockProps<typeof block._type>> | undefined
    if (!Component) return null
    return <Component key={block._key} block={block} isFirst={index === 0} context={context} />
  })
}
