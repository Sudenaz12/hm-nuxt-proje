import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import BaseIcon from '~/components/atoms/BaseIcon.vue'

describe('BaseIcon', () => {
  it('renders svg with requested size', () => {
    const wrapper = mount(BaseIcon, {
      props: { name: 'search', size: 24 }
    })
    expect(wrapper.element.tagName.toLowerCase()).toBe('svg')
    expect(wrapper.attributes('width')).toBe('24')
    expect(wrapper.attributes('height')).toBe('24')
  })
})
