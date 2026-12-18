<script setup lang="ts">
import { ref } from 'vue'
import BaseImage from '../atoms/BaseImage.vue'
import type { BrowsePayload, Campaign, DeptKey, Product, PromoBannerItem } from '~/types'
import { productImages } from '~/utils/catalogHelpers'
import { slug } from '~/utils/menuData'
import { photoUrl } from '~/utils/photos'

const props = defineProps<{
  dept: DeptKey
  main?: PromoBannerItem
  hero?: PromoBannerItem[]
  cols?: PromoBannerItem[]
  products: Product[]
  campaigns: Record<string, Campaign>
}>()

const emit = defineEmits<{
  (e: 'openProduct', id: number): void
  (e: 'browse', payload: BrowsePayload): void
  (e: 'openCampaign', slug: string, ageKey?: string): void
}>()

const openAgeKey = ref('')

const openCol = (c: PromoBannerItem) => {
  if (c.cat) {
    emit('browse', { f: slug(c.cat), t: c.cat, dept: props.dept })
  } else if (c.id) {
    emit('openProduct', c.id)
  }
}

function srcOf(item?: PromoBannerItem): string {
  if (item?.img) return photoUrl(item.img)
  const p = props.products.find((x) => x.id === item?.id)
  return p ? productImages(p, 0)[0] : ''
}

function openItem(item?: PromoBannerItem) {
  if (item?.camp) {
    emit('openCampaign', item.camp)
  } else if (item?.id) {
    emit('openProduct', item.id)
  } else {
    emit('browse', { f: 'yeni', t: 'Parti Sezonu', dept: props.dept })
  }
}

function toggleAge(key: string) {
  openAgeKey.value = openAgeKey.value === key ? '' : key
}

function ageOptions(item?: PromoBannerItem) {
  const c = item?.camp && props.campaigns[item.camp]
  return (
    (c && c.ages) || [
      { key: 'kiz-2-8', label: 'KIZ 2-8 YAŞ' },
      { key: 'erkek-2-8', label: 'ERKEK 2-8 YAŞ' },
      { key: 'kiz-9-14', label: 'KIZ 9-14 YAŞ' },
      { key: 'erkek-9-14', label: 'ERKEK 9-14 YAŞ' }
    ]
  )
}
</script>

<template>
  <section>
    <figure v-if="main" class="main-hero" @click="openItem(main)">
      <BaseImage :src="srcOf(main)" />
      <span v-if="main.tag" class="price-pin" :style="{ top: main.tag.top, left: main.tag.left }">
        <i class="pin-ic">▫</i> {{ main.tag.price }}
      </span>
      <template v-if="dept === 'cocuk'">
        <button
          class="age-toggle"
          :aria-label="openAgeKey === 'main' ? 'Yaş seçimini kapat' : 'Yaş seçimi aç'"
          @click.stop="toggleAge('main')"
        >{{ openAgeKey === 'main' ? '−' : '+' }}</button>
        <div v-if="openAgeKey === 'main'" class="age-box" @click.stop>
          <button
            v-for="opt in ageOptions(main)"
            :key="opt.key"
            class="age-opt"
            @click="emit('openCampaign', main.camp, opt.key)"
          >{{ opt.label }}</button>
        </div>
      </template>
      <figcaption><span>{{ main.t || 'PARTİ SEZONU' }}</span><span>→</span></figcaption>
    </figure>

    <div class="hero">
      <figure v-for="(h, idx) in hero" :key="h.id + '-' + idx" @click="openItem(h)">
        <BaseImage :src="srcOf(h)" />
        <span v-if="h.tag" class="price-pin" :style="{ top: h.tag.top, left: h.tag.left }">
          <i class="pin-ic">▫</i> {{ h.tag.price }}
        </span>
        <template v-if="dept === 'cocuk'">
          <button
            class="age-toggle"
            :aria-label="openAgeKey === 'hero-' + idx ? 'Yaş seçimini kapat' : 'Yaş seçimi aç'"
            @click.stop="toggleAge('hero-' + idx)"
          >{{ openAgeKey === 'hero-' + idx ? '−' : '+' }}</button>
          <div v-if="openAgeKey === 'hero-' + idx" class="age-box" @click.stop>
            <button
              v-for="opt in ageOptions(h)"
              :key="opt.key"
              class="age-opt"
              @click="emit('openCampaign', h.camp, opt.key)"
            >{{ opt.label }}</button>
          </div>
        </template>
        <figcaption><span>{{ h.t }}</span><span>→</span></figcaption>
      </figure>
    </div>

    <slot />

    <h2>SEÇİLİ KOLEKSİYONLAR</h2>
    <div class="cols">
      <figure v-for="c in cols" :key="c.t" @click="openCol(c)">
        <div class="im"><BaseImage :src="srcOf(c)" /></div>
        <div class="cap"><p>{{ c.t }}</p><small class="lnk">KEŞFET</small></div>
      </figure>
    </div>
  </section>
</template>

<style scoped>
figure { margin: 0; cursor: pointer; background: var(--art); }
.main-hero { position: relative; width: 100%; aspect-ratio: 16 / 9; max-height: 76vh; overflow: hidden; }
.main-hero :deep(img) { object-position: center 20%; }
.hero :deep(img) { object-position: center 18%; }
.hero { display: grid; grid-template-columns: 1fr 1fr; gap: 2px; margin-top: 2px; }
.hero figure { position: relative; height: min(62vh, 540px); overflow: hidden; }
.price-pin { position: absolute; transform: translate(-50%, -50%); background: #fff; color: #111; padding: 4px 8px; font-size: 11px; font-weight: 700; letter-spacing: 0.2px; display: inline-flex; align-items: center; gap: 5px; box-shadow: 0 2px 8px rgba(0, 0, 0, 0.18); pointer-events: none; white-space: nowrap; }
.pin-ic { font-style: normal; font-size: 10px; opacity: 0.7; }
.age-toggle { position: absolute; right: 14px; bottom: 56px; z-index: 4; width: 34px; height: 34px; background: rgba(255, 255, 255, 0.94); color: var(--fg); border: 1px solid var(--line); display: grid; place-items: center; font-size: 18px; font-weight: 400; line-height: 1; box-shadow: 0 2px 8px rgba(0, 0, 0, 0.14); }
.age-toggle:hover { background: var(--fg); color: var(--bg); }
.age-box { position: absolute; right: 14px; bottom: 96px; z-index: 5; background: rgba(255, 255, 255, 0.97); border: 1px solid var(--fg); min-width: 170px; display: flex; flex-direction: column; box-shadow: 0 6px 20px rgba(0, 0, 0, 0.18); }
.age-opt { padding: 10px 14px; text-align: left; font-size: 11px; font-weight: 700; letter-spacing: 0.4px; text-transform: uppercase; border-bottom: 1px solid var(--line); color: var(--fg); }
.age-opt:last-child { border-bottom: 0; }
.age-opt:hover { background: var(--fg); color: var(--bg); }
figcaption { position: absolute; left: 0; right: 0; bottom: 0; background: var(--bg); padding: 14px 20px; text-transform: uppercase; display: flex; justify-content: space-between; align-items: center; font-weight: 700; font-size: 13px; }
h2 { font-size: 12px; font-weight: 700; margin: 40px 24px 14px; text-transform: uppercase; }
.cols { display: grid; grid-template-columns: 1fr 1fr; gap: 2px; max-width: 880px; margin: 0 auto; }
.im { aspect-ratio: 2 / 3; background: var(--art); }
.cap { padding: 10px 12px 16px; background: var(--bg); }
.cap p { margin: 0 0 4px; font-size: 13px; }
@media (max-width: 760px) {
  .hero { grid-template-columns: 1fr; }
  .main-hero { height: min(62vh, 480px); }
}
</style>
