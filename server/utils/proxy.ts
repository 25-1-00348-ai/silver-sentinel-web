/**
 * Same-origin /api/* proxy to the back-end, so browsers never call it directly.
 * Kept free of Nuxt imports so it can be tested on its own.
 */
export const WEB_KEY_HEADER = 'x-silver-sentinel-web-proxy-key'
export const API_KEY_HEADER = 'x-silver-sentinel-api-proxy-key'
/** Vercel allows 10 s. */
const TIMEOUT_MS = 9000

const ID = '[0-9a-fA-F]{8}(?:-[0-9a-fA-F]{4}){3}-[0-9a-fA-F]{12}'
const ADMIN = '(?:bus-types|routes|stops|route-stops|schedules|fares|settings)'
const TABLE = '(?:account|bus_type|route|stop|route_stop|baseline_schedule|baseline_fare|report|report_response|current_value|moderation_item|favorite|audit_log|app_setting|analytics_daily)'

/** Only these reach the back-end. Reporting is Android only, so it is not listed. */
const ALLOWED: [methods: string, path: string][] = [
  ['GET', 'health|bus-types|routes|stops'],
  ['GET', `routes/${ID}/(?:stops|schedules|fares|live)`],
  ['GET PATCH', 'me'],
  ['POST', 'me/(?:consent|deletion)'],
  ['GET POST', 'me/favorites'],
  ['DELETE', `me/favorites/${ID}`],
  ['GET', 'moderation/(?:queue|contributors|audit-log|low-confidence)'],
  ['POST', `moderation/queue/${ID}/decision`],
  ['POST', `moderation/contributors/${ID}/(?:suspend|reinstate)`],
  ['GET', 'admin/(?:analytics|sync/full)'],
  ['GET POST', `sync/${TABLE}`],
  ['GET', `sync/${TABLE}/count`],
  ['GET POST', `admin/${ADMIN}`],
  ['POST', `admin/reports/${ID}/confirm-fare`],
]

export function isAllowed(method: string, pathname: string): boolean {
  return ALLOWED.some(([methods, path]) =>
    methods.split(' ').includes(method) && new RegExp(`^/api/(?:${path})$`).test(pathname))
}

const HOP_BY_HOP = ['connection', 'keep-alive', 'proxy-authenticate', 'proxy-authorization',
  'proxy-connection', 'te', 'trailer', 'transfer-encoding', 'upgrade']

function withoutHopByHop(source: Headers): Headers {
  const headers = new Headers(source)
  const named = (headers.get('connection') ?? '').split(',').map(name => name.trim()).filter(Boolean)
  for (const name of [...HOP_BY_HOP, ...named]) {
    try {
      headers.delete(name)
    }
    catch {
      // A malformed name in Connection cannot be a header, so there is nothing to drop.
    }
  }
  return headers
}

function requestHeaders(incoming: Headers, clientIp: string | undefined, webKey: string): Headers {
  const headers = withoutHopByHop(incoming)
  // The back-end needs no cookies; host and length are set by fetch.
  for (const name of ['origin', 'host', 'content-length', 'accept-encoding', 'cookie', 'apikey',
    'x-forwarded-for']) headers.delete(name)
  for (const name of [...headers.keys()]) {
    if (/proxy-key$/.test(name)) headers.delete(name)
  }
  if (clientIp) headers.set('x-forwarded-for', clientIp)
  if (webKey) headers.set(WEB_KEY_HEADER, webKey)
  return headers
}

function unavailable(): Response {
  return Response.json(
    { data: null, feedback: { opCode: 'UNAVAILABLE', message: 'Back-end unavailable.' } },
    { status: 502 },
  )
}

/** Constant-time comparison. */
function matches(actual: string, expected: string): boolean {
  let difference = actual.length ^ expected.length
  for (let i = 0; i < expected.length; i++) difference |= actual.charCodeAt(i) ^ expected.charCodeAt(i)
  return difference === 0
}

export interface ProxyConfig {
  apiBase: string
  webProxyKey: string
  apiProxyKey: string
  /** True on Vercel: an unset key then closes the proxy. */
  onVercel: boolean
}

export interface ProxyRequest {
  method: string
  /** Path and query, for example /api/routes?q=x */
  url: string
  headers: Headers
  body?: Uint8Array
  clientIp?: string
}

export async function proxyApi(
  request: ProxyRequest,
  config: ProxyConfig,
  send: typeof fetch = fetch,
): Promise<Response> {
  // Parsing against a dummy origin resolves any ../ before the allow-list sees it.
  const { pathname, search } = new URL(`http://local${request.url}`)
  if (!isAllowed(request.method, pathname)) {
    return new Response(null, { status: 302, headers: { location: '/' } })
  }
  if (!config.apiBase || (config.onVercel && !(config.webProxyKey && config.apiProxyKey))) {
    console.error('[proxy] The API base URL or a proxy key is not set.')
    return unavailable()
  }

  let response: Response
  let body: ArrayBuffer
  try {
    response = await send(config.apiBase.replace(/\/+$/, '') + pathname + search, {
      method: request.method,
      headers: requestHeaders(request.headers, request.clientIp, config.webProxyKey),
      body: request.body as BodyInit | undefined,
      redirect: 'manual',
      signal: AbortSignal.timeout(TIMEOUT_MS),
    })
    body = await response.arrayBuffer()
  }
  catch (error) {
    console.error('[proxy] The back-end could not be reached.', error)
    return unavailable()
  }

  if (config.apiProxyKey && !matches(response.headers.get(API_KEY_HEADER) ?? '', config.apiProxyKey)) {
    console.error(`[proxy] The response (status ${response.status}) lacked the API proxy key.`)
    return unavailable()
  }

  // Never let the key reach the browser. fetch has already decoded the body.
  const headers = withoutHopByHop(response.headers)
  for (const name of [API_KEY_HEADER, 'content-encoding', 'content-length', 'set-cookie']) {
    headers.delete(name)
  }
  for (const name of [...headers.keys()]) {
    if (name.startsWith('access-control-')) headers.delete(name)
  }
  const empty = [204, 205, 304].includes(response.status)
  return new Response(empty ? null : body, { status: response.status, headers })
}
