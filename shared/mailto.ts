import type { Site } from './site'

export function deletionMailto(site: Pick<Site, 'name' | 'contactEmail'>): string {
  const subject = `Delete my ${site.name} account and data`
  const body = [
    `Please delete my ${site.name} account and the data linked to it.`,
    '',
    'Google account email I sign in with: ',
    '',
    'I am sending this from that email address.',
  ].join('\r\n')
  return `mailto:${encodeURI(site.contactEmail)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
