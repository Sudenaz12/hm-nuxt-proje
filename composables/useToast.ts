import type { ToastMessage, ToastType } from '~/types'

export function useToast() {
  const toasts = useState<ToastMessage[]>('hm-toasts', () => [])

  function dismissToast(id: string) {
    toasts.value = toasts.value.filter((item) => item.id !== id)
  }

  function showToast(message: string, type: ToastType = 'info', duration = 3500): string {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
    toasts.value.push({ id, type, message, duration })

    if (import.meta.client && duration > 0) {
      window.setTimeout(() => {
        dismissToast(id)
      }, duration)
    }

    return id
  }

  function success(message: string, duration = 3500): string {
    return showToast(message, 'success', duration)
  }

  function error(message: string, duration = 4500): string {
    return showToast(message, 'error', duration)
  }

  function info(message: string, duration = 3500): string {
    return showToast(message, 'info', duration)
  }

  function warning(message: string, duration = 4000): string {
    return showToast(message, 'warning', duration)
  }

  function clearToasts() {
    toasts.value = []
  }

  return {
    toasts,
    showToast,
    dismissToast,
    success,
    error,
    info,
    warning,
    clearToasts
  }
}
