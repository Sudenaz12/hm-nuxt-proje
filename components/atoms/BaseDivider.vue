<script setup lang="ts">
withDefaults(
  defineProps<{
    orientation?: 'horizontal' | 'vertical'
    spacing?: 'sm' | 'md' | 'lg'
  }>(),
  {
    orientation: 'horizontal',
    spacing: 'md'
  }
)
</script>

<template>
  <hr
    v-if="orientation === 'horizontal'"
    class="base-divider base-divider--horizontal"
    :class="`base-divider--${spacing}`"
  >
  <span v-else class="base-divider base-divider--vertical" aria-hidden="true" />
</template>

<style scoped>
.base-divider--horizontal {
  border: 0;
  border-top: 1px solid #e5e5e5;
  width: 100%;
}

.base-divider--sm {
  margin: 8px 0;
}

.base-divider--md {
  margin: 16px 0;
}

.base-divider--lg {
  margin: 24px 0;
}

.base-divider--vertical {
  display: inline-block;
  width: 1px;
  height: 16px;
  background: #e5e5e5;
  vertical-align: middle;
}
</style>
