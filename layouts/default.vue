<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import MainLayout from '~/components/templates/MainLayout.vue'
import { useCatalogStore } from '~/stores/useCatalogStore'
import { useCartStore } from '~/stores/useCartStore'
import { useUserStore } from '~/stores/useUserStore'
import { useUiStore } from '~/stores/useUiStore'
import type { Address, BrowsePayload, DeptKey, FilterState, UserAccount } from '~/types'

const catalogStore = useCatalogStore()
const cartStore = useCartStore()
const userStore = useUserStore()
const uiStore = useUiStore()

const menuDept = ref<DeptKey>(catalogStore.dept)
watch(
  () => catalogStore.dept,
  (d) => {
    menuDept.value = d
  }
)

const cartTotal = computed(() => cartStore.cartTotalFor(catalogStore.products))
const storeLocatorProduct = computed(() =>
  uiStore.storeLocatorProductId ? catalogStore.byId(uiStore.storeLocatorProductId) || null : null
)

function goRoute(r: string) {
  uiStore.closeOverlays()
  if (r === 'sepet') return navigateTo('/sepet')
  if (r === 'favoriler') return navigateTo('/favoriler')
  if (r.startsWith('urun-')) return navigateTo('/urun/' + r.replace('urun-', ''))
  if (r.startsWith('kampanya-')) return navigateTo('/kampanya/' + r.replace('kampanya-', ''))
  return navigateTo('/' + (r || 'kadin'))
}

function hoverDept(d: DeptKey) {
  menuDept.value = d
  uiStore.menuOpen = true
}

function selectDept(d: DeptKey) {
  uiStore.closeOverlays()
  catalogStore.setDept(d)
  navigateTo('/' + d)
}

function handleBrowse(payload: BrowsePayload) {
  uiStore.closeOverlays()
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

function openProduct(id: number) {
  uiStore.closeOverlays()
  navigateTo('/urun/' + id)
}
</script>

<template>
  <MainLayout
    :dept="catalogStore.dept"
    :menu-dept="menuDept"
    :fav-count="userStore.favs.length"
    :cart-count="cartStore.cartCount"
    :user="userStore.user"
    :users="userStore.users"
    :newsletter="userStore.newsletter"
    :region="userStore.region"
    :menu-open="uiStore.menuOpen"
    :search-open="uiStore.search"
    :filter-open="uiStore.filter"
    :login-open="uiStore.login"
    :drawer-open="uiStore.drawer"
    :store-locator-open="uiStore.storeLocator"
    :store-locator-product="storeLocatorProduct"
    :store-locator-color-idx="uiStore.storeLocatorColorIdx"
    :store-locator-size="uiStore.storeLocatorSize"
    :products="catalogStore.products"
    :cart="cartStore.cart"
    :cart-total="cartTotal"
    :addresses="cartStore.addresses"
    :orders="cartStore.orders"
    :fl="catalogStore.fl"
    :bounds="catalogStore.bounds"
    :base-list="catalogStore.baseList"
    :result-count="catalogStore.listing.length"
    @go-home="goRoute('kadin')"
    @go="goRoute"
    @hover-dept="hoverDept"
    @select-dept="selectDept"
    @open-product="openProduct"
    @open-store-locator="uiStore.openStoreLocator()"
    @browse="handleBrowse"
    @update:menu-open="(v: boolean) => (uiStore.menuOpen = v)"
    @update:search-open="(v: boolean) => (uiStore.search = v)"
    @update:filter-open="(v: boolean) => (uiStore.filter = v)"
    @update:login-open="(v: boolean) => (uiStore.login = v)"
    @update:drawer-open="(v: boolean) => (uiStore.drawer = v)"
    @update:store-locator-open="(v: boolean) => (uiStore.storeLocator = v)"
    @update:region="(v: string) => userStore.setRegion(v)"
    @update:fl="(v: FilterState) => (catalogStore.fl = v)"
    @reset-filters="catalogStore.resetFilters()"
    @change-qty="(i: number, d: number) => cartStore.changeQty(i, d)"
    @remove-item="(i: number) => cartStore.removeCartItem(i)"
    @login="(e: string) => userStore.setUser(e)"
    @register="(a: UserAccount) => userStore.registerUser(a)"
    @logout="userStore.logout()"
    @add-address="(a: Omit<Address, 'id'>) => cartStore.addAddress(a)"
    @remove-address="(id: number) => cartStore.removeAddress(id)"
    @set-default-address="(id: number) => cartStore.setDefaultAddress(id)"
  >
    <slot />
  </MainLayout>
</template>
