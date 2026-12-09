/**
 * Single source for what the policies disclose. Change this in the same commit as
 * any change to browser storage, the database schema or a third-party service.
 * Server records follow silver-sentinel-specs/Development/migration/v1.0.0.sql
 * and its forward migrations;
 * retention and thresholds follow Analysis/business-logic-v1.1.md.
 */

export const CONSENT_STORAGE_KEY = 'dasaka.cookie-consent'

export interface StorageEntry {
  key: string
  type: 'localStorage' | 'sessionStorage' | 'cookie'
  setBy: string
  purpose: string
  lifetime: string
}

export const browserStorage: StorageEntry[] = [
  {
    key: CONSENT_STORAGE_KEY,
    type: 'localStorage',
    setBy: 'This site',
    purpose: 'Remembers your cookie choice: whether optional storage is allowed, when you chose and the notice version.',
    lifetime: 'Until you clear this site’s data.',
  },
  {
    key: 'nuxt:reload',
    type: 'sessionStorage',
    setBy: 'Nuxt, the web framework',
    purpose: 'Written only when a page must be fully reloaded, because part of it failed to load or the site was updated. Holds the page path and an expiry time, to stop reload loops.',
    lifetime: 'Until you close the tab.',
  },
  {
    key: 'nuxt:reload:state',
    type: 'sessionStorage',
    setBy: 'Nuxt, the web framework',
    purpose: 'Written during the same kind of reload, to carry the page’s temporary state across it.',
    lifetime: 'Until you close the tab.',
  },
  {
    key: 'vue-router:scroll',
    type: 'sessionStorage',
    setBy: 'Vue Router, part of the web framework',
    purpose: 'Remembers scroll positions on the pages you visit, so going back or reloading returns you to the same place.',
    lifetime: 'Until you close the tab.',
  },
]

export interface ServerRecord {
  title: string
  tables: string[]
  items: string
  retention: string
}

const NOT_DECIDED = 'No period has been set yet.'

export const serverRecords: ServerRecord[] = [
  {
    title: 'Your account (only if you sign in)',
    tables: ['account'],
    items: 'Google account identifier, email address, display name, role, account status, suspension reason and time, trust weight, count of your confirmed reports, language, when you accepted the privacy notice and which version, when you asked for deletion, and record identifiers and timestamps.',
    retention: 'Deleted within 30 days of a deletion request.',
  },
  {
    title: 'Reports you submit',
    tables: ['report'],
    items: 'Report type, route, stop, bus type, arrival or occupancy value or fare (origin, destination, amount, regular or discounted class), your internal account identifier, whether your location was verified, your trust weight at that time, whether the report is published or hidden, when it was hidden, the time the server received it, and record identifiers and timestamps.',
    retention: 'Raw reports are deleted after 90 days.',
  },
  {
    title: 'Confirmations, disputes and flags',
    tables: ['report_response'],
    items: 'Which report you responded to, whether you confirmed, disputed or flagged it, your internal account identifier, your trust weight and timestamps.',
    retention: NOT_DECIDED,
  },
  {
    title: 'Saved favorites',
    tables: ['favorite'],
    items: 'Your internal account identifier, the route or stop you saved and timestamps.',
    retention: NOT_DECIDED,
  },
  {
    title: 'Moderation',
    tables: ['moderation_item'],
    items: 'Which report is under review, why, the decision, which moderator decided and when, and when the review is due.',
    retention: NOT_DECIDED,
  },
  {
    title: 'Audit log of moderator and administrator actions',
    tables: ['audit_log'],
    items: 'Who acted, their role, the action, the affected record, details of the change without personal data, and the time.',
    retention: 'Kept for 1 year.',
  },
  {
    title: 'Current values and statistics',
    tables: ['current_value', 'analytics_daily'],
    items: 'The latest arrival, occupancy and fare value per route with its confidence and a link to the report it came from, and daily counts and rates such as active users and reports per route. Statistics are shown only when backed by 5 or more reports.',
    retention: 'Statistics are kept after raw reports are deleted. No period has been set for current values.',
  },
]

/** Tables that hold transit data and settings, not information about riders. */
export const referenceTables = [
  'schema_version',
  'bus_type',
  'route',
  'stop',
  'route_stop',
  'baseline_schedule',
  'baseline_fare',
  'app_setting',
]

export interface ThirdParty {
  name: string
  role: string
  data: string
  status: string
  policy: string
}

export const thirdParties: ThirdParty[] = [
  {
    name: 'Vercel',
    role: 'Hosts this website and the Dasaka server.',
    data: 'It receives your IP address, browser details and the pages you request in order to serve the site and run the server, and keeps server logs.',
    status: 'Used whenever you visit the published site.',
    policy: 'https://vercel.com/legal/privacy-policy',
  },
  {
    name: 'Supabase',
    role: 'Provides the PostgreSQL database used by the Dasaka server.',
    data: 'Stores the server records listed in this Privacy Policy.',
    status: 'Used by the live API; database access is server-side.',
    policy: 'https://supabase.com/privacy',
  },
  {
    name: 'Google',
    role: 'Provides identity verification for Google Sign-In.',
    data: 'If sign-in is enabled in an app, the API verifies a Google ID token and stores your Google account identifier, verified email address and display name.',
    status: 'Google Sign-In is not currently available through the website or Android app.',
    policy: 'https://policies.google.com/privacy',
  },
]
