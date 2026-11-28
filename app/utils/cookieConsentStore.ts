import { CONSENT_STORAGE_KEY } from '../../shared/data-inventory'

/** Bump when the storage list changes in a way people must see again. */
export const CONSENT_VERSION = 1

export interface CookieConsent {
  version: number
  /** Necessary storage is always on, so only the optional choice is recorded. */
  optional: boolean
  decidedAt: string
}

export function readCookieConsent(): CookieConsent | null {
  try {
    const value = JSON.parse(localStorage.getItem(CONSENT_STORAGE_KEY) ?? 'null')
    const valid = value?.version === CONSENT_VERSION
      && typeof value.optional === 'boolean'
      && typeof value.decidedAt === 'string'
    return valid ? value : null
  }
  catch {
    return null
  }
}

/**
 * The only place a choice is saved. It is async so that it can later also send
 * the record to the API for a `cookie_consent` table without changing callers.
 */
export async function saveCookieConsent(optional: boolean): Promise<CookieConsent> {
  const consent: CookieConsent = {
    version: CONSENT_VERSION,
    optional,
    decidedAt: new Date().toISOString(),
  }
  try {
    localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(consent))
  }
  catch {
    // Storage is blocked: the choice lasts for this visit only.
  }
  return consent
}
