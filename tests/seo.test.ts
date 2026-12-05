// @vitest-environment node
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { OG_IMAGE, OG_LOGO, pageHead } from '../shared/seo'

const BASE = 'https://silver-sentinel-web.vercel.app'

const properties = (path: string, title?: string) => Object.fromEntries(
  pageHead(path, title).meta.flatMap(tag => 'property' in tag ? [[tag.property, tag.content]] : []))

describe('page head', () => {
  it('has every Open Graph tag with absolute deployment URLs', () => {
    expect(properties('/')).toMatchObject({
      'og:url': `${BASE}/`,
      'og:type': 'website',
      'og:title': 'Dasaka',
      'og:description': 'Dasaka is a crowdsourced bus app that helps commuters find routes and plan their rides.',
      'og:image': `${BASE}/og-image.png`,
      'og:logo': `${BASE}/logo.png`,
    })
  })

  it('gives each page its own address and title', () => {
    expect(properties('/privacy', 'Privacy Policy')).toMatchObject({
      'og:url': `${BASE}/privacy`,
      'og:title': 'Privacy Policy · Dasaka',
    })
    expect(pageHead('/privacy').link).toEqual([{ rel: 'canonical', href: `${BASE}/privacy` }])
  })

  it.each([OG_IMAGE, OG_LOGO])('ships $path at the declared size', ({ path, width, height }) => {
    const png = readFileSync(`public${path}`)
    expect(png.subarray(1, 4).toString()).toBe('PNG')
    expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([width, height])
  })
})
