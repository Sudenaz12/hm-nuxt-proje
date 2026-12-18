import { describe, it, expect, vi, beforeEach } from 'vitest'
import { ref } from 'vue'
import { useToast } from '~/composables/useToast'

describe('useToast', () => {
  beforeEach(() => {
    const state = ref([])
    vi.stubGlobal('useState', () => state)
  })

  it('pushes and dismisses toast messages', () => {
    const toast = useToast()
    const id = toast.success('Sepete eklendi', 0)
    expect(toast.toasts.value).toHaveLength(1)
    expect(toast.toasts.value[0].type).toBe('success')

    toast.dismissToast(id)
    expect(toast.toasts.value).toHaveLength(0)
  })
})
