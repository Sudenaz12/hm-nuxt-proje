<script setup lang="ts">
import { onMounted } from 'vue'
import ToastContainer from '~/components/organisms/ToastContainer.vue'
import type { Campaign, DeptKey, Product } from '~/types'
import { useCatalogStore } from '~/stores/useCatalogStore'
import { useCartStore } from '~/stores/useCartStore'
import { useUserStore } from '~/stores/useUserStore'

const route = useRoute()
const catalogStore = useCatalogStore()
const cartStore = useCartStore()
const userStore = useUserStore()

const routeDept = route.params.dept as string | undefined
if (routeDept && ['kadin', 'erkek', 'cocuk', 'home'].includes(routeDept)) {
  catalogStore.setDept(routeDept as DeptKey)
}

const [{ data: productsData }, { data: campaignsData }] = await Promise.all([
  useFetch<Product[]>('/api/products', { key: 'all-products' }),
  useFetch<Record<string, Campaign>>('/api/campaigns', { key: 'all-campaigns' })
])

if (productsData.value && !catalogStore.products.length) {
  catalogStore.setProducts(productsData.value)
}
if (campaignsData.value) {
  catalogStore.setCampaigns(campaignsData.value)
}

onMounted(() => {
  cartStore.hydrate()
  userStore.hydrate()
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
  <ToastContainer />
</template>
