<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import SideDrawer from '../molecules/SideDrawer.vue'
import SearchForm from '../molecules/SearchForm.vue'
import CartRow from '../molecules/CartRow.vue'
import type { Product } from '~/types'
import { CATS, productImages } from '~/utils/catalogHelpers'

const props = defineProps<{
  modelValue: boolean
  products: Product[]
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', v: boolean): void
  (e: 'openProduct', id: number): void
}>()

const q = ref('')
const pops = ['Triko kazak', 'Ceket', 'Jean', 'Mum']

watch(
  () => props.modelValue,
  (v) => {
    if (v) q.value = ''
  }
)

const results = computed(() => {
  const t = q.value
    .toLocaleLowerCase('tr')
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w.slice(0, 4))
  if (!t.length) return []
  return props.products
    .filter((p) => {
      const h = (p.name + ' ' + p.colors.map((c) => c.n).join(' ') + ' ' + (CATS[p.type] || '')).toLocaleLowerCase('tr')
      return t.every((w) => h.includes(w))
    })
    .slice(0, 20)
})
</script>

<template>
  <SideDrawer
    :model-value="modelValue"
    plain
    wide
    @update:model-value="(v: boolean) => emit('update:modelValue', v)"
  >
    <SearchForm v-model="q" @close="emit('update:modelValue', false)" />
    <template v-if="!q.trim()">
      <b>POPÜLER ARAMALAR</b>
      <a v-for="t in pops" :key="t" class="pop" @click="q = t">{{ t }}</a>
    </template>
    <template v-else>
      <p v-if="!results.length">“{{ q }}” için sonuç bulunamadı.</p>
      <CartRow
        v-for="p in results"
        :key="p.id"
        :image="productImages(p, 0)[0]"
        :name="p.name"
        :variant="p.d.toUpperCase()"
        :total="p.price"
        hide-qty
        @open="emit('openProduct', p.id)"
      />
    </template>
  </SideDrawer>
</template>

<style scoped>
.pop { display: block; padding: 12px 0; cursor: pointer; text-transform: uppercase; }
</style>
