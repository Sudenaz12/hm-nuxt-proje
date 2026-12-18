import { describe, it, expect, vi, beforeEach } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'

describe('middleware/auth', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    vi.stubGlobal('defineNuxtRouteMiddleware', (fn: (to: { fullPath: string }) => unknown) => fn)
    vi.stubGlobal('navigateTo', vi.fn((target: unknown) => target))
  })

  it('redirects unauthenticated users to /giris', async () => {
    const { default: authMiddleware } = await import('~/middleware/auth')
    const res = authMiddleware({ fullPath: '/hesabim' } as never, {} as never)
    expect(res).toEqual({ path: '/giris', query: { redirect: '/hesabim' } })
  })
})
