import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { DeptKey } from '~/types'

export const useUiStore = defineStore('ui', () => {
  const menuOpen = ref<boolean>(false)
  const search = ref<boolean>(false)
  const login = ref<boolean>(false)
  const filter = ref<boolean>(false)
  const drawer = ref<boolean>(false)
  const storeLocator = ref<boolean>(false)
  const storeLocatorProductId = ref<number | null>(null)
  const storeLocatorColorIdx = ref<number>(0)
  const storeLocatorSize = ref<string>('')
  const quickViewProductId = ref<number | null>(null)

  function openMenu(currentDept: DeptKey, targetDept: DeptKey): boolean {
    if (menuOpen.value && currentDept === targetDept) {
      menuOpen.value = false
      return false
    }
    menuOpen.value = true
    if (import.meta.client) window.scrollTo(0, 0)
    return true
  }

  function openStoreLocator(productId: number | null = null, colorIdx = 0, size = '') {
    closeOverlays()
    storeLocatorProductId.value = productId
    storeLocatorColorIdx.value = colorIdx
    storeLocatorSize.value = size
    storeLocator.value = true
  }

  function openQuickView(productId: number) {
    closeOverlays()
    quickViewProductId.value = productId
  }

  function closeQuickView() {
    quickViewProductId.value = null
  }

  function closeOverlays() {
    menuOpen.value = false
    search.value = false
    filter.value = false
    drawer.value = false
    storeLocator.value = false
    quickViewProductId.value = null
  }

  return {
    menuOpen,
    search,
    login,
    filter,
    drawer,
    storeLocator,
    storeLocatorProductId,
    storeLocatorColorIdx,
    storeLocatorSize,
    quickViewProductId,
    openMenu,
    openStoreLocator,
    openQuickView,
    closeQuickView,
    closeOverlays
  }
})
