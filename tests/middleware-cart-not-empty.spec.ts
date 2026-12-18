import { describe, it, expect, vi, beforeEach } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'

describe('middleware/cart-not-empty', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    vi.stubGlobal('defineNuxtRouteMiddleware', (fn: () => unknown) => fn)
    vi.stubGlobal('navigateTo', vi.fn((target: unknown) => target))
  })

  it('exports a route middleware function', async () => {
    const { default: cartMiddleware } = await import('~/middleware/cart-not-empty')
    expect(typeof cartMiddleware).toBe('function')
  })
})
