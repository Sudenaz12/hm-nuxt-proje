<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import BaseButton from '~/components/atoms/BaseButton.vue'
import BaseSkeleton from '~/components/atoms/BaseSkeleton.vue'
import BaseTag from '~/components/atoms/BaseTag.vue'
import ProductCard from '~/components/molecules/ProductCard.vue'
import QuickViewModal from '~/components/organisms/QuickViewModal.vue'
import { useFavorites } from '~/composables/useFavorites'
import { useToast } from '~/composables/useToast'
import { useCatalogStore } from '~/stores/useCatalogStore'
import type { Product } from '~/types'

interface BrandMeta {
  slug: string
  name: string
  description: string
}

interface BrandApiResponse {
  ok: boolean
  brand: BrandMeta
  total: number
  items: Product[]
}

const BRAND_LIST: BrandMeta[] = [
  { slug: 'hm', name: 'H&M', description: 'Günlük ve sezonluk ana koleksiyon parçaları.' },
  { slug: 'divided', name: 'Divided', description: 'Genç ve dinamik sokak modası.' },
  { slug: 'hm-move', name: 'H&M Move', description: 'Fonksiyonel spor ve aktif yaşam giyimi.' },
  { slug: 'hm-home', name: 'H&M Home', description: 'Ev tekstili, dekorasyon ve sofra ürünleri.' },
  { slug: 'conscious', name: 'Conscious', description: 'Sürdürülebilir ve geri dönüştürülmüş materyaller.' },
  { slug: 'premium-selection', name: 'Premium Selection', description: 'Kaşmir, yün ve ipek gibi seçkin materyaller.' },
  { slug: 'hm-studio', name: 'H&M Studio', description: 'Sınırlı sayıda üretilen tasarımcı koleksiyonları.' },
  { slug: 'hm-edition', name: 'H&M Edition', description: 'Zamansız kesimler ve yüksek işçilik.' },
  { slug: 'essentials', name: 'Essentials', description: 'Her gardırobun temel tamamlayıcı parçaları.' },
  { slug: 'hm-adorables', name: 'H&M Adorables', description: 'Bebek ve çocuklar için yumuşak dokulu özel seri.' }
]

function inferBrand(product: Product): string {
  if (product.brand) return product.brand
  if (product.d === 'home') return 'H&M Home'
  if (product.premium) return 'Premium Selection'
  if (product.type === 'spor-giyim') return 'H&M Move'
  if (product.type === 'h-m-adorables') return 'H&M Adorables'
  if (product.type === 'basic' || product.type === 'basics') return 'Essentials'
  return 'H&M'
}

const route = useRoute()
const config = useRuntimeConfig()
const catalogStore = useCatalogStore()
const { isFavorite, toggleFavorite } = useFavorites()
const toast = useToast()

const brandSlug = computed(() => String(route.params.slug || '').toLocaleLowerCase('tr'))
const fallbackBrand = computed<BrandMeta | undefined>(() =>
  BRAND_LIST.find((b) => b.slug === brandSlug.value)
)

const isLoading = ref(false)
const loadError = ref('')
const apiBrand = ref<BrandMeta | null>(null)
const apiItems = ref<Product[] | null>(null)
const quickViewProduct = ref<Product | null>(null)

async function loadBrand() {
  isLoading.value = true
  loadError.value = ''
  apiBrand.value = null
  apiItems.value = null

  const apiBase = String(config.public.apiBase || 'http://localhost:3001/api')
  try {
    const res = await $fetch<BrandApiResponse>(`${apiBase}/brands/${encodeURIComponent(brandSlug.value)}`)
    if (res?.ok && res.brand) {
      apiBrand.value = res.brand
      apiItems.value = res.items || []
    }
  } catch {
    if (!fallbackBrand.value) {
      loadError.value = `"${brandSlug.value}" markası bulunamadı.`
    }
  } finally {
    isLoading.value = false
  }
}

watch(brandSlug, () => {
  loadBrand()
}, { immediate: true })

const brand = computed<BrandMeta | null>(() => apiBrand.value || fallbackBrand.value || null)

const products = computed<Product[]>(() => {
  if (apiItems.value) return apiItems.value
  if (!brand.value) return []
  return catalogStore.products
    .filter((p) => inferBrand(p) === brand.value?.name)
    .slice(0, 24)
})

useSeoMeta({
  title: () => (brand.value ? `${brand.value.name} | H&M TR` : 'Marka | H&M TR'),
  description: () => brand.value?.description || 'H&M Türkiye alt marka ve özel koleksiyon ürünleri.',
  ogTitle: () => (brand.value ? `${brand.value.name} Koleksiyonu | H&M TR` : 'Marka Koleksiyonu | H&M TR'),
  ogDescription: () => brand.value?.description || 'H&M Türkiye seçkin marka koleksiyonlarını keşfedin.'
})

function handleToggleFav(id: number) {
  const wasFav = isFavorite(id)
  toggleFavorite(id)
  toast.info(wasFav ? 'Favorilerden çıkarıldı.' : 'Favorilere eklendi.')
}
</script>

<template>
  <section class="brand-page">
    <nav class="brand-nav" aria-label="Markalar">
      <NuxtLink
        v-for="item in BRAND_LIST"
        :key="item.slug"
        :to="`/marka/${item.slug}`"
        class="brand-pill"
        :class="{ 'brand-pill--active': item.slug === brandSlug }"
      >
        {{ item.name }}
      </NuxtLink>
    </nav>

    <header v-if="brand" class="brand-head">
      <BaseTag variant="dark">MARKA / KOLEKSİYON</BaseTag>
      <h1 class="brand-head__title">{{ brand.name }}</h1>
      <p class="brand-head__desc">{{ brand.description }}</p>
    </header>

    <div v-if="isLoading && !products.length" class="brand-grid">
      <BaseSkeleton v-for="i in 8" :key="i" height="320px" />
    </div>

    <div v-else-if="loadError && !brand" class="brand-state">
      <h2>Marka bulunamadı</h2>
      <p>{{ loadError }}</p>
      <div class="brand-state__actions">
        <BaseButton variant="outline" class="brand-btn" @click="loadBrand">Tekrar Dene</BaseButton>
        <BaseButton variant="solid" class="brand-btn" @click="navigateTo('/')">Ana Sayfaya Dön</BaseButton>
      </div>
    </div>

    <div v-else-if="!products.length" class="brand-state">
      <h2>Bu markada henüz ürün listelenmiyor</h2>
      <p>{{ brand?.name }} koleksiyonu için aktif ürün bulunamadı. Diğer markaları inceleyebilirsiniz.</p>
      <BaseButton variant="solid" class="brand-btn" @click="navigateTo('/arama')">Tüm Ürünleri Ara</BaseButton>
    </div>

    <div v-else>
      <p class="brand-count">{{ products.length }} ürün listeleniyor</p>
      <div class="brand-grid">
        <div v-for="item in products" :key="item.id" class="brand-card-wrap">
          <ProductCard
            :product="item"
            :is-fav="isFavorite(item.id)"
            @open="navigateTo(`/urun/${item.id}`)"
            @toggle-fav="handleToggleFav(item.id)"
          />
          <button type="button" class="brand-qv-btn" @click="quickViewProduct = item">
            Hızlı Önizleme
          </button>
        </div>
      </div>
    </div>

    <QuickViewModal
      :open="Boolean(quickViewProduct)"
      :product="quickViewProduct"
      @close="quickViewProduct = null"
    />
  </section>
</template>

<style scoped>
.brand-page {
  max-width: 1320px;
  margin: 0 auto;
  padding: 28px 20px 64px;
}

.brand-nav {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 24px;
}

.brand-pill {
  padding: 7px 14px;
  border: 1px solid #d4d4d4;
  background: #fff;
  color: #222;
  font-size: 12px;
  font-weight: 600;
  text-decoration: none;
}

.brand-pill--active {
  background: #222;
  border-color: #222;
  color: #fff;
}

.brand-head {
  margin-bottom: 24px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;
}

.brand-head__title {
  margin: 0;
  font-size: 28px;
  font-weight: 700;
  letter-spacing: 0.03em;
}

.brand-head__desc {
  margin: 0;
  font-size: 14px;
  color: #555;
}

.brand-count {
  font-size: 13px;
  color: #555;
  margin: 0 0 16px;
}

.brand-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 18px;
}

.brand-card-wrap {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.brand-qv-btn {
  border: 1px solid #e0e0e0;
  background: #fff;
  color: #222;
  padding: 7px 10px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
}

.brand-qv-btn:hover {
  border-color: #222;
}

.brand-state {
  text-align: center;
  padding: 56px 20px;
  border: 1px solid #ececec;
}

.brand-state__actions {
  display: flex;
  justify-content: center;
  gap: 12px;
  margin-top: 16px;
}

.brand-btn {
  width: auto !important;
  min-width: 160px;
}

@media (max-width: 1024px) {
  .brand-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
