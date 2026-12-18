<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    rating: number
    count?: number
    max?: number
  }>(),
  {
    count: undefined,
    max: 5
  }
)

const rounded = computed(() => Math.round(Math.max(0, Math.min(props.max, props.rating))))
</script>

<template>
  <div class="base-rating" :aria-label="`${rating} / ${max} puan`">
    <span class="base-rating__stars">
      <span
        v-for="i in max"
        :key="i"
        class="base-rating__star"
        :class="{ 'base-rating__star--filled': i <= rounded }"
      >
        ★
      </span>
    </span>
    <span v-if="count !== undefined" class="base-rating__count">({{ count }})</span>
  </div>
</template>

<style scoped>
.base-rating {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
}

.base-rating__stars {
  display: inline-flex;
  gap: 2px;
}

.base-rating__star {
  color: #d4d4d4;
}

.base-rating__star--filled {
  color: #222;
}

.base-rating__count {
  font-size: 12px;
  color: #666;
}
</style>
