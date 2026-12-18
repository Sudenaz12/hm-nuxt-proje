<script setup lang="ts">
import BaseImage from '../atoms/BaseImage.vue'
import type { Product } from '~/types'
import { artImage } from '~/utils/catalogHelpers'

defineProps<{
  products: Product[]
}>()

const emit = defineEmits<{
  (e: 'more'): void
  (e: 'openProduct', id: number): void
}>()
</script>

<template>
  <section class="wrap" aria-label="Yeni gelenler">
    <div class="fg-head" @click="emit('more')">
      <h2>YENİ GELENLER</h2>
      <span>→</span>
    </div>
    <div class="fg">
      <a v-for="p in products" :key="p.id" :title="p.name" @click="emit('openProduct', p.id)">
        <BaseImage :src="artImage(p)" fit="contain" :alt="p.name" />
      </a>
    </div>
  </section>
</template>

<style scoped>
.wrap { margin: 36px 0 10px; }
.fg-head { display: flex; justify-content: space-between; align-items: center; padding: 0 20px 12px; cursor: pointer; }
.fg-head h2 { margin: 0; font-size: 12px; font-weight: 700; text-transform: uppercase; }
.fg { display: grid; grid-template-columns: repeat(5, 1fr); gap: 2px; background: var(--bg); }
a { aspect-ratio: 3/4; cursor: pointer; padding: 14px; background: var(--card); }
@media (max-width: 900px) { .fg { grid-template-columns: repeat(2, 1fr); } }
</style>
