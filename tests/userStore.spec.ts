import { describe, it, expect, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useUserStore } from '../stores/useUserStore'
import { useFavorites } from '../composables/useFavorites'
import { useCatalogStore } from '../stores/useCatalogStore'
import type { Product } from '../types'

const sampleProducts: Product[] = [
  {
    id: 501,
    d: 'kadin',
    name: 'Oversize Triko Kazak',
    type: 'kazak-hirka',
    shape: 'top',
    price: 1199,
    colors: [{ n: 'Bej', h: '#d9cfc1' }]
  },
  {
    id: 502,
    d: 'erkek',
    name: 'Slim Fit Jean',
    type: 'jean',
    shape: 'pants',
    price: 1499,
    colors: [{ n: 'Lacivert', h: '#1d2d44' }]
  }
]

describe('useUserStore & useFavorites', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('favori ekleme ve çıkarma işlemlerini doğru yönetir', () => {
    const catalogStore = useCatalogStore()
    catalogStore.setProducts(sampleProducts)

    const userStore = useUserStore()
    const { favoriteIds, favoriteProducts, favoriteCount, isFavorite, toggleFavorite } = useFavorites()

    expect(favoriteCount.value).toBe(0)
    expect(isFavorite(501)).toBe(false)

    toggleFavorite(501)
    expect(favoriteCount.value).toBe(1)
    expect(isFavorite(501)).toBe(true)
    expect(favoriteIds.value).toEqual([501])
    expect(favoriteProducts.value.map((p) => p.id)).toEqual([501])

    userStore.toggleFav(502)
    expect(favoriteCount.value).toBe(2)

    toggleFavorite(501)
    expect(favoriteCount.value).toBe(1)
    expect(isFavorite(501)).toBe(false)
    expect(favoriteProducts.value.map((p) => p.id)).toEqual([502])
  })
})
