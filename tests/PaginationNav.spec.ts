import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import PaginationNav from '~/components/molecules/PaginationNav.vue'

describe('PaginationNav', () => {
  it('emits select event when page button is clicked', async () => {
    const wrapper = mount(PaginationNav, {
      props: { page: 1, total: 3 }
    })
    const buttons = wrapper.findAll('button')
    const pageTwo = buttons.find((b) => b.text().trim() === '2')
    expect(pageTwo).toBeDefined()
    await pageTwo!.trigger('click')
    expect(wrapper.emitted('select')?.[0]).toEqual([2])
  })
})
