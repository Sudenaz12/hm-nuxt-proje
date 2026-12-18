<script setup>
import { computed } from 'vue'
const props = defineProps({ page: Number, total: Number }); defineEmits(['select'])
const pages = computed(() => { const t = props.total, c = props.page
  if (t <= 7) return Array.from({ length: t }, (_, i) => i + 1)
  if (c <= 4) return [1, 2, 3, 4, 5, '…', t]
  if (c >= t - 3) return [1, '…', t - 4, t - 3, t - 2, t - 1, t]
  return [1, '…', c - 1, c, c + 1, '…', t] })
</script>
<template>
  <nav v-if="total > 1">
    <button :disabled="page <= 1" @click="$emit('select', page - 1)">‹</button>
    <template v-for="(p, i) in pages" :key="i"><span v-if="p === '…'">…</span><button v-else :class="{ on: p === page }" @click="$emit('select', p)">{{ p }}</button></template>
    <button :disabled="page >= total" @click="$emit('select', page + 1)">›</button>
  </nav>
</template>
<style scoped>nav{display:flex;justify-content:center;gap:22px;padding:24px 0 10px;align-items:center}button{font-size:13px;color:var(--mut)}.on{color:var(--fg);font-weight:700}button:disabled{opacity:.3;cursor:default}</style>
