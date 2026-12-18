import { describe, it, expect, beforeEach } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useFavoritesStore } from '~/stores/useFavoritesStore'

describe('useFavoritesStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('adds, toggles, and removes favorite products', () => {
    const store = useFavoritesStore()
    expect(store.count).toBe(0)

    expect(store.toggleFavorite(101, 0)).toBe(true)
    expect(store.isFavorite(101)).toBe(true)
    expect(store.count).toBe(1)

    expect(store.toggleFavorite(101, 0)).toBe(false)
    expect(store.isFavorite(101)).toBe(false)
    expect(store.count).toBe(0)
  })
})
