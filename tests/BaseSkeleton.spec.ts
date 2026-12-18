import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import BaseSkeleton from '~/components/atoms/BaseSkeleton.vue'

describe('BaseSkeleton', () => {
  it('renders with custom dimensions and rounded class', () => {
    const wrapper = mount(BaseSkeleton, {
      props: { width: '120px', height: '120px', rounded: true }
    })
    expect(wrapper.classes()).toContain('base-skeleton--rounded')
    expect(wrapper.attributes('style')).toContain('width: 120px')
  })
})
