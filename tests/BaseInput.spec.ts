import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import BaseInput from '~/components/atoms/BaseInput.vue'

describe('BaseInput', () => {
  it('emits update:modelValue on input', async () => {
    const wrapper = mount(BaseInput, { props: { modelValue: '' } })
    await wrapper.find('input').setValue('ceket')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['ceket'])
  })
})
