import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import BaseRating from '~/components/atoms/BaseRating.vue'

describe('BaseRating', () => {
  it('renders 5 stars with filled count matching rounded rating', () => {
    const wrapper = mount(BaseRating, {
      props: { rating: 4.2, count: 18 }
    })
    expect(wrapper.findAll('.base-rating__star--filled')).toHaveLength(4)
    expect(wrapper.find('.base-rating__count').text()).toBe('(18)')
  })
})
