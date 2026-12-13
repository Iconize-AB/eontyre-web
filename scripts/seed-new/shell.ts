import {bigCta, image, key, link, navItem, page} from '../seed-helpers'
import type {AssetFn} from './types'

/** Images used by the site chrome. The lockup is the captured site's logo; the landscape is already in Sanity. */
export const assetFiles = ['XwfEjDzxKfjnt2KmJrUC7EVPv7E.svg']

/** Black sand mountain, uploaded earlier by the designer. */
const LANDSCAPE = 'image-6d0fb41fb12e53fda1fc7f3470cd30449db4dfd1-1536x624-png'

export function siteSettings(asset: AssetFn) {
  const lockup = asset('XwfEjDzxKfjnt2KmJrUC7EVPv7E.svg')
  return {
    _id: 'siteSettings',
    _type: 'siteSettings',
    siteTitle: 'Eontyre',
    homePage: {_type: 'reference', _ref: 'page-home'},
    seo: {
      _type: 'seo',
      title: 'Eontyre — Business software for tyre workshops',
      description:
        'Connect bookings, work orders, tyre hotel, stock and invoicing in one web application. Discover Eontyre for your workshop and your next season.',
    },
    logo: image(lockup, 'Eontyre'),
    footerWordmark: image(lockup, 'Eontyre'),
    footerImage: image(LANDSCAPE, 'Black sand dunes'),
    navItems: [
      navItem('Home', '/'),
      navItem('Integrations', '/integrations'),
      navItem('Contact', '/request-demo'),
      navItem('Pricing', '/pricing'),
      navItem('Blog', '/blog'),
    ],
    primaryCta: {_type: 'navItem', label: 'Request a demo', link: link('/request-demo')},
    tagline: 'Every wheel. Every season. Connected.',
    footerColumns: [
      {
        _key: key(),
        _type: 'footerColumn',
        title: 'Explore',
        links: [
          navItem('Home', '/'),
          navItem('Integrations', '/integrations'),
          navItem('Pricing', '/pricing'),
          navItem('Blog', '/blog'),
          navItem('Request a demo', '/request-demo'),
        ],
      },
    ],
    newsletter: {
      _type: 'object',
      title: 'A fresh view of your workshop.',
      body: 'Product news, seasonal ideas and practical ways to keep your workshop moving.',
      submitLabel: 'Subscribe',
      finePrint: 'Subscribe for product news. Unsubscribe whenever you like.',
      successHeading: 'Thank you. You are on the list.',
    },
    socialLinks: [
      {_key: key(), _type: 'socialLink', platform: 'linkedin', url: 'https://no.linkedin.com/company/eontyre'},
      {_key: key(), _type: 'socialLink', platform: 'facebook', url: 'https://www.facebook.com/p/Eontyre-Sverige-61567769054458/'},
      {_key: key(), _type: 'socialLink', platform: 'instagram', url: 'https://www.instagram.com/eontyre_english/'},
      {_key: key(), _type: 'socialLink', platform: 'youtube', url: 'https://www.youtube.com/@Eontyre'},
    ],
    legal: {
      copyright: '© {year} Eontyre',
      link: {_type: 'navItem', label: 'Privacy policy', link: link('/legal/privacy-policy')},
    },
  }
}

/** The home page: the lead's closing call to action plus the sections other modules provide. */
export function homePage(sections: unknown[]) {
  const doc = page(
    'home',
    'Home',
    'Connect bookings, work orders, tyre hotel, stock and invoicing in one web application. Discover Eontyre for your workshop and your next season.',
    [
      ...sections,
      bigCta({
        eyebrow: 'CONNECT WITH EONTYRE',
        heading: 'WORLD OF TIRES. Powered by Eontyre.',
        button: ['Request a demo', '/request-demo'],
        showGlobe: true,
      }),
    ],
  )
  return {...doc, seo: {...doc.seo, title: 'Eontyre — Business software for tyre workshops'}}
}
