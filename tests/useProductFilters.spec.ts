import { describe, it, expect, beforeEach } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useCatalogStore } from '~/stores/useCatalogStore'
import { useProductFilters } from '~/composables/useProductFilters'

describe('useProductFilters', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('sorts products by price ascending', () => {
    const catalog = useCatalogStore()
    catalog.setDept('kadin')
    catalog.setProducts([
      { id: 1, d: 'kadin', name: 'A', type: 'ustler', shape: 'regular', price: 500, colors: [] },
      { id: 2, d: 'kadin', name: 'B', type: 'ustler', shape: 'regular', price: 200, colors: [] }
    ])

    const { filters, filteredProducts } = useProductFilters()
    filters.sort = 'low'
    expect(filteredProducts.value[0].id).toBe(2)
  })
})
