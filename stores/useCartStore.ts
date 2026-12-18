import { defineStore } from 'pinia'
import { computed, ref, watch } from 'vue'
import type { Address, CartItem, Order, Product, PromoCode } from '~/types'

export const PROMO_CODES: Record<string, PromoCode> = {
  HM10: { code: 'HM10', type: 'percent', value: 10, label: '%10 H&M Member İndirimi' },
  HOSGELDIN10: { code: 'HOSGELDIN10', type: 'percent', value: 10, label: '%10 Hoş Geldin İndirimi' },
  HM20: { code: 'HM20', type: 'percent', value: 20, label: '%20 Sezon İndirimi' },
  INDIRIM150: { code: 'INDIRIM150', type: 'fixed', value: 150, min: 750, label: '150 TL İndirim (750 TL üzeri)' },
  KARGO: { code: 'KARGO', type: 'shipping', value: 0, label: 'Ücretsiz Kargo' }
}

const loadLS = <T>(k: string, d: T): T => {
  if (!import.meta.client) return d
  try {
    const v = localStorage.getItem('hm_' + k)
    return v ? (JSON.parse(v) as T) : d
  } catch {
    return d
  }
}

const saveLS = (k: string, v: unknown) => {
  if (!import.meta.client) return
  try {
    localStorage.setItem('hm_' + k, JSON.stringify(v))
  } catch {}
}

export const useCartStore = defineStore('cart', () => {
  const cart = ref<CartItem[]>([])
  const promoCode = ref<string>('')
  const addresses = ref<Address[]>([])
  const orders = ref<Order[]>([])
  const hydrated = ref(false)

  function hydrate() {
    if (!import.meta.client || hydrated.value) return
    cart.value = loadLS('cart', [])
    promoCode.value = loadLS('promoCode', '')
    addresses.value = loadLS('addresses', [])
    orders.value = loadLS('orders', [])
    hydrated.value = true
  }

  watch(cart, (v) => { if (hydrated.value) saveLS('cart', v) }, { deep: true })
  watch(promoCode, (v) => { if (hydrated.value) saveLS('promoCode', v) })
  watch(addresses, (v) => { if (hydrated.value) saveLS('addresses', v) }, { deep: true })
  watch(orders, (v) => { if (hydrated.value) saveLS('orders', v) }, { deep: true })

  const cartCount = computed(() => cart.value.reduce((a, l) => a + l.qty, 0))

  function cartTotalFor(products: Product[]): number {
    return +cart.value
      .reduce((a, l) => {
        const p = products.find((x) => x.id === l.id)
        const unit = p?.price ?? l.unitPrice ?? 0
        return a + unit * l.qty
      }, 0)
      .toFixed(2)
  }

  const activePromo = computed<PromoCode | null>(() => {
    const key = (promoCode.value || '').trim().toUpperCase()
    return PROMO_CODES[key] || null
  })

  function cartDiscountFor(subtotal: number): number {
    const p = activePromo.value
    if (!p) return 0
    if (p.min && subtotal < p.min) return 0
    if (p.type === 'percent') return +(subtotal * (p.value / 100)).toFixed(2)
    if (p.type === 'fixed') return Math.min(subtotal, p.value)
    return 0
  }

  function addToCart(id: number, color: number, size: string, unitPrice?: number) {
    if (!size) return
    const safeColor = Math.max(0, color)
    const existing = cart.value.find((x) => x.id === id && x.color === safeColor && x.size === size)
    if (existing) {
      existing.qty++
    } else {
      cart.value.push({ id, color: safeColor, size, qty: 1, ...(unitPrice !== undefined ? { unitPrice } : {}) })
    }
  }

  function changeQty(index: number, delta: number) {
    if (index < 0 || index >= cart.value.length) return
    cart.value[index].qty += delta
    if (cart.value[index].qty < 1) cart.value.splice(index, 1)
  }

  function removeCartItem(index: number) {
    if (index < 0 || index >= cart.value.length) return
    cart.value.splice(index, 1)
  }

  function clearCart() {
    cart.value = []
    promoCode.value = ''
  }

  function setPromoCode(code: string) {
    promoCode.value = code
  }

  function addAddress(addr: Omit<Address, 'id'>): Address {
    const item: Address = { ...addr, id: Date.now() }
    if (item.isDefault || !addresses.value.length) {
      addresses.value.forEach((a) => {
        a.isDefault = false
      })
      item.isDefault = true
    }
    addresses.value.unshift(item)
    return item
  }

  function removeAddress(id: number) {
    const i = addresses.value.findIndex((a) => a.id === id)
    if (i >= 0) {
      const wasDefault = addresses.value[i].isDefault
      addresses.value.splice(i, 1)
      if (wasDefault && addresses.value.length) addresses.value[0].isDefault = true
    }
  }

  function setDefaultAddress(id: number) {
    addresses.value.forEach((a) => {
      a.isDefault = a.id === id
    })
  }

  function placeOrder(order: Order) {
    orders.value.unshift(order)
    clearCart()
  }

  return {
    cart,
    promoCode,
    addresses,
    orders,
    cartCount,
    activePromo,
    hydrate,
    cartTotalFor,
    cartDiscountFor,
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
})
