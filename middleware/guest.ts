import { useUserStore } from '~/stores/useUserStore'

export default defineNuxtRouteMiddleware(() => {
  if (!import.meta.client) return

  const userStore = useUserStore()
  userStore.hydrate()

  if (userStore.user) {
    return navigateTo('/hesabim')
  }
})
