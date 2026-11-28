/** Product identity used by every page. Replace each <PLACEHOLDER> before release. */
export const site = {
  name: 'Dasaka',
  operator: 'Dasaka',
  url: '<APP_URL>',
  contactEmail: '<CONTACT_EMAIL>',
  effectiveDate: '<DATE>',
  copyrightYear: 2026,
}

export type Site = typeof site

export function missingSiteValues(values: Site): string[] {
  return Object.entries(values)
    .filter(([, value]) => /^<.*>$/.test(String(value)))
    .map(([key]) => key)
}
