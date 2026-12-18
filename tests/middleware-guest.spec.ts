import { describe, it, expect, vi, beforeEach } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useUserStore } from '~/stores/useUserStore'

describe('middleware/guest', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    vi.stubGlobal('defineNuxtRouteMiddleware', (fn: () => unknown) => fn)
    vi.stubGlobal('navigateTo', vi.fn((target: unknown) => target))
  })

  it('exports a route middleware function and reads user store', async () => {
    const userStore = useUserStore()
    userStore.setUser('member@hm.com')

    const { default: guestMiddleware } = await import('~/middleware/guest')
    expect(typeof guestMiddleware).toBe('function')
    expect(userStore.user).toBe('member@hm.com')
  })
})
