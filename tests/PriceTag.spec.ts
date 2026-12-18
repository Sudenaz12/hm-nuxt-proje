import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import PriceTag from '~/components/atoms/PriceTag.vue'

describe('PriceTag', () => {
  it('formats price in TL', () => {
    const wrapper = mount(PriceTag, { props: { price: 499.9 } })
    expect(wrapper.text()).toContain('499')
    expect(wrapper.text()).toContain('TL')
  })
})
