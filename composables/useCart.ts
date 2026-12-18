import { computed } from 'vue'
import { PROMO_CODES, useCartStore } from '~/stores/useCartStore'
import { useCatalogStore } from '~/stores/useCatalogStore'
import type { Address, Order } from '~/types'
import { sizesOf, stockOf, validColorIndices } from '~/utils/catalogHelpers'

export function useCart() {
  const cartStore = useCartStore()
  const catalogStore = useCatalogStore()

  const cart = computed(() => cartStore.cart)
  const cartCount = computed(() => cartStore.cartCount)
  const subtotal = computed(() => cartStore.cartTotalFor(catalogStore.products))
  const activePromo = computed(() => cartStore.activePromo)
  const discount = computed(() => cartStore.cartDiscountFor(subtotal.value))
  const addresses = computed(() => cartStore.addresses)
  const orders = computed(() => cartStore.orders)
  const promoCode = computed({
    get: () => cartStore.promoCode,
    set: (val: string) => cartStore.setPromoCode(val)
  })

  function addToCart(productId: number, colorIdx: number, size: string): boolean {
    if (!size) return false
    const product = catalogStore.byId(productId)
    if (product) {
      const validColors = validColorIndices(product)
      const hasColor = validColors.length ? validColors.includes(colorIdx) : Boolean(product.colors?.[colorIdx])
      const sizes = sizesOf(product)
      if (!hasColor || !sizes.includes(size) || stockOf(product, size) <= 0) {
        return false
      }
    }
    cartStore.addToCart(productId, colorIdx, size, product?.price)
    return true
  }

  function changeQty(index: number, delta: number) {
    cartStore.changeQty(index, delta)
  }

  function removeCartItem(index: number) {
    cartStore.removeCartItem(index)
  }

  function clearCart() {
    cartStore.clearCart()
  }

  function setPromoCode(code: string) {
    cartStore.setPromoCode(code)
  }

  function addAddress(addr: Omit<Address, 'id'>): Address {
    return cartStore.addAddress(addr)
  }

  function removeAddress(id: number) {
    cartStore.removeAddress(id)
  }

  function setDefaultAddress(id: number) {
    cartStore.setDefaultAddress(id)
  }

  function placeOrder(order: Order) {
    cartStore.placeOrder(order)
  }

  return {
    PROMO_CODES,
    cart,
    cartCount,
    subtotal,
    activePromo,
    discount,
    promoCode,
    addresses,
    orders,
    addToCart,
    changeQty,
    removeCartItem,
    clearCart,
    setPromoCode,
    addAddress,
    removeAddress,
    setDefaultAddress,
    placeOrder
  }
}
