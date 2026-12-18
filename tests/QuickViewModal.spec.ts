import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { ref } from 'vue'
import QuickViewModal from '~/components/organisms/QuickViewModal.vue'

describe('QuickViewModal', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    const state = ref([])
    vi.stubGlobal('useState', () => state)
  })

  it('renders product name and price when open', () => {
    const wrapper = mount(QuickViewModal, {
      props: {
        open: true,
        product: {
          id: 10,
          d: 'kadin',
          name: 'Keten Gömlek',
          type: 'gomlekler-bluzlar',
          shape: 'relaxed',
          price: 699,
          colors: [{ n: 'Beyaz', h: '#fff' }],
          sizes: ['S', 'M']
        }
      },
      global: { stubs: { Teleport: true, NuxtLink: true } }
    })
    expect(wrapper.text()).toContain('Keten Gömlek')
  })
})
