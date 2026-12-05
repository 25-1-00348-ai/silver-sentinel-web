import { site } from './site'

/** Share images in `public/`. Social crawlers need raster files at absolute URLs. */
export const OG_IMAGE = { path: '/og-image.png', width: 1200, height: 630 }
export const OG_LOGO = { path: '/logo.png', width: 512, height: 512 }

/** Canonical address and Open Graph tags for one page. */
export function pageHead(path: string, pageTitle = '') {
  const url = new URL(path, site.url).href
  const absolute = (file: string) => new URL(file, site.url).href
  const tags: [property: string, content: string][] = [
    ['og:type', 'website'],
    ['og:site_name', site.name],
    ['og:locale', 'en'],
    ['og:url', url],
    ['og:title', pageTitle ? `${pageTitle} · ${site.name}` : site.name],
    ['og:description', site.description],
    ['og:image', absolute(OG_IMAGE.path)],
    ['og:image:width', String(OG_IMAGE.width)],
    ['og:image:height', String(OG_IMAGE.height)],
    ['og:image:alt', `${site.name} bus icon and name`],
    ['og:logo', absolute(OG_LOGO.path)],
  ]
  return {
    link: [{ rel: 'canonical' as const, href: url }],
    meta: [
      { name: 'description', content: site.description },
      ...tags.map(([property, content]) => ({ property, content })),
    ],
  }
}
