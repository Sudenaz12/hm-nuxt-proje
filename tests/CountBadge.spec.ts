import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import CountBadge from '~/components/atoms/CountBadge.vue'

describe('CountBadge', () => {
  it('renders count when greater than zero', () => {
    const wrapper = mount(CountBadge, { props: { count: 3 } })
    expect(wrapper.text()).toBe('3')
  })
})
