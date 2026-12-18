import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import BaseSpinner from '~/components/atoms/BaseSpinner.vue'

describe('BaseSpinner', () => {
  it('renders with default size and role status', () => {
    const wrapper = mount(BaseSpinner)
    expect(wrapper.attributes('role')).toBe('status')
    expect(wrapper.classes()).toContain('base-spinner--md')
  })

  it('applies custom size and aria-label', () => {
    const wrapper = mount(BaseSpinner, {
      props: { size: 'lg', label: 'Bekleyin' }
    })
    expect(wrapper.classes()).toContain('base-spinner--lg')
    expect(wrapper.attributes('aria-label')).toBe('Bekleyin')
  })
})
