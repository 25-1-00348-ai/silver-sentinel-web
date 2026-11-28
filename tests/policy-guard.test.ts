// @vitest-environment node
// Fails when code or schema drifts from what the policies and design system say.
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join, relative, resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { referenceTables, serverRecords } from '../shared/data-inventory'

const root = process.cwd()
const specs = resolve(root, '../silver-sentinel-specs')

function files(dir: string): string[] {
  if (!existsSync(dir)) return []
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name)
    return entry.isDirectory() ? files(path) : [path]
  })
}

const sources = ['app', 'server', 'shared'].flatMap(dir => files(join(root, dir)))
const read = (path: string) => readFileSync(path, 'utf8')
const name = (path: string) => relative(root, path).replaceAll('\\', '/')

describe('policies stay current', () => {
  it('only the consent store touches browser storage', () => {
    const storageUse = /\b(localStorage|sessionStorage)\s*[.[]|\bindexedDB\b|\bcookieStore\b|document\.cookie|\b(useCookie|setCookie|useStorage)\s*[(<]/
    const users = sources.filter(path => storageUse.test(read(path))).map(name)
    expect(users, 'List new storage in shared/data-inventory.ts, then allow the file here')
      .toEqual(['app/utils/cookieConsentStore.ts'])
  })

  it('loads nothing from another origin', () => {
    const remote = /(src=["']|<link[^>]+href=["']|@import\s+(url\()?["']?|url\(["']?)https?:\/\//
    expect(sources.filter(path => remote.test(read(path))).map(name)).toEqual([])
  })

  // Runs when the specs repo is checked out beside this one.
  it.skipIf(!existsSync(specs))('accounts for every table in the schema', () => {
    const migrations = files(join(specs, 'Development/migration')).filter(path => path.endsWith('.sql'))
    const tables = migrations.flatMap(path =>
      [...read(path).matchAll(/CREATE TABLE (?:IF NOT EXISTS )?(?:public\.)?(\w+)/gi)].map(match => match[1]!))
    expect(tables.length).toBeGreaterThan(0)
    const known = new Set([...referenceTables, ...serverRecords.flatMap(record => record.tables)])
    expect(tables.filter(table => !known.has(table))).toEqual([])
  })
})

describe('design tokens', () => {
  const tokens = join(root, 'app/assets/css/tokens.css')

  it('are the only place with raw colors', () => {
    const color = /#[0-9a-f]{3,8}\b|\b(rgb|rgba|hsl|hsla|oklch)\(/i
    const offenders = sources
      .filter(path => /\.(vue|css)$/.test(path) && path !== tokens && color.test(read(path)))
      .map(name)
    expect(offenders).toEqual([])
  })

  it('keep readable contrast in light and dark', () => {
    const luminance = (hex: string) => {
      const [r, g, b] = [1, 3, 5].map((at) => {
        const channel = parseInt(hex.slice(at, at + 2), 16) / 255
        return channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
      })
      return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!
    }
    const contrast = (a: string, b: string) => {
      const [high, low] = [luminance(a), luminance(b)].sort((x, y) => y - x)
      return (high! + 0.05) / (low! + 0.05)
    }
    const [light, dark] = read(tokens).split('@media (prefers-color-scheme: dark)')
    const pairs = [
      ['text', 'bg'],
      ['text', 'surface'],
      ['text-muted', 'bg'],
      ['text-muted', 'surface'],
      ['brand', 'bg'],
      ['brand', 'surface'],
      ['on-brand', 'brand'],
      ['on-brand', 'brand-strong'],
    ]
    for (const theme of [light!, dark!]) {
      const value = (token: string) => theme.match(new RegExp(`--color-${token}: (#[0-9a-f]{6});`))![1]!
      for (const [front, back] of pairs) {
        expect(contrast(value(front!), value(back!)), `${front} on ${back}`).toBeGreaterThanOrEqual(4.5)
      }
    }
  })

  const doc = join(specs, 'Design/UI/UX/design-system.md')

  it.skipIf(!existsSync(specs))('match the design system document', () => {
    const text = read(doc)
    const declared = [...read(tokens).matchAll(/^\s*(--[\w-]+):/gm)].map(match => match[1]!)
    expect([...new Set(declared)].filter(token => !text.includes(`\`${token}\``))).toEqual([])
    for (const [, token, hex] of read(tokens).matchAll(/(--color-[\w-]+): (#[0-9a-f]{6});/g)) {
      expect(text, `${token} ${hex}`).toMatch(new RegExp(`\`${token}\`[^\\n]*${hex}`))
    }
  })
})
