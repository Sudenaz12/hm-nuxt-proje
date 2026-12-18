import { describe, it, expect, beforeEach } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useUiStore } from '~/stores/useUiStore'

describe('useUiStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('opens quick view and closes overlays', () => {
    const store = useUiStore()
    store.openQuickView(42)
    expect(store.quickViewProductId).toBe(42)

    store.closeOverlays()
    expect(store.quickViewProductId).toBeNull()
  })
})
