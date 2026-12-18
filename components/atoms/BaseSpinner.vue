<script setup lang="ts">
withDefaults(
  defineProps<{
    size?: 'sm' | 'md' | 'lg'
    label?: string
  }>(),
  {
    size: 'md',
    label: 'Yükleniyor'
  }
)
</script>

<template>
  <span class="base-spinner" :class="`base-spinner--${size}`" role="status" :aria-label="label">
    <span class="base-spinner__circle" />
  </span>
</template>

<style scoped>
.base-spinner {
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.base-spinner__circle {
  border-radius: 50%;
  border: 2px solid #e5e5e5;
  border-top-color: #222;
  animation: hm-spin 0.7s linear infinite;
}

.base-spinner--sm .base-spinner__circle {
  width: 16px;
  height: 16px;
}

.base-spinner--md .base-spinner__circle {
  width: 24px;
  height: 24px;
}

.base-spinner--lg .base-spinner__circle {
  width: 36px;
  height: 36px;
  border-width: 3px;
}

@keyframes hm-spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
