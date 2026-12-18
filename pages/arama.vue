<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import BaseButton from '~/components/atoms/BaseButton.vue'
import BaseInput from '~/components/atoms/BaseInput.vue'
import BaseSkeleton from '~/components/atoms/BaseSkeleton.vue'
import ProductCard from '~/components/molecules/ProductCard.vue'
import QuickViewModal from '~/components/organisms/QuickViewModal.vue'
import { useFavorites } from '~/composables/useFavorites'
import { useToast } from '~/composables/useToast'
import { useCatalogStore } from '~/stores/useCatalogStore'
import type { DeptKey, Product } from '~/types'

const route = useRoute()
const router = useRouter()
const catalogStore = useCatalogStore()
const { isFavorite, toggleFavorite } = useFavorites()
const toast = useToast()

const query = ref(String(route.query.q || ''))
const selectedDept = ref<'all' | DeptKey>('all')
const sortBy = ref<'rec' | 'low' | 'high' | 'new'>('rec')
const quickViewProduct = ref<Product | null>(null)
const isLoading = ref(false)
const loadError = ref('')

watch(
  () => route.query.q,
  (val) => {
    query.value = String(val || '')
  }
)

useSeoMeta({
  title: () => (query.value ? `"${query.value}" Arama Sonuçları | H&M TR` : 'Ürün Ara | H&M TR'),
  description: 'H&M Türkiye kataloğunda kadın, erkek, çocuk ve ev ürünlerini arayın.',
  ogTitle: () => (query.value ? `"${query.value}" | H&M TR` : 'Ürün Ara | H&M TR'),
  ogDescription: 'H&M Türkiye online mağazasında binlerce ürünü keşfedin.'
})

const filteredProducts = computed<Product[]>(() => {
  const q = query.value.trim().toLocaleLowerCase('tr')
  let list = catalogStore.products

  if (selectedDept.value !== 'all') {
    list = list.filter((p) => p.d === selectedDept.value)
  }

  if (q) {
    list = list.filter((p) => {
      const hay = `${p.name} ${p.type} ${p.sub || ''} ${p.brand || ''} ${p.d}`.toLocaleLowerCase('tr')
      return hay.includes(q)
    })
  }

  const copy = [...list]
  if (sortBy.value === 'low') copy.sort((a, b) => a.price - b.price)
  else if (sortBy.value === 'high') copy.sort((a, b) => b.price - a.price)
  else if (sortBy.value === 'new') copy.sort((a, b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)))
  return copy.slice(0, 60)
})

function submitSearch() {
  router.replace({ query: query.value.trim() ? { q: query.value.trim() } : {} })
}

function handleToggleFav(id: number) {
  const wasFav = isFavorite(id)
  toggleFavorite(id)
  toast.info(wasFav ? 'Favorilerden çıkarıldı.' : 'Favorilere eklendi.')
}

async function retryLoad() {
  loadError.value = ''
  isLoading.value = true
  try {
    const data = await $fetch<Product[]>('/api/products')
    catalogStore.setProducts(data)
  } catch {
    loadError.value = 'Ürünler yüklenirken bir hata oluştu.'
  } finally {
    isLoading.value = false
  }
}
</script>

<template>
  <section class="search-page">
    <header class="search-page__head">
      <h1 class="search-page__title">ÜRÜN ARAMA</h1>
      <form class="search-page__form" @submit.prevent="submitSearch">
        <BaseInput v-model="query" placeholder="Ürün, kategori veya renk ara..." />
        <BaseButton type="submit" variant="solid" class="search-page__submit">Ara</BaseButton>
      </form>

      <div class="search-page__filters">
        <div class="search-page__depts">
          <button
            v-for="opt in [
              { k: 'all', l: 'Tümü' },
              { k: 'kadin', l: 'Kadın' },
              { k: 'erkek', l: 'Erkek' },
              { k: 'cocuk', l: 'Çocuk' },
              { k: 'home', l: 'Home' }
            ]"
            :key="opt.k"
            type="button"
            class="dept-pill"
            :class="{ 'dept-pill--active': selectedDept === opt.k }"
            @click="selectedDept = opt.k as 'all' | DeptKey"
          >
            {{ opt.l }}
          </button>
        </div>

        <select v-model="sortBy" class="search-page__sort" aria-label="Sıralama">
          <option value="rec">Önerilen</option>
          <option value="new">En Yeniler</option>
          <option value="low">Fiyat: Artan</option>
          <option value="high">Fiyat: Azalan</option>
        </select>
      </div>
    </header>

    <div v-if="isLoading" class="search-page__grid">
      <BaseSkeleton v-for="i in 8" :key="i" height="320px" />
    </div>

    <div v-else-if="loadError" class="search-page__state">
      <p>{{ loadError }}</p>
      <BaseButton variant="primary" @click="retryLoad">Tekrar Dene</BaseButton>
    </div>

    <div v-else-if="!filteredProducts.length" class="search-page__state">
      <h2>Sonuç bulunamadı</h2>
      <p>"{{ query }}" aramasına uygun ürün bulunamadı. Farklı bir anahtar kelime deneyebilirsiniz.</p>
      <BaseButton variant="secondary" @click="query = ''; selectedDept = 'all'; submitSearch()">
        Filtreleri Temizle
      </BaseButton>
    </div>

    <div v-else>
      <p class="search-page__count">{{ filteredProducts.length }} ürün listeleniyor</p>
      <div class="search-page__grid">
        <div v-for="item in filteredProducts" :key="item.id" class="search-card-wrap">
          <ProductCard
            :product="item"
            :is-fav="isFavorite(item.id)"
            @open="navigateTo(`/urun/${item.id}`)"
            @toggle-fav="handleToggleFav(item.id)"
          />
          <button type="button" class="qv-trigger" @click="quickViewProduct = item">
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
.search-page {
  max-width: 1320px;
  margin: 0 auto;
  padding: 28px 20px 64px;
}

.search-page__head {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-bottom: 28px;
}

.search-page__title {
  margin: 0;
  font-size: 24px;
  font-weight: 700;
  letter-spacing: 0.04em;
}

.search-page__form {
  display: flex;
  gap: 10px;
  max-width: 560px;
}

.search-page__submit {
  width: auto !important;
  min-width: 110px;
  border: 1px solid #222;
}

.search-page__filters {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
}

.search-page__depts {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.dept-pill {
  padding: 7px 14px;
  border: 1px solid #d4d4d4;
  background: #fff;
  color: #222;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
}

.dept-pill--active {
  background: #222;
  border-color: #222;
  color: #fff;
}

.search-page__sort {
  padding: 8px 12px;
  border: 1px solid #ccc;
  background: #fff;
  font-size: 13px;
}

.search-page__count {
  font-size: 13px;
  color: #555;
  margin-bottom: 16px;
}

.search-page__grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 18px;
}

.search-card-wrap {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.qv-trigger {
  border: 1px solid #e0e0e0;
  background: #fff;
  color: #222;
  padding: 7px 10px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
}

.qv-trigger:hover {
  border-color: #222;
}

.search-page__state {
  text-align: center;
  padding: 64px 20px;
  border: 1px solid #ececec;
}

@media (max-width: 1024px) {
  .search-page__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
