<script setup lang="ts">
withDefaults(
  defineProps<{
    variant?: 'default' | 'sale' | 'new' | 'dark'
    removable?: boolean
  }>(),
  {
    variant: 'default',
    removable: false
  }
)

const emit = defineEmits<{
  (e: 'remove'): void
}>()
</script>

<template>
  <span class="base-tag" :class="`base-tag--${variant}`">
    <slot />
    <button v-if="removable" type="button" class="base-tag__close" aria-label="Kaldır" @click="emit('remove')">
      ×
    </button>
  </span>
</template>

<style scoped>
.base-tag {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  border: 1px solid #d4d4d4;
  background: #f5f5f5;
  color: #222;
}

.base-tag--sale {
  background: #e50010;
  border-color: #e50010;
  color: #fff;
}

.base-tag--new {
  background: #fff;
  border-color: #222;
  color: #222;
}

.base-tag--dark {
  background: #222;
  border-color: #222;
  color: #fff;
}

.base-tag__close {
  border: none;
  background: transparent;
  color: inherit;
  cursor: pointer;
  font-size: 14px;
  line-height: 1;
  padding: 0;
}
</style>
