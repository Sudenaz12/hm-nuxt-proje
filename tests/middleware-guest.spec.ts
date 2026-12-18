import { describe, it, expect, vi, beforeEach } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useUserStore } from '~/stores/useUserStore'

describe('middleware/guest', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    vi.stubGlobal('defineNuxtRouteMiddleware', (fn: () => unknown) => fn)
    vi.stubGlobal('navigateTo', vi.fn((target: unknown) => target))
  })

  it('redirects authenticated users to /hesabim', async () => {
    const userStore = useUserStore()
    userStore.login('member@hm.com')

    const { default: guestMiddleware } = await import('~/middleware/guest')
    const res = guestMiddleware({} as never, {} as never)
    expect(res).toBe('/hesabim')
  })
})
