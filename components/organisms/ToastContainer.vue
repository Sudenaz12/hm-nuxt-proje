<script setup lang="ts">
import BaseIcon from '../atoms/BaseIcon.vue'
import { useToast } from '~/composables/useToast'

const { toasts, dismissToast } = useToast()
</script>

<template>
  <Teleport to="body">
    <div class="toast-stack" aria-live="polite" aria-atomic="true">
      <div
        v-for="toast in toasts"
        :key="toast.id"
        class="toast-item"
        :class="`toast-item--${toast.type}`"
        role="status"
      >
        <BaseIcon
          :name="toast.type === 'success' ? 'check' : 'alert'"
          :size="16"
        />
        <span class="toast-item__text">{{ toast.message }}</span>
        <button
          type="button"
          class="toast-item__close"
          aria-label="Bildirimi kapat"
          @click="dismissToast(toast.id)"
        >
          <BaseIcon name="close" :size="14" />
        </button>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.toast-stack {
  position: fixed;
  right: 20px;
  bottom: 20px;
  z-index: 9999;
  display: flex;
  flex-direction: column;
  gap: 10px;
  max-width: 360px;
  width: calc(100vw - 40px);
  pointer-events: none;
}

.toast-item {
  pointer-events: auto;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 14px;
  background: #222;
  color: #fff;
  font-size: 13px;
  line-height: 1.4;
  border-left: 4px solid #fff;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.18);
}

.toast-item--success {
  border-left-color: #2e7d32;
}

.toast-item--error {
  background: #b71c1c;
  border-left-color: #fff;
}

.toast-item--warning {
  border-left-color: #f9a825;
}

.toast-item--info {
  border-left-color: #e50010;
}

.toast-item__text {
  flex: 1;
}

.toast-item__close {
  border: 0;
  background: transparent;
  color: inherit;
  cursor: pointer;
  padding: 2px;
  display: inline-flex;
  opacity: 0.8;
}

.toast-item__close:hover {
  opacity: 1;
}
</style>
