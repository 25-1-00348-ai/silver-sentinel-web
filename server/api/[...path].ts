import { proxyApi } from '../utils/proxy'

/** The only server route for /api/*: it forwards allowed calls to the back-end. */
export default defineEventHandler(async (event) => {
  const { apiBase, webProxyKey, apiProxyKey } = useRuntimeConfig(event)
  const method = event.method
  const body = method === 'GET' || method === 'HEAD' ? undefined : await readRawBody(event, false)

  return proxyApi(
    {
      method,
      url: event.path,
      headers: new Headers(getRequestHeaders(event) as Record<string, string>),
      body: body ?? undefined,
      // Vercel overwrites X-Forwarded-For, so clients cannot choose this value.
      clientIp: getRequestIP(event, { xForwardedFor: true }),
    },
    { apiBase, webProxyKey, apiProxyKey, onVercel: Boolean(process.env.VERCEL_ENV) },
  )
})
