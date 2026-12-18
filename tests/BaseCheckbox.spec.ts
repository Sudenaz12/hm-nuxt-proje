import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import BaseCheckbox from '~/components/atoms/BaseCheckbox.vue'

describe('BaseCheckbox', () => {
  it('renders checkbox and emits update:modelValue on change', async () => {
    const wrapper = mount(BaseCheckbox, { props: { modelValue: false } })
    await wrapper.find('input[type="checkbox"]').setValue(true)
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([true])
  })
})
