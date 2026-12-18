import { describe, it, expect, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useCatalogStore } from '../stores/useCatalogStore'
import { useProducts } from '../composables/useProducts'
import { useCategories } from '../composables/useCategories'
import { useCart } from '../composables/useCart'
import type { Product } from '../types'

const multiVariantProduct: Product = {
  id: 8001,
  d: 'kadin',
  name: 'Çift Renkli Triko Hırka',
  type: 'kazak-hirka',
  shape: 'top',
  price: 1299,
  colors: [
    { n: 'Siyah', h: '#111111' },
    { n: 'Bordo', h: '#7a1c24' }
  ],
  photos: {
    0: ['https://image.hm.com/assets/hm/black-front.jpg', 'https://image.hm.com/assets/hm/black-back.jpg'],
    1: ['https://image.hm.com/assets/hm/bordo-front.jpg', 'https://image.hm.com/assets/hm/bordo-back.jpg']
  },
  sizes: ['S', 'M', 'L'],
  stock: { S: 2, M: 0, L: 1 }
}

describe('Composables (useProducts, useCategories, useCart)', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('renk ve görsel ilişkilerini birbirine karıştırmadan korur', () => {
    const catalogStore = useCatalogStore()
    catalogStore.setProducts([multiVariantProduct])

    const { getProductColors, getColorImages, getProductVariants, isVariantAvailable } = useProducts()

    const colors = getProductColors(multiVariantProduct)
    expect(colors.length).toBe(2)
    expect(colors[0].n).toBe('Siyah')
    expect(colors[1].n).toBe('Bordo')

    const blackImgs = getColorImages(multiVariantProduct, 0)
    const bordoImgs = getColorImages(multiVariantProduct, 1)
    expect(blackImgs[0].url).toBe('https://image.hm.com/assets/hm/black-front.jpg')
    expect(bordoImgs[0].url).toBe('https://image.hm.com/assets/hm/bordo-front.jpg')
    expect(blackImgs[0].url).not.toBe(bordoImgs[0].url)

    const variants = getProductVariants(multiVariantProduct)
    expect(variants.length).toBe(6)
    expect(isVariantAvailable(multiVariantProduct, 0, 'S')).toBe(true)
    expect(isVariantAvailable(multiVariantProduct, 0, 'M')).toBe(false)
    expect(isVariantAvailable(multiVariantProduct, 5, 'S')).toBe(false)
  })

  it('kategori yapısını ve departman geçişlerini doğru sağlar', () => {
    const { departments, currentDept, getCategoriesForDept, setDept } = useCategories()

    expect(departments.map((d) => d.k)).toEqual(['kadin', 'erkek', 'cocuk', 'home'])
    expect(currentDept.value).toBe('kadin')

    const kadinCats = getCategoriesForDept('kadin')
    expect(kadinCats.length).toBeGreaterThan(0)

    setDept('erkek')
    expect(currentDept.value).toBe('erkek')
  })

  it('sepet varyantlarını ayrı tutar, stoksuz bedeni engeller ve toplamı hesaplar', () => {
    const catalogStore = useCatalogStore()
    catalogStore.setProducts([multiVariantProduct])

    const { cart, cartCount, subtotal, addToCart, removeCartItem } = useCart()

    // Stokta olmayan M beden eklenemez
    expect(addToCart(8001, 0, 'M')).toBe(false)
    expect(cartCount.value).toBe(0)

    // Aynı ürünün farklı renk ve bedenleri ayrı kalem olarak tutulur
    expect(addToCart(8001, 0, 'S')).toBe(true)
    expect(addToCart(8001, 1, 'S')).toBe(true)
    expect(addToCart(8001, 0, 'L')).toBe(true)

    expect(cart.value.length).toBe(3)
    expect(cartCount.value).toBe(3)
    expect(subtotal.value).toBe(3897)

    removeCartItem(1)
    expect(cart.value.length).toBe(2)
    expect(subtotal.value).toBe(2598)
  })
})
