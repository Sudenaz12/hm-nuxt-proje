<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import SideDrawer from '../molecules/SideDrawer.vue'
import PriceRange from '../molecules/PriceRange.vue'
import OptionRow from '../molecules/OptionRow.vue'
import BaseButton from '../atoms/BaseButton.vue'
import type { FilterState, Product } from '~/types'
import { CATS, SORTS, sizesOf } from '~/utils/catalogHelpers'

const props = defineProps<{
  modelValue: boolean
  fl: FilterState
  bounds: { lo: number; hi: number }
  baseList: Product[]
  resultCount: number
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', v: boolean): void
  (e: 'update:fl', v: FilterState): void
  (e: 'reset'): void
}>()

const view = ref<'main' | 'sort' | 'color' | 'size' | 'type'>('main')
watch(
  () => props.modelValue,
  () => {
    view.value = 'main'
  }
)

const titles: Record<string, string> = {
  main: 'FİLTRE',
  sort: 'SIRALA',
  color: 'RENK',
  size: 'BEDEN',
  type: 'ÜRÜN TÜRÜ'
}
const rows: Array<['sort' | 'color' | 'size' | 'type', string]> = [
  ['sort', 'SIRALA'],
  ['color', 'RENK'],
  ['size', 'BEDEN'],
  ['type', 'ÜRÜN TÜRÜ']
]

const opts = computed(() => {
  const ps = props.baseList
  if (view.value === 'color') {
    return [...new Set(ps.flatMap((p) => p.colors.map((c) => c.n)))].map((v) => [v, v, 'colors'] as const)
  }
  if (view.value === 'size') {
    return [...new Set(ps.flatMap((p) => sizesOf(p)))].map((v) => [v, v, 'sizes'] as const)
  }
  if (view.value === 'type') {
    return [...new Set(ps.map((p) => p.type))].map((v) => [v, CATS[v] || v, 'types'] as const)
  }
  return []
})

function updateField<K extends keyof FilterState>(key: K, value: FilterState[K]) {
  emit('update:fl', { ...props.fl, [key]: value })
}

function tog(k: 'colors' | 'sizes' | 'types', v: string) {
  const arr = [...props.fl[k]]
  const i = arr.indexOf(v)
  if (i < 0) arr.push(v)
  else arr.splice(i, 1)
  updateField(k, arr)
}
</script>

<template>
  <SideDrawer
    :model-value="modelValue"
    :title="titles[view]"
    :back="view !== 'main'"
    @update:model-value="(v: boolean) => emit('update:modelValue', v)"
    @back="view = 'main'"
  >
    <template v-if="view === 'main'">
      <PriceRange
        :min="fl.min"
        :max="fl.max"
        :lo="bounds.lo"
        :hi="bounds.hi"
        @update:min="(v: number) => updateField('min', v)"
        @update:max="(v: number) => updateField('max', v)"
      />
      <button v-for="r in rows" :key="r[0]" class="frow" @click="view = r[0]">
        <span>{{ r[1] }}</span><span>→</span>
      </button>
    </template>
    <template v-else-if="view === 'sort'">
      <OptionRow
        v-for="o in SORTS"
        :key="o[0]"
        type="radio"
        :label="o[1]"
        :checked="fl.sort === o[0]"
        @change="updateField('sort', o[0] as FilterState['sort'])"
      />
    </template>
    <template v-else>
      <OptionRow
        v-for="o in opts"
        :key="o[0]"
        :label="o[1]"
        :checked="fl[o[2]].includes(o[0])"
        @change="tog(o[2], o[0])"
      />
    </template>
    <template #footer>
      <BaseButton variant="ghost" @click="emit('reset')">Temizle</BaseButton>
      <BaseButton @click="emit('update:modelValue', false)">Görüntüle: [{{ resultCount }}]</BaseButton>
    </template>
  </SideDrawer>
</template>

<style scoped>
.frow { width: 100%; display: flex; justify-content: space-between; padding: 14px 0; text-transform: uppercase; font-size: 12px; }
</style>
