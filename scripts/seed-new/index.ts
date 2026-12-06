import * as blog from './blog'
import * as homeA from './home-a'
import * as homeB from './home-b'
import * as integrations from './integrations'
import * as pricingDemoLegal from './pricing-demo-legal'
import * as shell from './shell'
import type {AssetFn} from './types'

/** Every snapshot image the redesign uses. */
export const assetFiles = [
  ...new Set([
    ...shell.assetFiles,
    ...homeA.assetFiles,
    ...homeB.assetFiles,
    ...integrations.assetFiles,
    ...pricingDemoLegal.assetFiles,
    ...blog.assetFiles,
  ]),
]

/** The English documents of the new design: Site settings, every page, the connections and the blog posts. */
export function redesignDocuments(asset: AssetFn): object[] {
  return [
    shell.siteSettings(asset),
    shell.homePage([...homeA.blocks(asset), ...homeB.blocks(asset)]),
    ...integrations.build(asset),
    ...pricingDemoLegal.build(asset),
    ...blog.build(asset),
  ]
}
