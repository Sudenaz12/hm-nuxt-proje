import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import BaseTag from '~/components/atoms/BaseTag.vue'

describe('BaseTag', () => {
  it('renders slot text and variant class', () => {
    const wrapper = mount(BaseTag, {
      props: { variant: 'sale' },
      slots: { default: 'İndirim' }
    })
    expect(wrapper.text()).toContain('İndirim')
    expect(wrapper.classes()).toContain('base-tag--sale')
  })

  it('emits remove when removable close button is clicked', async () => {
    const wrapper = mount(BaseTag, {
      props: { removable: true },
      slots: { default: 'Siyah' }
    })
    await wrapper.find('.base-tag__close').trigger('click')
    expect(wrapper.emitted('remove')).toHaveLength(1)
  })
})
