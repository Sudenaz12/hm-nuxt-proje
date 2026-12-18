<script setup lang="ts">
import { ref, computed } from 'vue'
import BaseImage from '../atoms/BaseImage.vue'
import IconButton from '../atoms/IconButton.vue'
import PriceTag from '../atoms/PriceTag.vue'
import type { Product } from '~/types'
import { productImages, angleCount, validColorIndices, tl } from '~/utils/catalogHelpers'

const props = defineProps<{
  product: Product
  fav: boolean
}>()

const emit = defineEmits<{
  (e: 'open', colorIdx: number): void
  (e: 'toggleFav'): void
}>()

const i = ref(0)
const ci = ref(0)
const tip = ref<{ left: string; top: string; transform: string } | null>(null)

const imgs = computed(() => productImages(props.product, ci.value))
const angleCnt = computed(() => angleCount(props.product, ci.value))
const hasMultiAngles = computed(() => angleCnt.value >= 2)
const colorIndices = computed(() => validColorIndices(props.product))
const showSwatches = computed(() => colorIndices.value.length > 1)

function move(e: MouseEvent) {
  const el = e.currentTarget as HTMLElement
  const r = el.getBoundingClientRect()
  const x = Math.max(0, e.clientX - r.left)
  if (hasMultiAngles.value) {
    const maxA = Math.min(3, angleCnt.value)
    i.value = Math.min(maxA - 1, Math.floor((x / r.width) * maxA))
  } else {
    i.value = 0
  }
  tip.value = {
    left: x + 'px',
    top: e.clientY - r.top + 'px',
    transform: `translate(-${(x / r.width) * 100}%, 14px)`
  }
}

function leave() {
  i.value = 0
  tip.value = null
}

function selectColor(idx: number) {
  ci.value = idx
  i.value = 0
}
</script>

<template>
  <article class="card" @click="emit('open', ci)">
    <div class="pic" @mousemove="move" @mouseleave="leave">
      <BaseImage :src="imgs[i]" :alt="product.name" />
      <span v-if="product.size" class="sizebadge">{{ product.size }}</span>
      <i v-if="hasMultiAngles" class="dots">
        <u v-for="n in Math.min(3, angleCnt)" :key="n" :class="{ on: i === n - 1 }" />
      </i>
      <span v-if="tip" class="tip" :style="tip">{{ product.name }}</span>
    </div>
    <IconButton
      class="heart"
      :icon="fav ? '♥' : '♡'"
      :label="fav ? 'Favorilerden çıkar' : 'Favorilere ekle'"
      @click.stop="emit('toggleFav')"
    />
    <div class="info">
      <small v-if="product.brand" class="br">{{ product.brand }}</small>
      <div class="nm">{{ product.name }}</div>
      <PriceTag :value="product.price" :old="product.old" />
      <small v-if="product.isNew" class="nw">Yeni Ürün</small>
      <small v-if="product.pack" class="pk">
        {{ product.pack }} adet | <b>{{ tl(product.price / product.pack) }}</b>/adet
      </small>
      <div v-if="showSwatches" class="sq">
        <i
          v-for="idx in colorIndices.slice(0, 3)"
          :key="product.colors[idx].n"
          :class="{ on: ci === idx }"
          :style="{ background: product.colors[idx].h }"
          :title="product.colors[idx].n"
          @click.stop="selectColor(idx)"
        />
        <small v-if="colorIndices.length > 3">+{{ colorIndices.length - 3 }}</small>
      </div>
    </div>
  </article>
</template>

<style scoped>
.card {
  position: relative;
  cursor: pointer;
}
.pic {
  position: relative;
  aspect-ratio: 3 / 4;
  background: var(--card);
  overflow: hidden;
}
.sizebadge {
  position: absolute;
  left: 0;
  bottom: 0;
  background: var(--bg);
  padding: 3px 8px;
  font-size: 11px;
  color: var(--mut);
}
.tip {
  position: absolute;
  z-index: 3;
  background: var(--bg);
  border: 1px solid var(--fg);
  padding: 4px 10px;
  font-size: 12px;
  white-space: nowrap;
  max-width: 96%;
  overflow: hidden;
  text-overflow: ellipsis;
  pointer-events: none;
}
.nw {
  display: block;
  margin-top: 4px;
  font-size: 11px;
  color: var(--mut);
}
.heart {
  position: absolute;
  right: 12px;
  bottom: 12px;
  font-size: 18px;
}
.info {
  padding: 12px 14px 24px;
}
.br {
  display: block;
  font-size: 10px;
  color: var(--mut);
  text-transform: uppercase;
  margin-bottom: 2px;
  letter-spacing: 0.3px;
}
.nm {
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 0.2px;
  margin-bottom: 3px;
  line-height: 1.35;
}
.pk {
  display: block;
  margin-top: 6px;
  font-size: 11px;
  color: var(--mut);
}
.sq {
  display: flex;
  align-items: center;
  gap: 5px;
  margin-top: 8px;
}
.sq i {
  width: 10px;
  height: 10px;
  border: 1px solid rgba(17, 17, 17, 0.35);
  cursor: pointer;
  transition: transform 0.12s ease, border-color 0.12s ease;
}
.sq i.on {
  border-color: var(--fg);
  outline: 1px solid var(--fg);
  outline-offset: 1px;
}
.sq small {
  font-size: 10px;
  margin-left: 2px;
  color: var(--mut);
}
.dots {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 8px;
  display: flex;
  justify-content: center;
  gap: 4px;
  opacity: 0;
  transition: 0.2s;
  pointer-events: none;
}
.card:hover .dots {
  opacity: 1;
}
.dots u {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #0004;
}
.dots u.on {
  background: var(--fg);
}
</style>
