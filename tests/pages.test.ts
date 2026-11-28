import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vitest'
import App from '../app/app.vue'
import { browserStorage, serverRecords, thirdParties } from '../shared/data-inventory'
import { deletionMailto } from '../shared/mailto'
import { missingSiteValues, site } from '../shared/site'

const legal = [
  ['/privacy', 'Privacy Policy'],
  ['/terms', 'Terms of Use'],
  ['/cookies', 'Cookie Policy'],
  ['/data-deletion', 'Data Deletion'],
] as const

async function render(route: string) {
  const wrapper = await mountSuspended(App, { route })
  const result = { html: wrapper.html(), text: wrapper.text(), wrapper }
  return result
}

describe('every page', () => {
  it.each(['/', ...legal.map(([path]) => path)])('%s has the nav, footer links and copyright', async (path) => {
    const { wrapper, text } = await render(path)
    const home = wrapper.get('header a')
    expect(home.attributes('href')).toBe('/')
    expect(home.text()).toContain(site.name)
    expect(home.find('img').exists()).toBe(true)
    const hrefs = wrapper.findAll('footer a').map(a => a.attributes('href'))
    expect(hrefs).toEqual(legal.map(([to]) => to))
    expect(text).toContain(`© ${site.copyrightYear} ${site.operator}`)
    wrapper.unmount()
  })

  it.each(legal)('%s uses the shared legal layout', async (path, title) => {
    const { wrapper, text } = await render(path)
    expect(wrapper.get('article h1').text()).toBe(title)
    expect(text).toContain(`Effective ${site.effectiveDate}`)
    expect(text).toContain(site.contactEmail)
    wrapper.unmount()
  })
})

describe('policy contents', () => {
  it('lists every browser storage key', async () => {
    const { wrapper, text } = await render('/cookies')
    for (const entry of browserStorage) expect(text).toContain(entry.key)
    wrapper.unmount()
  })

  it('lists every server record and third party', async () => {
    const { wrapper, text } = await render('/privacy')
    for (const record of serverRecords) expect(text).toContain(record.items)
    for (const party of thirdParties) expect(text).toContain(party.name)
    wrapper.unmount()
  })

  it('offers a prefilled deletion email', async () => {
    const { wrapper } = await render('/data-deletion')
    expect(wrapper.get('[data-test="delete-email"]').attributes('href')).toBe(deletionMailto(site))
    wrapper.unmount()
  })
})

describe('deletionMailto', () => {
  it('addresses the contact and prefills subject and body', () => {
    const url = new URL(deletionMailto({ name: 'App', contactEmail: 'help@example.com' }))
    expect(url.pathname).toBe('help@example.com')
    expect(url.searchParams.get('subject')).toBe('Delete my App account and data')
    expect(url.searchParams.get('body')).toContain('Google account email')
  })
})

describe('missingSiteValues', () => {
  it('names only unfilled placeholders', () => {
    expect(missingSiteValues({ ...site, url: '<APP_URL>', contactEmail: 'a@example.com', effectiveDate: '2026-12-01' }))
      .toEqual(['url'])
  })
})
