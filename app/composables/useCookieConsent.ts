export function useCookieConsent() {
  const consent = useState<CookieConsent | null>('cookie-consent', () => null)
  // False during prerender, so the notice is never baked into the HTML.
  const loaded = useState('cookie-consent-loaded', () => false)
  const managerOpen = useState('cookie-manager-open', () => false)

  function load() {
    // Keep a choice made this visit even if the browser could not store it.
    consent.value = readCookieConsent() ?? consent.value
    loaded.value = true
  }

  async function save(optional: boolean) {
    consent.value = await saveCookieConsent(optional)
    managerOpen.value = false
  }

  return { consent, loaded, managerOpen, load, save }
}
