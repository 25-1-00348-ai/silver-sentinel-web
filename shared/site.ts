/** Product identity used by every page. Replace each <PLACEHOLDER> before release. */
export const site = {
  name: 'Dasaka',
  operator: 'Dasaka',
  url: 'https://silver-sentinel-web.vercel.app',
  description: 'Dasaka is a crowdsourced bus app that helps commuters find routes and plan their rides.',
  contactEmail: 'teamdasaka@gmail.com',
  effectiveDate: 'November 30, 2026',
  copyrightYear: 2026,
}

export type Site = typeof site

export function missingSiteValues(values: Site): string[] {
  return Object.entries(values)
    .filter(([, value]) => /^<.*>$/.test(String(value)))
    .map(([key]) => key)
}
