import { mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { clearNuxtState } from '#imports'
import App from '../app/app.vue'
import { CONSENT_VERSION, readCookieConsent, saveCookieConsent } from '../app/utils/cookieConsentStore'
import { CONSENT_STORAGE_KEY } from '../shared/data-inventory'

beforeEach(() => {
  localStorage.clear()
  clearNuxtState()
})
afterEach(() => vi.unstubAllGlobals())

describe('cookie consent store', () => {
  it('returns nothing before a choice', () => {
    expect(readCookieConsent()).toBeNull()
  })

  it('saves and reads a choice', async () => {
    await saveCookieConsent(true)
    expect(readCookieConsent()).toMatchObject({ version: CONSENT_VERSION, optional: true })
    expect(Object.keys(localStorage)).toEqual([CONSENT_STORAGE_KEY])
  })

  it.each(['not json', '{"version":0,"optional":true,"decidedAt":"x"}', '{"version":1}'])(
    'ignores unusable stored value %s',
    (value) => {
      localStorage.setItem(CONSENT_STORAGE_KEY, value)
      expect(readCookieConsent()).toBeNull()
    },
  )

  it('still returns the choice when storage is blocked', async () => {
    const setItem = vi.fn(() => {
      throw new Error('blocked')
    })
    vi.stubGlobal('localStorage', { getItem: () => null, setItem })
    await expect(saveCookieConsent(false)).resolves.toMatchObject({ optional: false })
    expect(setItem).toHaveBeenCalled()
  })
})

describe('cookie notice and manager', () => {
  async function mountApp() {
    const wrapper = await mountSuspended(App, { route: '/' })
    await flushPromises()
    return wrapper
  }

  it('shows the notice once, then not again', async () => {
    const first = await mountApp()
    await first.get('[data-test="notice-ok"]').trigger('click')
    await flushPromises()
    expect(first.find('[data-test="notice"]').exists()).toBe(false)
    expect(readCookieConsent()?.optional).toBe(false)
    first.unmount()

    clearNuxtState()
    const second = await mountApp()
    expect(second.find('[data-test="notice"]').exists()).toBe(false)
    second.unmount()
  })

  it('opens from the footer and saves the choice', async () => {
    const wrapper = await mountApp()
    const dialog = wrapper.get('dialog').element as HTMLDialogElement
    expect(dialog.open).toBe(false)

    await wrapper.get('[data-test="manage-cookies"]').trigger('click')
    expect(dialog.open).toBe(true)
    await wrapper.get('[data-test="optional"]').setValue(true)
    await wrapper.get('[data-test="save"]').trigger('click')
    await flushPromises()

    expect(dialog.open).toBe(false)
    expect(readCookieConsent()?.optional).toBe(true)
    wrapper.unmount()
  })

  it('does not save when cancelled', async () => {
    const wrapper = await mountApp()
    await wrapper.get('[data-test="manage-cookies"]').trigger('click')
    await wrapper.get('[data-test="cancel"]').trigger('click')
    expect(readCookieConsent()).toBeNull()
    wrapper.unmount()
  })
})
