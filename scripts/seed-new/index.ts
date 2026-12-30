import * as blog from './blog'
import * as integrations from './integrations'
import * as pricingDemoLegal from './pricing-demo-legal'
import * as shell from './shell'
import * as site from './site'
import type {AssetFn} from './types'

/** Every snapshot image the site uses. */
export const assetFiles = [
  ...new Set([...shell.assetFiles, ...site.assetFiles, ...integrations.assetFiles, ...pricingDemoLegal.assetFiles, ...blog.assetFiles]),
]

/** The English documents: Site settings, every page, the integration connections and the posts. */
export function redesignDocuments(asset: AssetFn): object[] {
  return [shell.siteSettings(asset), ...site.build(asset), ...integrations.build(asset), ...pricingDemoLegal.build(asset), ...blog.build(asset)]
}
