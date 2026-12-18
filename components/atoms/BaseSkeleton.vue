<script setup lang="ts">
withDefaults(
  defineProps<{
    width?: string
    height?: string
    rounded?: boolean
  }>(),
  {
    width: '100%',
    height: '16px',
    rounded: false
  }
)
</script>

<template>
  <span
    class="base-skeleton"
    :class="{ 'base-skeleton--rounded': rounded }"
    :style="{ width, height }"
    aria-hidden="true"
  />
</template>

<style scoped>
.base-skeleton {
  display: block;
  background: linear-gradient(90deg, #efefef 25%, #e2e2e2 50%, #efefef 75%);
  background-size: 200% 100%;
  animation: hm-skeleton 1.4s ease infinite;
}

.base-skeleton--rounded {
  border-radius: 50%;
}

@keyframes hm-skeleton {
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
}
</style>
