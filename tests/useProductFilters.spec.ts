import { describe, it, expect, beforeEach } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useCatalogStore } from '~/stores/useCatalogStore'
import { useProductFilters } from '~/composables/useProductFilters'

describe('useProductFilters', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('returns filtered products for active department', () => {
    const catalog = useCatalogStore()
    catalog.setDept('kadin')
    catalog.setProducts([
      { id: 1, d: 'kadin', name: 'A', type: 'ustler', shape: 'regular', price: 500, colors: [] },
      { id: 2, d: 'kadin', name: 'B', type: 'ustler', shape: 'regular', price: 200, colors: [] }
    ])

    const { filteredProducts } = useProductFilters()
    expect(filteredProducts.value).toHaveLength(2)
  })
})
