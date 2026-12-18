<script setup lang="ts">
import { ref } from 'vue'
import ProductCard from '../molecules/ProductCard.vue'
import type { Product } from '~/types'

defineProps<{
  title: string
  products: Product[]
  favs: number[]
}>()

const emit = defineEmits<{
  (e: 'openProduct', id: number, colorIdx: number): void
  (e: 'toggleFav', id: number): void
}>()

const rail = ref<HTMLElement | null>(null)
const scroll = (d: number) => {
  if (rail.value) rail.value.scrollBy({ left: d * rail.value.clientWidth * 0.9, behavior: 'smooth' })
}
</script>

<template>
  <section v-if="products.length" class="car">
    <header>
      <h3>{{ title }}</h3>
      <div>
        <button aria-label="Önceki" @click="scroll(-1)">‹</button>
        <button aria-label="Sonraki" @click="scroll(1)">›</button>
      </div>
    </header>
    <div ref="rail" class="rail">
      <div v-for="p in products" :key="p.id" class="it">
        <ProductCard
          :product="p"
          :fav="favs.includes(p.id)"
          @open="(ci: number) => emit('openProduct', p.id, ci)"
          @toggle-fav="emit('toggleFav', p.id)"
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
.car { margin-top: 34px; }
header { display: flex; justify-content: space-between; align-items: center; padding: 0 20px 14px; }
h3 { margin: 0; font-size: 12px; font-weight: 400; text-transform: uppercase; }
header button { font-size: 26px; padding: 0 10px; line-height: 1; color: var(--mut); }
header button:hover { color: var(--fg); }
.rail { display: flex; overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none; }
.rail::-webkit-scrollbar { display: none; }
.it { flex: 0 0 25%; min-width: 230px; scroll-snap-align: start; }
</style>
