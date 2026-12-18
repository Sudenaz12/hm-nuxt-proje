<script setup lang="ts">
import { ref, computed } from 'vue'
import BaseButton from '../atoms/BaseButton.vue'
import IconButton from '../atoms/IconButton.vue'
import PriceTag from '../atoms/PriceTag.vue'
import SizeSelector from '../molecules/SizeSelector.vue'
import ColorSwatches from '../molecules/ColorSwatches.vue'
import AccordionItem from '../molecules/AccordionItem.vue'
import SizeGuideDrawer from './SizeGuideDrawer.vue'
import type { Product } from '~/types'
import { sizesOf, productImages, validColorIndices, stockOf, reviewsOf } from '~/utils/catalogHelpers'

const props = defineProps<{
  product: Product
  colorIdx: number
  fav: boolean
}>()

const emit = defineEmits<{
  (e: 'update:colorIdx', idx: number): void
  (e: 'addToCart', id: number, colorIdx: number, size: string): void
  (e: 'toggleFav', id: number): void
  (e: 'openStoreLocator', id: number, colorIdx: number, size: string): void
}>()

const size = ref('')
const err = ref('')
const sizeGuideOpen = ref(false)
const reviewsOpen = ref(false)

const validIndices = computed(() => {
  const idxs = validColorIndices(props.product)
  return idxs.length ? idxs : (props.product.colors || []).map((_, i) => i)
})
const swatches = computed(() => validIndices.value.map((i) => productImages(props.product, i)[0]))
const activeSwatchIdx = computed(() => Math.max(0, validIndices.value.indexOf(props.colorIdx)))
const sizes = computed(() => sizesOf(props.product))
const few = computed(() => sizes.value.some((s) => stockOf(props.product, s) === 1))
const soldOut = computed(() => sizes.value.some((s) => stockOf(props.product, s) === 0))
const simLink = () => {
  if (import.meta.client) document.querySelector('.car')?.scrollIntoView({ behavior: 'smooth' })
}
const inStore = computed(() => props.product.id % 3 !== 0)
const rv = computed(() => reviewsOf(props.product))
const apparel = computed(() => props.product.d !== 'home' && sizes.value[0] !== 'Tek beden' && !/^\d/.test(sizes.value[0]))
const tip = computed(() => ['Bir beden büyüğü', 'Beden tablosuna uygun', 'Bir beden küçüğü'][props.product.id % 3])

function add() {
  if (!size.value) {
    err.value = 'Lütfen bir beden seçin.'
    return
  }
  err.value = ''
  emit('addToCart', props.product.id, props.colorIdx, size.value)
}
</script>

<template>
  <div class="side">
    <h1>
      <span>{{ product.name }}</span>
      <IconButton :icon="fav ? '♥' : '♡'" label="Favori" @click="emit('toggleFav', product.id)" />
    </h1>
    <PriceTag :value="product.price" :old="product.old" />
    <p class="rk">RENK: {{ product.colors?.[colorIdx]?.n || product.colors?.[0]?.n || '' }}</p>
    <ColorSwatches
      :images="swatches"
      :model-value="activeSwatchIdx"
      @update:model-value="(i: number) => emit('update:colorIdx', validIndices[i] ?? 0)"
    />
    <p v-if="few || soldOut" class="few">
      <span v-if="few"><i /> Birkaç parça kaldı</span>
      <a v-if="soldOut" @click="simLink">BENZERLERİNİ GÖRÜNTÜLE</a>
    </p>
    <SizeSelector
      :sizes="sizes"
      :model-value="size"
      :stock="(s: string) => stockOf(product, s)"
      @update:model-value="(s: string) => { size = s; err = '' }"
    />
    <p class="g"><button type="button" class="lnk" @click="sizeGuideOpen = true">BEDEN KILAVUZU</button></p>
    <div v-if="apparel" class="tip">ⓘ&nbsp; Öneri: {{ tip }}</div>
    <BaseButton @click="add">Sepete ekle</BaseButton>
    <div class="err">{{ err }}</div>
    <button
      type="button"
      class="row store-trigger"
      @click="emit('openStoreLocator', product.id, colorIdx, size)"
    >
      <span :class="{ dim: !inStore }">Mağazada Bulun</span>
      <span class="lnk" :class="{ dim: !inStore }">
        {{ inStore ? 'STOK DURUMUNU KONTROL ET' : 'MAĞAZALARDA BULUNMAMAKTADIR.' }}
      </span>
    </button>
    <button v-if="rv" type="button" class="row rev review-trigger" @click="reviewsOpen = true">
      <span>DEĞERLENDİRMELER [{{ rv.n }}]</span><span>★★★★★ {{ rv.avg }}</span>
    </button>
    <div v-if="reviewsOpen && rv" class="review-backdrop" @click.self="reviewsOpen = false">
      <section class="review-modal" role="dialog" aria-modal="true" aria-label="Değerlendirmeler">
        <button type="button" class="review-close" aria-label="Kapat" @click="reviewsOpen = false">✕</button>
        <h2>DEĞERLENDİRMELER</h2>
        <p class="review-product">{{ product.name }}</p>
        <div class="review-summary">
          <strong>{{ rv.avg }}</strong>
          <span aria-label="5 yıldız">★★★★★</span>
          <small>{{ rv.n }} değerlendirme</small>
        </div>
        <p class="review-note">Bu ürün için müşteri değerlendirme özeti.</p>
      </section>
    </div>
    <AccordionItem title="Açıklama ve kalıp">
      Rahat kesim, yumuşak dokulu kumaş. Model 175 cm boyunda ve S beden giymektedir.
    </AccordionItem>
    <AccordionItem :title="product.id % 2 ? 'Materyaller' : 'Malzeme ve bakım'">
      Dış: %100 polyester. Soğuk suda, hassas programda yıkayın.
    </AccordionItem>
    <AccordionItem title="Teslimat ve iadeler">
      Teslimat süresi 2–4 iş günü. 14 gün içinde ücretsiz iade. Tek çekim veya taksitli ödeme seçenekleri mevcuttur.
    </AccordionItem>
    <SizeGuideDrawer v-model="sizeGuideOpen" :product="product" />
  </div>
</template>

<style scoped>
.side { position: sticky; top: calc(var(--hdr) + 12px); align-self: start; padding: 30px 12% 40px; }
h1 { font-size: 14px; font-weight: 400; margin: 0; text-transform: uppercase; display: flex; justify-content: space-between; }
.rk { margin: 22px 0 0; }
.few { display: flex; justify-content: space-between; align-items: center; gap: 8px; margin: 14px 0 8px; font-size: 12px; }
.few i { display: inline-block; width: 5px; height: 5px; background: var(--red); margin-right: 6px; vertical-align: middle; }
.few a { text-decoration: underline; cursor: pointer; margin-left: auto; }
.dim { color: var(--mut); }
.g { text-align: right; margin: 10px 0 14px; }
.tip { background: var(--card); padding: 14px; margin-bottom: 14px; font-size: 13px; }
.err { color: var(--red); height: 18px; margin: 6px 0; font-size: 12px; }
.row { display: flex; justify-content: space-between; align-items: center; padding: 16px 0; font-size: 13px; }
.row u { font-size: 12px; }
.store-trigger, .review-trigger { width: 100%; border: 0; background: transparent; color: inherit; text-align: left; cursor: pointer; }
.store-trigger .lnk { text-decoration: underline; }
.rev { margin-bottom: 14px; }
.row span:first-child { color: var(--mut); }
.review-backdrop { position: fixed; inset: 0; z-index: 220; display: grid; place-items: center; padding: 20px; background: rgba(0, 0, 0, 0.5); }
.review-modal { position: relative; width: min(460px, 100%); padding: 28px; background: var(--bg); color: var(--fg); box-shadow: 0 16px 48px rgba(0, 0, 0, 0.24); }
.review-modal h2 { margin: 0; font-size: 14px; letter-spacing: 0.4px; }
.review-close { position: absolute; top: 16px; right: 16px; font-size: 18px; }
.review-product { margin: 12px 0 22px; color: var(--mut); font-size: 12px; }
.review-summary { display: flex; align-items: center; gap: 10px; }
.review-summary strong { font-size: 32px; font-weight: 400; }
.review-summary span { letter-spacing: 2px; }
.review-summary small { color: var(--mut); }
.review-note { margin: 20px 0 0; font-size: 12px; color: var(--mut); }
@media (max-width: 760px) { .side { position: static; padding: 20px; } }
</style>
