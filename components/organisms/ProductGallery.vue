<script setup lang="ts">
import { ref } from 'vue'
import BaseImage from '../atoms/BaseImage.vue'
import { VIEWS } from '~/utils/catalogHelpers'

defineProps<{
  images: string[]
  models?: number[]
  portrait?: boolean
}>()

const zoom = ref(-1)

function pan(e: MouseEvent) {
  const el = e.currentTarget as HTMLElement
  const img = el.querySelector('img')
  if (!img) return
  const r = el.getBoundingClientRect()
  img.style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`
}

function shopLook() {
  if (!import.meta.client) return
  ;(document.querySelector('#style-carousel') || document.querySelector('.car'))?.scrollIntoView({ behavior: 'smooth' })
}
</script>
<template>
  <div class="gal" :class="{ p: portrait }">
    <div v-for="(src, i) in images" :key="i" class="g" :class="{ z: zoom === i }" @click="zoom = zoom === i ? -1 : i" @mousemove="pan" @mouseleave="zoom = -1">
      <BaseImage :src="src" /><em v-if="!models?.includes(i)">{{ VIEWS[i] }}</em><button v-else class="inc" @click.stop="shopLook">Ürünleri incele</button>
    </div>
  </div>
</template>
<style scoped>
.gal{display:grid;grid-template-columns:1fr 1fr}.g{position:relative;overflow:hidden;background:var(--art);aspect-ratio:3/4;cursor:zoom-in}
.g:first-child{grid-column:span 2;aspect-ratio:3/2}.g :deep(img){transition:transform .15s}.z{cursor:zoom-out}.z :deep(img){transform:scale(2.2)}
/* gerçek fotoğraflar dikey (2:3) görünür, kırpılmaz */
.gal.p .g,.gal.p .g:first-child{aspect-ratio:2/3;grid-column:auto}
button.inc{position:absolute;right:10px;bottom:10px;background:var(--bg);padding:6px 10px;font-size:11px;text-transform:uppercase}
em{position:absolute;left:10px;bottom:10px;font-style:normal;background:var(--bg);padding:3px 7px;font-size:11px}
</style>
