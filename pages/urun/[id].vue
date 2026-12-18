<script setup lang="ts">
import { ref, computed, watch, onMounted } from 'vue'
import ProductTemplate from '~/components/templates/ProductTemplate.vue'
import ProductGallery from '~/components/organisms/ProductGallery.vue'
import ProductInfo from '~/components/organisms/ProductInfo.vue'
import ProductCarousel from '~/components/organisms/ProductCarousel.vue'
import ProductTags from '~/components/organisms/ProductTags.vue'
import Breadcrumb from '~/components/molecules/Breadcrumb.vue'
import { useCatalogStore } from '~/stores/useCatalogStore'
import { useUiStore } from '~/stores/useUiStore'
import { useProducts } from '~/composables/useProducts'
import { useCart } from '~/composables/useCart'
import { useFavorites } from '~/composables/useFavorites'
import type { BrowsePayload, Product } from '~/types'
import {
  photoCount,
  CATS,
  DEPTS
} from '~/utils/catalogHelpers'
import { ROOTS } from '~/utils/menuData'

const route = useRoute()
const catalogStore = useCatalogStore()

useSeoMeta({
  title: () => {
    const id = Number(route.params.id)
    const p = catalogStore.byId(id)
    return p ? `${p.name} | H&M TR` : 'Ürün Detayı | H&M TR'
  },
  description: () => {
    const id = Number(route.params.id)
    const p = catalogStore.byId(id)
    return p?.description || `${p?.name || 'Ürün'} - H&M Türkiye online mağazası.`
  },
  ogTitle: () => {
    const id = Number(route.params.id)
    const p = catalogStore.byId(id)
    return p ? `${p.name} | H&M TR` : 'Ürün Detayı | H&M TR'
  },
  ogDescription: 'H&M Türkiye online mağazasında beden ve renk seçeneklerini inceleyin.'
})
const uiStore = useUiStore()
const {
  products: allProducts,
  getProductById,
  getColorImages,
  getSimilarProducts,
  getAlsoBoughtProducts,
  getStyleWithProducts
} = useProducts()
const { addToCart } = useCart()
const { favoriteIds, isFavorite, toggleFavorite } = useFavorites()

const productId = computed(() => Number(route.params.id))

const { data: fetchedProduct } = await useFetch<Product>(() => `/api/products/${productId.value}`, {
  key: `product-${productId.value}`
})

const product = computed(() => fetchedProduct.value || getProductById(productId.value))

const colorIdx = ref(catalogStore.colorIdx || 0)

watch(
  () => product.value?.id,
  (id) => {
    colorIdx.value = catalogStore.colorIdx || 0
    catalogStore.colorIdx = 0
    if (id && import.meta.client) window.scrollTo(0, 0)
  },
  { immediate: true }
)

onMounted(() => {
  if (product.value) {
    catalogStore.dept = product.value.d
  }
})

useHead({
  title: computed(() =>
    product.value ? `${product.value.name} - ${CATS[product.value.type] || ''} | H&M TR` : 'Ürün | H&M TR'
  )
})

const images = computed(() => {
  if (!product.value) return []
  return getColorImages(product.value, colorIdx.value).map((img) => img.url)
})

const models = computed(() => (product.value?.model || {})[colorIdx.value] || [])

function handleBrowse(payload: BrowsePayload) {
  catalogStore.browse(payload)
  const targetDept = payload.dept || catalogStore.dept
  navigateTo({
    path: '/' + targetDept,
    query: {
      ...(payload.f ? { cat: payload.f } : {}),
      ...(payload.sub ? { sub: payload.sub } : {})
    }
  })
}

const crumbs = computed(() => {
  const p = product.value
  if (!p) return []
  const c = CATS[p.type] || ''
  const par = p.d === 'home' ? ROOTS.home?.kids.find((g) => g.kids && g.kids.some((k) => k.f === p.type)) : null
  const items: Array<{ t: string; go?: () => void }> = [
    { t: 'Başlangıç sayfası', go: () => navigateTo('/kadin') },
    { t: DEPTS.find((d) => d.k === p.d)?.t || '', go: () => navigateTo('/' + p.d) }
  ]
  if (par && par.t !== c) items.push({ t: par.t, go: () => handleBrowse({ f: par.all, t: par.t, dept: p.d }) })
  if (c) items.push({ t: c, go: () => handleBrowse({ f: p.type, t: c, dept: p.d }) })
  if (p.sub && p.sub !== c) items.push({ t: p.sub, go: () => handleBrowse({ f: p.type, t: p.sub, dept: p.d, sub: p.sub }) })
  return [...items, { t: p.name }]
})

function handleAddToCart(id: number, ci: number, size: string) {
  if (addToCart(id, ci, size)) {
    uiStore.drawer = true
  }
}

function openProduct(id: number, ci = 0) {
  catalogStore.colorIdx = ci
  navigateTo('/urun/' + id)
}
</script>

<template>
  <ProductTemplate v-if="product" :key="product.id">
    <template #gallery>
      <ProductGallery :images="images" :models="models" :portrait="photoCount(product, colorIdx) > 0" />
    </template>
    <template #info>
      <ProductInfo
        :key="product.id"
        :product="product"
        :color-idx="colorIdx"
        :fav="isFavorite(product.id)"
        @update:color-idx="(idx: number) => (colorIdx = idx)"
        @add-to-cart="handleAddToCart"
        @toggle-fav="toggleFavorite"
        @open-store-locator="(id: number, ci: number, sz: string) => uiStore.openStoreLocator(id, ci, sz)"
      />
    </template>
    <template #below>
      <ProductCarousel
        title="Benzer ürünler"
        :products="getSimilarProducts(product)"
        :favs="favoriteIds"
        @open-product="openProduct"
        @toggle-fav="toggleFavorite"
      />
      <ProductCarousel
        title="Bunları da aldılar"
        :products="getAlsoBoughtProducts(product)"
        :favs="favoriteIds"
        @open-product="openProduct"
        @toggle-fav="toggleFavorite"
      />
      <ProductCarousel
        id="style-carousel"
        title="Tarz oluştur"
        :products="getStyleWithProducts(product)"
        :favs="favoriteIds"
        @open-product="openProduct"
        @toggle-fav="toggleFavorite"
      />
      <ProductTags :product="product" @browse="handleBrowse" />
    </template>
    <template #crumb>
      <Breadcrumb :items="crumbs" />
    </template>
  </ProductTemplate>
  <p v-else style="padding: 40px">Ürün bulunamadı.</p>
</template>
