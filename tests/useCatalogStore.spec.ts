import { describe, it, expect, beforeEach } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useCatalogStore } from '~/stores/useCatalogStore'

describe('useCatalogStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('sets department and finds product by id', () => {
    const store = useCatalogStore()
    store.setDept('erkek')
    expect(store.dept).toBe('erkek')

    store.setProducts([
      { id: 55, d: 'erkek', name: 'Gömlek', type: 'gomlek', shape: 'regular', price: 499, colors: [] }
    ])
    expect(store.byId(55)?.name).toBe('Gömlek')
  })
})
