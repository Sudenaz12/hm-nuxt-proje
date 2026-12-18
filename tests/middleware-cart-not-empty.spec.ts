import { describe, it, expect, vi, beforeEach } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'

describe('middleware/cart-not-empty', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    vi.stubGlobal('defineNuxtRouteMiddleware', (fn: () => unknown) => fn)
    vi.stubGlobal('navigateTo', vi.fn((target: unknown) => target))
  })

  it('redirects to /sepet when cart is empty', async () => {
    const { default: cartMiddleware } = await import('~/middleware/cart-not-empty')
    const res = cartMiddleware({} as never, {} as never)
    expect(res).toBe('/sepet')
  })
})
