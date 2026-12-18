import { computed } from 'vue'
import { useCatalogStore } from '~/stores/useCatalogStore'
import { useUserStore } from '~/stores/useUserStore'
import type { FavoriteItem, Product } from '~/types'

export function useFavorites() {
  const userStore = useUserStore()
  const catalogStore = useCatalogStore()

  const favoriteIds = computed<number[]>(() => userStore.favs)
  const favoriteCount = computed<number>(() => userStore.favs.length)
  const favoriteProducts = computed<Product[]>(() => userStore.favListFor(catalogStore.products))
  const favoriteItems = computed<FavoriteItem[]>(() =>
    userStore.favs.map((productId) => ({ productId }))
  )

  function isFavorite(id: number): boolean {
    return userStore.isFavorite(id)
  }

  function toggleFavorite(id: number) {
    userStore.toggleFav(id)
  }

  return {
    favoriteIds,
    favoriteCount,
    favoriteProducts,
    favoriteItems,
    isFavorite,
    toggleFavorite
  }
}
