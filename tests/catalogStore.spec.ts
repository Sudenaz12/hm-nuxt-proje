import { describe, it, expect, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useCatalogStore } from '../stores/useCatalogStore'
import type { Product } from '../types'

const sampleProducts: Product[] = [
  {
    id: 1,
    d: 'kadin',
    name: 'Kırmızı Kazak',
    type: 'kazak-hirka',
    shape: 'top',
    price: 800,
    colors: [{ n: 'Kırmızı', h: '#b3202a' }]
  },
  {
    id: 2,
    d: 'kadin',
    name: 'Siyah Pantolon',
    type: 'pantolon',
    shape: 'pants',
    price: 1500,
    colors: [{ n: 'Siyah', h: '#111111' }]
  },
  {
    id: 3,
    d: 'erkek',
    name: 'Erkek Gömlek',
    type: 'gomlek',
    shape: 'top',
    price: 900,
    colors: [{ n: 'Mavi', h: '#4a6b8f' }]
  }
]

describe('useCatalogStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('departmana ve kategoriye göre ürünleri filtreler', () => {
    const store = useCatalogStore()
    store.setProducts(sampleProducts)
    expect(store.listing.length).toBe(2)

    store.browse({ dept: 'kadin', f: 'pantolon', t: 'Pantolon' })
    expect(store.listing.length).toBe(1)
    expect(store.listing[0].id).toBe(2)
  })

  it('fiyat ve renk filtresini uygular ve sıfırlar', () => {
    const store = useCatalogStore()
    store.setProducts(sampleProducts)
    store.fl.colors = ['Kırmızı']
    expect(store.listing.length).toBe(1)
    expect(store.listing[0].name).toBe('Kırmızı Kazak')

    store.resetFilters()
    expect(store.listing.length).toBe(2)
  })

  it('kategori anahtarını ürün alt kategori adıyla eşleştirir', () => {
    const store = useCatalogStore()
    store.setProducts([
      ...sampleProducts,
      {
        id: 4,
        d: 'erkek',
        name: 'Chelsea Bot',
        type: 'bot',
        sub: 'Chelsea Bot',
        shape: 'shoe',
        price: 2500,
        colors: [{ n: 'Siyah', h: '#111111' }]
      },
      {
        id: 5,
        d: 'erkek',
        name: 'Önü Kapalı Terlik',
        type: 'terlik',
        sub: 'Önü Kapalı Terlik',
        shape: 'shoe',
        price: 1200,
        colors: [{ n: 'Kahverengi', h: '#6b4f3a' }]
      }
    ])

    store.browse({ dept: 'erkek', f: 'chelsea-bot' })
    expect(store.listing.map((product) => product.name)).toEqual(['Chelsea Bot'])

    store.browse({ dept: 'erkek', f: 'onu-kapali-terlik' })
    expect(store.listing.map((product) => product.name)).toEqual(['Önü Kapalı Terlik'])
  })
})
