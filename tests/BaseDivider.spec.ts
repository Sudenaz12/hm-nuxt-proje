import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import BaseDivider from '~/components/atoms/BaseDivider.vue'

describe('BaseDivider', () => {
  it('renders horizontal hr by default', () => {
    const wrapper = mount(BaseDivider, { props: { spacing: 'lg' } })
    expect(wrapper.element.tagName).toBe('HR')
    expect(wrapper.classes()).toContain('base-divider--lg')
  })

  it('renders vertical span when orientation is vertical', () => {
    const wrapper = mount(BaseDivider, { props: { orientation: 'vertical' } })
    expect(wrapper.element.tagName).toBe('SPAN')
    expect(wrapper.classes()).toContain('base-divider--vertical')
  })
})
