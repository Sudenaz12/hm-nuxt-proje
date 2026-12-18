import { useUserStore } from '~/stores/useUserStore'

export default defineNuxtRouteMiddleware((to) => {
  if (!import.meta.client) return

  const userStore = useUserStore()
  userStore.hydrate()

  if (!userStore.user) {
    return navigateTo({
      path: '/giris',
      query: { redirect: to.fullPath }
    })
  }
})
