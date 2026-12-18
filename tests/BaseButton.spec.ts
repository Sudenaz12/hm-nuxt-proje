import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import BaseButton from '~/components/atoms/BaseButton.vue'

describe('BaseButton', () => {
  it('renders slot text with solid variant by default', () => {
    const wrapper = mount(BaseButton, { slots: { default: 'Sepete Ekle' } })
    expect(wrapper.text()).toBe('Sepete Ekle')
    expect(wrapper.classes()).toContain('solid')
  })

  it('applies outline variant class', () => {
    const wrapper = mount(BaseButton, {
      props: { variant: 'outline' },
      slots: { default: 'İptal' }
    })
    expect(wrapper.classes()).toContain('outline')
  })
})
