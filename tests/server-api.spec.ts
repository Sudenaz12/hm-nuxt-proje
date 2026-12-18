import { describe, it, expect } from 'vitest'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

describe('server-api data & endpoints', () => {
  it('loads 1000+ products and campaigns for local API', () => {
    const products = JSON.parse(readFileSync(resolve(process.cwd(), 'server/data/products.json'), 'utf8'))
    const campaigns = JSON.parse(readFileSync(resolve(process.cwd(), 'server/data/campaigns.json'), 'utf8'))
    expect(Array.isArray(products)).toBe(true)
    expect(products.length).toBeGreaterThan(1000)
    expect(Object.keys(campaigns).length).toBeGreaterThanOrEqual(10)
  })
})
