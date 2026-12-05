# Dasaka web

Nuxt 4 on Node.js 24 LTS, Yarn through Corepack, deployed to Vercel (Hobby).

## Commands

`corepack enable`, then `yarn install`, `yarn dev`, `yarn test`, `yarn typecheck`, `yarn build`.

## Keep the policies current

The Privacy, Terms, Cookie and Data Deletion pages must match what the product does. In the **same
change** as any of the following, update the pages and `shared/data-inventory.ts`:

| Change | Update |
|---|---|
| Browser storage or a cookie is added, renamed or removed (including by a dependency or a framework upgrade) | `browserStorage`; bump `CONSENT_VERSION` if people must see the notice again |
| Optional storage or analytics is added | Also gate it on the saved choice (`optional`) before it runs, and revise the notice and popup text |
| A table or column holding rider data changes | `serverRecords`, Privacy, Data Deletion |
| A third-party service, SDK, font or host is added or removed | `thirdParties`, Privacy, Cookies |
| Sign-in, location use, retention, reporting limits or moderation rules change | Privacy, Terms, Data Deletion |

**After every major milestone or scope change**, also review all four pages in full and make their
statements and claims match the actual behavior and operations of the application, even if no row
above applies. This includes replacing "will" once a feature is built.

When the text changes, set `effectiveDate` in `shared/site.ts` to the date it takes effect.

- State only what the code does or the specs require. Say "will" for anything not built yet.
- After upgrading Nuxt or Vue Router, search `.output/public/_nuxt/` for `localStorage`,
  `sessionStorage`, `indexedDB` and `document.cookie`, because the tests do not scan dependencies.
- `yarn test` catches new storage calls in our code and new tables in the specs migrations. It cannot
  catch new columns, third parties or changed rules. The table check is skipped when
  `../silver-sentinel-specs` is not checked out.

## Design

Tokens live only in `app/assets/css/tokens.css`. See
`../silver-sentinel-specs/Design/UI/UX/design-system.md`.

## Vercel

Prerender static pages (`routeRules` in `nuxt.config.ts`). Server functions are capped at 10 s, so
keep server routes light. A production build fails while `shared/site.ts` has `<PLACEHOLDERS>`.

## API proxy

Browsers call only same-origin `/api/*`; `server/api/[...path].ts` forwards to the back-end.
Add every new path and method to the allow-list in `server/utils/proxy.ts`, or it redirects to `/`.
`SILVER_SENTINEL_API_BASE` and the two `SILVER_SENTINEL_*_PROXY_KEY` values are private
`runtimeConfig` only (see `.env.example`). Never put them under `public` or in browser code.

## Addresses and sharing tags

The site is https://silver-sentinel-web.vercel.app and the back-end is
https://silver-sentinel-api.vercel.app. Set the first in `shared/site.ts` (canonical and Open Graph
URLs) and the second only through `SILVER_SENTINEL_API_BASE`. `shared/seo.ts` builds the tags;
`public/og-image.png` and `public/logo.png` are placeholders drawn from `icon.svg`.
