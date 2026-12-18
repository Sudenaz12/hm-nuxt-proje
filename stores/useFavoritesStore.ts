import { defineStore } from 'pinia'
import { computed, ref, watch } from 'vue'
import type { FavoriteItem, Product } from '~/types'

const STORAGE_KEY = 'hm_favorites_items'

const loadItems = (): FavoriteItem[] => {
  if (!import.meta.client) return []
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as FavoriteItem[]) : []
  } catch {
    return []
  }
}

const saveItems = (items: FavoriteItem[]) => {
  if (!import.meta.client) return
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  } catch {
    // ignore storage errors
  }
}

export const useFavoritesStore = defineStore('favorites', () => {
  const items = ref<FavoriteItem[]>([])
  const hydrated = ref(false)

  function hydrate() {
    if (!import.meta.client || hydrated.value) return
    items.value = loadItems()
    hydrated.value = true
  }

  watch(
    items,
    (value) => {
      if (hydrated.value) saveItems(value)
    },
    { deep: true }
  )

  const ids = computed<number[]>(() => items.value.map((item) => item.productId))
  const count = computed<number>(() => items.value.length)

  function isFavorite(productId: number): boolean {
    return items.value.some((item) => item.productId === productId)
  }

  function addFavorite(productId: number, colorIdx = 0) {
    if (isFavorite(productId)) return
    items.value.push({
      productId,
      colorIdx,
      addedAt: new Date().toISOString()
    })
  }

  function removeFavorite(productId: number) {
    items.value = items.value.filter((item) => item.productId !== productId)
  }

  function toggleFavorite(productId: number, colorIdx = 0): boolean {
    if (isFavorite(productId)) {
      removeFavorite(productId)
      return false
    }
    addFavorite(productId, colorIdx)
    return true
  }

  function clearFavorites() {
    items.value = []
  }

  function productsFor(catalog: Product[]): Product[] {
    const idSet = new Set(ids.value)
    return catalog.filter((product) => idSet.has(product.id))
  }

  return {
    items,
    hydrated,
    ids,
    count,
    hydrate,
    isFavorite,
    addFavorite,
    removeFavorite,
    toggleFavorite,
    clearFavorites,
    productsFor
  }
})
