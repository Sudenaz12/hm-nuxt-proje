import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { ref } from 'vue'
import ToastContainer from '~/components/organisms/ToastContainer.vue'

describe('ToastContainer', () => {
  beforeEach(() => {
    const state = ref([{ id: 't1', type: 'info', message: 'Bilgi mesajı' }])
    vi.stubGlobal('useState', () => state)
  })

  it('renders active toast message with status role', () => {
    const wrapper = mount(ToastContainer, {
      global: { stubs: { Teleport: true } }
    })
    expect(wrapper.find('[role="status"]').text()).toContain('Bilgi mesajı')
  })
})
