# silver-sentinel-web handoff

**As of:** 2026-12-08, `main` `3755fac`. Commands and rules are in `AGENTS.md`; this file records
state and risk. The cross-repository audit is in `../silver-sentinel-specs/Development/handoff/`.

## State

- Built: home page, Privacy, Terms, Cookies and Data Deletion pages, cookie choice, Open Graph
  tags, and the `/api/*` proxy.
- Not built: route browsing, live information, sign-in, moderation and administration screens
  (F-13).
- Tests: 57 passed; typecheck passed.
- Deployed at `https://silver-sentinel-web.vercel.app`: `/api/health` is OK through the proxy.

## Do first

1. **F-18:** the policies still call the database "planned" and the server future. Review all four
   pages and `shared/data-inventory.ts`, then update `effectiveDate`.
2. **F-07:** decide how a moderator removes an unqueued report; the proxy blocks flagging.

## Contracts

| Item | Where |
|---|---|
| Allowed methods and paths | `server/utils/proxy.ts` |
| Table names for sync | `TABLE` in the same file; must match the API registry |
| Environment variables | `.env.example`: `SILVER_SENTINEL_API_BASE`, the two proxy keys. Vercel sets `VERCEL_ENV`; on Vercel a missing key closes the proxy |
| Design tokens | `app/assets/css/tokens.css`, mirrored in the design system and Android `Theme.kt` |

## Effects of the Android milestones

Update the policies and data inventory in the same change when Android adds on-device storage,
location permission, Google Sign-In or any other SDK or host.

## Traps

- Tests check new tables, not new columns, third parties or changed rules.
- A path missing from the allow-list redirects to `/` instead of failing loudly.
