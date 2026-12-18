import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import AddressModal from '~/components/organisms/AddressModal.vue'

describe('AddressModal', () => {
  it('shows validation error when submitted empty', async () => {
    const wrapper = mount(AddressModal, {
      props: { open: true },
      global: { stubs: { Teleport: true } }
    })
    await wrapper.find('form').trigger('submit.prevent')
    expect(wrapper.text()).toContain('Lütfen formdaki hatalı alanları düzeltin.')
  })
})
