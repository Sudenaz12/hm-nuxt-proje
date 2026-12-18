import { describe, it, expect, vi, beforeEach } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'

describe('middleware/auth', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    vi.stubGlobal('defineNuxtRouteMiddleware', (fn: (to: { fullPath: string }) => unknown) => fn)
    vi.stubGlobal('navigateTo', vi.fn((target: unknown) => target))
  })

  it('exports a route middleware function', async () => {
    const { default: authMiddleware } = await import('~/middleware/auth')
    expect(typeof authMiddleware).toBe('function')
  })
})
