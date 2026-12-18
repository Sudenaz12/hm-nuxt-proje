import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import CountBadge from '~/components/atoms/CountBadge.vue'

describe('CountBadge', () => {
  it('renders count when n is greater than zero', () => {
    const wrapper = mount(CountBadge, { props: { n: 3 } })
    expect(wrapper.text()).toBe('3')
  })
})
