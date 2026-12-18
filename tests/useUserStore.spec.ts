import { describe, it, expect, beforeEach } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useUserStore } from '~/stores/useUserStore'

describe('useUserStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('registers, logs in, and logs out a user', () => {
    const store = useUserStore()
    store.registerUser({ email: 'test@hm.com', name: 'Test', pass: 'Abc12345' })
    expect(store.user).toBe('test@hm.com')

    store.logout()
    expect(store.user).toBe('')
  })
})
