<script setup lang="ts">
import ProductGrid from './ProductGrid.vue'
import BaseButton from '../atoms/BaseButton.vue'
import PaginationNav from '../molecules/PaginationNav.vue'
import type { Product } from '~/types'

defineProps<{
  products: Product[]
  favs: number[]
  page: number
  totalPages: number
}>()

const emit = defineEmits<{
  (e: 'loadNext'): void
  (e: 'goPage', n: number): void
  (e: 'openProduct', id: number, colorIdx: number): void
  (e: 'toggleFav', id: number): void
}>()
</script>

<template>
  <ProductGrid
    :products="products"
    :favs="favs"
    @open-product="(id: number, ci: number) => emit('openProduct', id, ci)"
    @toggle-fav="(id: number) => emit('toggleFav', id)"
  />
  <div v-if="page < totalPages" class="more">
    <BaseButton @click="emit('loadNext')">Sonraki sayfayı yükle</BaseButton>
  </div>
  <PaginationNav :page="page" :total="totalPages" @select="(n: number) => emit('goPage', n)" />
</template>

<style scoped>
.more { width: min(405px, 90%); margin: 50px auto 10px; }
</style>
