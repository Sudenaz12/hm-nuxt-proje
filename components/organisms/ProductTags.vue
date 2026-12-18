<script setup lang="ts">
import { ref, computed } from 'vue'
import type { BrowsePayload, Product } from '~/types'
import { relatedTags, CATS } from '~/utils/catalogHelpers'

const props = defineProps<{
  product: Product
}>()

const emit = defineEmits<{
  (e: 'browse', payload: BrowsePayload): void
}>()

const open = ref(false)
const tags = computed(() => relatedTags(props.product))

function goTag() {
  emit('browse', {
    f: props.product.type,
    t: props.product.sub || CATS[props.product.type],
    dept: props.product.d,
    sub: props.product.sub
  })
}
</script>

<template>
  <section class="tg">
    <button class="tog" @click="open = !open">
      {{ open ? 'Daha az göster' : 'Daha fazlasını göster' }}
      <span>{{ open ? '—' : '+' }}</span>
    </button>
    <div v-if="open" class="chips">
      <button v-for="t in tags" :key="t" @click="goTag">{{ t }}</button>
    </div>
  </section>
</template>

<style scoped>
.tg { padding: 50px 20px 10px; }
.tog { text-transform: uppercase; font-size: 12px; }
.tog span { font-size: 16px; margin-left: 4px; }
.chips { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 22px; }
.chips button { border: 1px solid var(--fg); padding: 9px 14px; text-transform: uppercase; font-size: 12px; }
.chips button:hover { background: var(--fg); color: var(--bg); }
</style>
