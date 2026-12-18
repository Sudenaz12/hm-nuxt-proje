import { describe, it, expect, beforeEach } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useCartStore } from '~/stores/useCartStore'

describe('useCartStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('adds, updates quantity, and clears cart items', () => {
    const store = useCartStore()
    store.addToCart(1, 0, 'M', 299.9)
    expect(store.cartCount).toBe(1)

    store.changeQty(0, 2)
    expect(store.cartCount).toBe(3)

    store.clearCart()
    expect(store.cartCount).toBe(0)
  })
})
