<script setup lang="ts">
import ProductGrid from '~/components/organisms/ProductGrid.vue'
import { useCatalogStore } from '~/stores/useCatalogStore'
import { useFavorites } from '~/composables/useFavorites'

const catalogStore = useCatalogStore()
const { favoriteIds, favoriteProducts, toggleFavorite } = useFavorites()

useHead({ title: 'Favoriler | H&M TR' })

function openProduct(id: number, ci = 0) {
  catalogStore.colorIdx = ci
  navigateTo('/urun/' + id)
}
</script>

<template>
  <h1 class="pt">Favorilerim ({{ favoriteProducts.length }})</h1>
  <p v-if="!favoriteProducts.length" style="margin: 20px">
    Henüz favori ürününüz yok.
    <NuxtLink class="lnk" :to="'/' + catalogStore.dept">Ürünlere göz at</NuxtLink>
  </p>
  <ProductGrid
    :products="favoriteProducts"
    :favs="favoriteIds"
    @open-product="openProduct"
    @toggle-fav="toggleFavorite"
  />
</template>
