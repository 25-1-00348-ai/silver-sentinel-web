// @vitest-environment node
import { describe, expect, it, vi } from 'vitest'
import type { ProxyConfig, ProxyRequest } from '../server/utils/proxy'
import { API_KEY_HEADER, proxyApi, WEB_KEY_HEADER } from '../server/utils/proxy'

const config: ProxyConfig = {
  apiBase: 'https://api.example/',
  webProxyKey: 'web-key',
  apiProxyKey: 'api-key',
  onVercel: true,
}

const ask = (changes: Partial<ProxyRequest> = {}): ProxyRequest =>
  ({ method: 'GET', url: '/api/routes?q=ormoc', headers: new Headers(), ...changes })

function backend(key: string | null = 'api-key', status = 200) {
  return vi.fn<typeof fetch>(async () => new Response('{"data":1}', {
    status,
    headers: key === null ? {} : { [API_KEY_HEADER]: key },
  }))
}

async function expectUnavailable(response: Response) {
  expect(response.status).toBe(502)
  expect(await response.json()).toEqual(
    { data: null, feedback: { opCode: 'UNAVAILABLE', message: 'Back-end unavailable.' } })
}

describe('API proxy', () => {
  it('forwards an allowed call with the right key and hides the API key', async () => {
    const send = backend()
    const response = await proxyApi(ask({
      clientIp: '203.0.113.7',
      headers: new Headers({
        'origin': 'https://web.example',
        'connection': 'keep-alive, x-private',
        'x-private': '1',
        'authorization': 'Bearer token',
        'x-forwarded-for': '10.0.0.1',
        [WEB_KEY_HEADER]: 'forged',
        [API_KEY_HEADER]: 'forged',
      }),
    }), config, send)

    expect(response.status).toBe(200)
    expect(await response.json()).toEqual({ data: 1 })
    expect(response.headers.get(API_KEY_HEADER)).toBeNull()

    const [url, init] = send.mock.calls[0]!
    expect(url).toBe('https://api.example/api/routes?q=ormoc')
    expect(Object.fromEntries(init!.headers as Headers)).toEqual({
      'authorization': 'Bearer token',
      'x-forwarded-for': '203.0.113.7',
      [WEB_KEY_HEADER]: 'web-key',
    })
  })

  it.each([
    ['GET', '/api/moderation/low-confidence'],
    ['GET', '/api/admin/sync/full?cursor=abc'],
    ['GET', '/api/sync/stop?since=2026-01-01T00%3A00%3A00Z'],
    ['GET', '/api/sync/favorite/count'],
    ['POST', '/api/sync/favorite'],
  ])('forwards %s %s', async (method, url) => {
    const send = backend()
    expect((await proxyApi(ask({ method, url }), config, send)).status).toBe(200)
    expect(send).toHaveBeenCalledOnce()
  })

  it.each([null, '', 'wrong'])('withholds a response whose API key is %j', async (key) => {
    await expectUnavailable(await proxyApi(ask(), config, backend(key)))
  })

  it.each([{ webProxyKey: '' }, { apiProxyKey: '' }, { apiBase: '' }])(
    'is closed on Vercel when %j', async (missing) => {
      const send = backend()
      await expectUnavailable(await proxyApi(ask(), { ...config, ...missing }, send))
      expect(send).not.toHaveBeenCalled()
    })

  it('is open locally without keys', async () => {
    const local = { ...config, webProxyKey: '', apiProxyKey: '', onVercel: false }
    expect((await proxyApi(ask(), local, backend(null))).status).toBe(200)
  })

  it('passes a back-end refusal through unchanged', async () => {
    expect((await proxyApi(ask(), config, backend('api-key', 403))).status).toBe(403)
  })

  it('reports an unreachable back-end', async () => {
    const send = vi.fn<typeof fetch>(async () => {
      throw new TypeError('fetch failed')
    })
    await expectUnavailable(await proxyApi(ask(), config, send))
  })

  it.each([
    ['POST', '/api/reports'],
    ['GET', '/api/cron/retention'],
    ['DELETE', '/api/routes'],
    ['GET', '/api/admin/accounts'],
    ['GET', '/api/routes/../cron/retention'],
    ['GET', '/api/routes/%2e%2e/cron/retention'],
    ['OPTIONS', '/api/health'],
    ['GET', '/api/sync/schema_version'],
    ['DELETE', '/api/sync/stop'],
  ])('redirects %s %s home without calling the back-end', async (method, url) => {
    const send = backend()
    const response = await proxyApi(ask({ method, url }), config, send)
    expect(response.status).toBe(302)
    expect(response.headers.get('location')).toBe('/')
    expect(send).not.toHaveBeenCalled()
  })
})
