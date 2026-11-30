import { missingSiteValues, site } from './shared/site'

// Never publish legal pages that still carry unfilled <PLACEHOLDERS>.
const missing = missingSiteValues(site)
if (missing.length > 0) {
  const message = `Fill these values in shared/site.ts: ${missing.join(', ')}`
  if (process.env.VERCEL_ENV === 'production') throw new Error(message)
  console.warn(`[site] ${message}`)
}

export default defineNuxtConfig({
  compatibilityDate: '2026-11-28',
  // Private: server only, never under `public`. Read at build time, so redeploy after changing one.
  runtimeConfig: {
    apiBase: process.env.SILVER_SENTINEL_API_BASE ?? '',
    webProxyKey: process.env.SILVER_SENTINEL_WEB_PROXY_KEY ?? '',
    apiProxyKey: process.env.SILVER_SENTINEL_API_PROXY_KEY ?? '',
  },
  telemetry: false,
  devtools: { enabled: false },
  css: ['~/assets/css/tokens.css', '~/assets/css/base.css'],
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      meta: [{ name: 'viewport', content: 'width=device-width, initial-scale=1' }],
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/icon.svg' }],
    },
  },
  // Static pages are built once and served from the CDN, with no server function.
  routeRules: {
    '/': { prerender: true },
    '/privacy': { prerender: true },
    '/terms': { prerender: true },
    '/cookies': { prerender: true },
    '/data-deletion': { prerender: true },
  },
  nitro: {
    // Vercel Hobby: keep anything that does run on the server within 10 s.
    vercel: { functions: { maxDuration: 10 } },
  },
})
