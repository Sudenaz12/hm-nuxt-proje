<script setup lang="ts">
import ProductCard from '../molecules/ProductCard.vue'
import type { Product } from '~/types'

defineProps<{
  products: Product[]
  favs: number[]
}>()

const emit = defineEmits<{
  (e: 'openProduct', id: number, colorIdx: number): void
  (e: 'toggleFav', id: number): void
}>()
</script>

<template>
  <section class="grid">
    <ProductCard
      v-for="p in products"
      :key="p.id"
      :product="p"
      :fav="favs.includes(p.id)"
      @open="(ci: number) => emit('openProduct', p.id, ci)"
      @toggle-fav="emit('toggleFav', p.id)"
    />
  </section>
</template>

<style scoped>
.grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 0; width: 100%; }
@media (max-width: 768px) { .grid { grid-template-columns: repeat(2, 1fr); } }
</style>
