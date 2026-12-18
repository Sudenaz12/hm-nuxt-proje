<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import BaseImage from '~/components/atoms/BaseImage.vue'
import ProductGrid from '~/components/organisms/ProductGrid.vue'
import { useCatalogStore } from '~/stores/useCatalogStore'
import { useUserStore } from '~/stores/useUserStore'
import { CAMPAIGNS, campaignProducts, lookProducts } from '~/utils/campaigns'
import { photoUrl } from '~/utils/photos'
import type { CampaignAgeFilter, CampaignDetail, CampaignLook } from '~/types'

const route = useRoute()
const catalogStore = useCatalogStore()
const userStore = useUserStore()

const campSlug = computed(() => String(route.params.slug || 'parti-sezonu'))
const camp = computed<CampaignDetail>(() => CAMPAIGNS[campSlug.value] || CAMPAIGNS['parti-sezonu'])

useSeoMeta({
  title: () => (camp.value ? `${camp.value.title} | H&M TR` : 'Kampanya | H&M TR'),
  description: () => camp.value?.subtitle || 'H&M Türkiye özel kampanya seçkisi.',
  ogTitle: () => (camp.value ? `${camp.value.title} | H&M TR` : 'Kampanya | H&M TR'),
  ogDescription: () => camp.value?.subtitle || 'H&M Türkiye özel kampanya seçkisi.'
})

const tab = ref<'ilham' | 'koleksiyon'>('ilham')
const activeAgeKey = ref('')
const activeLookIdx = ref(0)

watch(
  [campSlug, () => catalogStore.campAge],
  () => {
    tab.value = 'ilham'
    activeLookIdx.value = 0
    if (camp.value?.isKids && camp.value?.ages?.length) {
      activeAgeKey.value = catalogStore.campAge || camp.value.ages[0].key
    } else {
      activeAgeKey.value = ''
    }
  },
  { immediate: true }
)

const activeAge = computed<CampaignAgeFilter | null>(() => {
  if (!camp.value?.isKids || !camp.value?.ages?.length) return null
  return camp.value.ages.find((a: CampaignAgeFilter) => a.key === activeAgeKey.value) || camp.value.ages[0]
})

const allProducts = computed(() => campaignProducts(camp.value, catalogStore.products, activeAge.value))
const looks = computed(() =>
  (camp.value?.looks || []).map((l: CampaignLook) => ({
    ...l,
    src: photoUrl(l.img),
    items: lookProducts(camp.value, l, catalogStore.products, activeAge.value)
  }))
)

function openLookRow(idx: number) {
  activeLookIdx.value = idx
  if (import.meta.client) {
    const el = document.getElementById('look-row-' + idx)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

function openProduct(id: number, ci = 0) {
  catalogStore.colorIdx = ci
  navigateTo('/urun/' + id)
}
</script>

<template>
  <main class="camp">
    <header class="camp-hd">
      <h1 class="camp-title">{{ camp.title }}</h1>
      <p class="camp-sub">{{ camp.subtitle }}</p>

      <div v-if="camp.isKids && camp.ages?.length" class="age-tabs">
        <button
          v-for="a in camp.ages"
          :key="a.key"
          :class="{ on: activeAge?.key === a.key }"
          @click="activeAgeKey = a.key"
        >
          {{ a.label }}
        </button>
      </div>

      <div class="mode-tabs">
        <button :class="{ on: tab === 'ilham' }" @click="tab = 'ilham'">İLHAM AL</button>
        <button :class="{ on: tab === 'koleksiyon' }" @click="tab = 'koleksiyon'">KOLEKSİYON</button>
      </div>
    </header>

    <section v-if="tab === 'ilham'" class="ilham">
      <div class="look-pair">
        <figure v-for="(lk, idx) in looks" :key="lk.label" class="look-card" @click="openLookRow(idx)">
          <BaseImage :src="lk.src" :alt="lk.label" />
          <span class="look-badge">{{ lk.items.length }} ÜRÜNÜ GÖRÜNTÜLE</span>
          <figcaption>{{ lk.label }}</figcaption>
        </figure>
      </div>

      <div v-for="(lk, idx) in looks" :id="'look-row-' + idx" :key="'row-' + lk.label" class="look-row">
        <div class="look-row-hd">
          <h2>{{ lk.label }}</h2>
          <span>{{ lk.items.length }} ÜRÜN</span>
        </div>
        <ProductGrid
          :products="lk.items"
          :favs="userStore.favs"
          @open-product="openProduct"
          @toggle-fav="(id: number) => userStore.toggleFav(id)"
        />
      </div>
    </section>

    <section v-else class="koleksiyon">
      <div class="col-bar">
        <span>{{ allProducts.length }} ürün</span>
      </div>
      <ProductGrid
        :products="allProducts.slice(0, 24)"
        :favs="userStore.favs"
        @open-product="openProduct"
        @toggle-fav="(id: number) => userStore.toggleFav(id)"
      />
    </section>
  </main>
</template>

<style scoped>
.camp { padding-bottom: 40px; }
.camp-hd { text-align: left; padding: 36px 24px 24px; max-width: 960px; }
.camp-title { font-family: Georgia, 'Times New Roman', serif; font-size: clamp(32px, 5vw, 54px); font-weight: 400; line-height: 1.12; margin: 0 0 12px; color: var(--fg); }
.camp-sub { font-size: 13px; line-height: 1.55; color: var(--mut); margin: 0 0 24px; }
.age-tabs { display: flex; justify-content: flex-start; flex-wrap: wrap; gap: 10px; margin-bottom: 22px; }
.age-tabs button { padding: 8px 16px; border: 1px solid var(--line); font-size: 11px; font-weight: 700; letter-spacing: 0.4px; color: var(--fg); background: var(--bg); }
.age-tabs button.on { border-color: var(--fg); background: var(--fg); color: var(--bg); }
.mode-tabs { display: flex; justify-content: flex-start; gap: 32px; border-bottom: 1px solid var(--line); padding: 0; }
.mode-tabs button { padding: 12px 4px; font-size: 12px; font-weight: 600; letter-spacing: 0.6px; color: var(--mut); border-bottom: 2px solid transparent; }
.mode-tabs button.on { color: var(--fg); font-weight: 700; border-color: var(--fg); }
.look-pair { display: grid; grid-template-columns: 1fr 1fr; gap: 2px; margin-bottom: 36px; }
.look-card { position: relative; margin: 0; aspect-ratio: 4 / 5; background: var(--card); overflow: hidden; cursor: pointer; }
.look-badge { position: absolute; top: 14px; right: 14px; background: rgba(255, 255, 255, 0.94); color: var(--fg); padding: 7px 12px; font-size: 11px; font-weight: 700; letter-spacing: 0.4px; box-shadow: 0 2px 10px rgba(0, 0, 0, 0.12); }
.look-card figcaption { position: absolute; left: 0; right: 0; bottom: 0; padding: 14px 18px; background: linear-gradient(transparent, rgba(0, 0, 0, 0.55)); color: #fff; font-size: 13px; font-weight: 700; letter-spacing: 0.4px; text-transform: uppercase; }
.look-row { margin-top: 28px; }
.look-row-hd { display: flex; justify-content: space-between; align-items: center; padding: 0 24px 12px; }
.look-row-hd h2 { margin: 0; font-size: 13px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.3px; }
.look-row-hd span { font-size: 11px; color: var(--mut); }
.col-bar { padding: 12px 24px; font-size: 12px; color: var(--mut); }
@media (max-width: 760px) { .look-pair { grid-template-columns: 1fr; } }
</style>
