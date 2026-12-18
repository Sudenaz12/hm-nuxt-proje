import { useCartStore } from '~/stores/useCartStore'

export default defineNuxtRouteMiddleware(() => {
  if (!import.meta.client) return

  const cartStore = useCartStore()
  cartStore.hydrate()

  if (!cartStore.cart.length) {
    return navigateTo('/sepet')
  }
})
