import type {NextConfig} from 'next'
import {sanity} from 'next-sanity/live/cache-life'

/**
 * Addresses from earlier versions of the site and the pages that replaced them. Each works with a
 * language prefix (/sv/webshop) and without one, as on a language's own domain (eontyre.se/webshop).
 */
const moved: [from: string, to: string][] = [
  ['/blog', '/news'],
  ['/blog/:slug', '/news/:slug'],
  ['/business-system', '/tire-software'],
  ['/webshop', '/e-commerce'],
  ['/api', '/data'],
  ['/who-its-for', '/'],
  ['/support', '/request-demo'],
  ['/start', '/request-demo'],
  ['/workshop-preview/:path*', '/'],
]

const nextConfig: NextConfig = {
  async redirects() {
    return moved.flatMap(([from, to]) => [
      {source: `/:locale(sv|en|nb|fi)${from}`, destination: `/:locale${to === '/' ? '' : to}`, permanent: true},
      {source: from, destination: to, permanent: true},
    ])
  },
  cacheComponents: true,
  partialPrefetching: true,
  cacheLife: {
    default: sanity,
  },
  images: {
    // Sanity's image CDN does the resizing and format negotiation.
    loader: 'custom',
    loaderFile: './src/sanity/image-loader.ts',
  },
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
}

export default nextConfig
