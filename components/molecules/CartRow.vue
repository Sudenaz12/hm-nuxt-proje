<script setup lang="ts">
import BaseImage from '../atoms/BaseImage.vue'
import PriceTag from '../atoms/PriceTag.vue'
import QuantityStepper from './QuantityStepper.vue'

defineProps<{
  image: string
  name: string
  variant: string
  total: number
  qty?: number
  hideQty?: boolean
}>()

defineEmits<{
  (e: 'change', delta: number): void
  (e: 'remove'): void
  (e: 'open'): void
}>()
</script>
<template>
  <div class="row" @click="$emit('open')">
    <div class="im"><BaseImage :src="image" :alt="name" /></div>
    <div class="body">
      <div class="top">
        <div>{{ name }}</div>
        <button v-if="!hideQty" type="button" class="rm" aria-label="Ürünü kaldır" @click.stop="$emit('remove')">×</button>
      </div>
      <small>{{ variant }}</small>
      <PriceTag :value="total" />
      <QuantityStepper v-if="!hideQty" :qty="qty || 1" @click.stop @change="$emit('change', $event)" />
    </div>
  </div>
</template>
<style scoped>
.row{cursor:pointer;display:flex;gap:12px;padding:12px 0;border-bottom:1px solid var(--line)}
.im{width:70px;height:92px;background:var(--art);cursor:pointer;flex-shrink:0}
.body{flex:1;min-width:0}
.top{display:flex;justify-content:space-between;align-items:flex-start;gap:8px}
.rm{font-size:16px;line-height:1;color:var(--mut);padding:2px 4px}
.rm:hover{color:var(--fg)}
</style>
