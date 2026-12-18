import { describe, it, expect, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useCartStore } from '../stores/useCartStore'
import type { Product } from '../types'

const mockProducts: Product[] = [
  {
    id: 101,
    d: 'kadin',
    name: 'Triko Kazak',
    type: 'kazak-hirka',
    shape: 'top',
    price: 1000,
    colors: [{ n: 'Kırmızı', h: '#b3202a' }]
  }
]

describe('useCartStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('sepete ürün ekler ve miktarı günceller', () => {
    const store = useCartStore()
    store.addToCart(101, 0, 'M')
    expect(store.cartCount).toBe(1)

    store.addToCart(101, 0, 'M')
    expect(store.cartCount).toBe(2)

    store.changeQty(0, -1)
    expect(store.cartCount).toBe(1)

    store.changeQty(0, -1)
    expect(store.cartCount).toBe(0)
  })

  it('sepet toplamı ve HM10 promosyon indirimini doğru hesaplar', () => {
    const store = useCartStore()
    store.addToCart(101, 0, 'S')
    const total = store.cartTotalFor(mockProducts)
    expect(total).toBe(1000)

    store.setPromoCode('HM10')
    expect(store.cartDiscountFor(total)).toBe(100)
  })
})
