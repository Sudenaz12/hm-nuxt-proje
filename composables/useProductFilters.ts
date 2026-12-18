import { computed } from 'vue'
import { useCatalogStore } from '~/stores/useCatalogStore'
import type { FilterState, Product } from '~/types'

export function useProductFilters() {
  const catalogStore = useCatalogStore()

  const filters = computed<FilterState>({
    get: () => catalogStore.fl,
    set: (val: FilterState) => {
      catalogStore.fl = val
    }
  })

  const bounds = computed(() => catalogStore.bounds)
  const baseList = computed<Product[]>(() => catalogStore.baseList)
  const filteredProducts = computed<Product[]>(() => catalogStore.listing)
  const visibleProducts = computed<Product[]>(() => catalogStore.visible)
  const currentPage = computed<number>(() => catalogStore.to)
  const totalPages = computed<number>(() => catalogStore.totalPages)

  function setSort(sort: FilterState['sort']) {
    catalogStore.fl.sort = sort
  }

  function setPriceRange(min: number, max: number) {
    catalogStore.fl.min = min
    catalogStore.fl.max = max
  }

  function toggleColorFilter(colorName: string) {
    const list = catalogStore.fl.colors
    catalogStore.fl.colors = list.includes(colorName)
      ? list.filter((c) => c !== colorName)
      : [...list, colorName]
  }

  function toggleSizeFilter(size: string) {
    const list = catalogStore.fl.sizes
    catalogStore.fl.sizes = list.includes(size)
      ? list.filter((s) => s !== size)
      : [...list, size]
  }

  function toggleTypeFilter(typeKey: string) {
    const list = catalogStore.fl.types
    catalogStore.fl.types = list.includes(typeKey)
      ? list.filter((t) => t !== typeKey)
      : [...list, typeKey]
  }

  function resetFilters() {
    catalogStore.resetFilters()
  }

  function loadNext() {
    catalogStore.loadNext()
  }

  function goPage(page: number) {
    catalogStore.goPage(page)
  }

  return {
    filters,
    bounds,
    baseList,
    filteredProducts,
    visibleProducts,
    currentPage,
    totalPages,
    setSort,
    setPriceRange,
    toggleColorFilter,
    toggleSizeFilter,
    toggleTypeFilter,
    resetFilters,
    loadNext,
    goPage
  }
}
