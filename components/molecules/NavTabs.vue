<script setup lang="ts">
import type { DeptKey, DeptMeta } from '~/types'

defineProps<{
  items: DeptMeta[]
  active: DeptKey
}>()

defineEmits<{
  (e: 'select', k: DeptKey): void
  (e: 'hover', k: DeptKey): void
}>()
</script>
<template>
  <nav>
    <button
      v-for="i in items"
      :key="i.k"
      :class="{ on: active === i.k }"
      @mouseenter="$emit('hover', i.k)"
      @focus="$emit('hover', i.k)"
      @click="$emit('select', i.k)"
    >
      {{ i.t }}
    </button>
  </nav>
</template>
<style scoped>nav{display:flex;gap:24px}button{color:var(--mut);font-size:13px;line-height:1.3;letter-spacing:.3px;padding:6px 0;transition:color .15s}button:hover{color:var(--fg)}.on{color:var(--fg);font-weight:700}@media(max-width:760px){nav{gap:12px}button{font-size:12px}}</style>
