<script setup lang="ts">
import SiteHeader from '../organisms/SiteHeader.vue'
import MegaMenu from '../organisms/MegaMenu.vue'
import SiteFooter from '../organisms/SiteFooter.vue'
import SearchPanel from '../organisms/SearchPanel.vue'
import FilterPanel from '../organisms/FilterPanel.vue'
import AuthModal from '../organisms/AuthModal.vue'
import CartList from '../organisms/CartList.vue'
import StoreLocatorModal from '../organisms/StoreLocatorModal.vue'
import SideDrawer from '../molecules/SideDrawer.vue'
import BaseButton from '../atoms/BaseButton.vue'
import type {
  Address,
  BrowsePayload,
  CartItem,
  DeptKey,
  FilterState,
  Order,
  Product,
  UserAccount
} from '~/types'

defineProps<{
  dept: DeptKey
  menuDept: DeptKey
  favCount: number
  cartCount: number
  user: string
  users: UserAccount[]
  newsletter: string
  region: string
  menuOpen: boolean
  searchOpen: boolean
  filterOpen: boolean
  loginOpen: boolean
  drawerOpen: boolean
  storeLocatorOpen: boolean
  storeLocatorProduct?: Product | null
  storeLocatorColorIdx?: number
  storeLocatorSize?: string
  products: Product[]
  cart: CartItem[]
  cartTotal: number
  addresses: Address[]
  orders: Order[]
  fl: FilterState
  bounds: { lo: number; hi: number }
  baseList: Product[]
  resultCount: number
}>()

const emit = defineEmits<{
  (e: 'goHome'): void
  (e: 'go', route: string): void
  (e: 'selectDept', d: DeptKey): void
  (e: 'hoverDept', d: DeptKey): void
  (e: 'openProduct', id: number): void
  (e: 'openStoreLocator'): void
  (e: 'browse', payload: BrowsePayload): void
  (e: 'update:menuOpen', v: boolean): void
  (e: 'update:searchOpen', v: boolean): void
  (e: 'update:filterOpen', v: boolean): void
  (e: 'update:loginOpen', v: boolean): void
  (e: 'update:drawerOpen', v: boolean): void
  (e: 'update:storeLocatorOpen', v: boolean): void
  (e: 'update:region', v: string): void
  (e: 'update:fl', v: FilterState): void
  (e: 'resetFilters'): void
  (e: 'changeQty', index: number, delta: number): void
  (e: 'removeItem', index: number): void
  (e: 'login', email: string): void
  (e: 'register', account: UserAccount): void
  (e: 'logout'): void
  (e: 'addAddress', addr: Omit<Address, 'id'>): void
  (e: 'removeAddress', id: number): void
  (e: 'setDefaultAddress', id: number): void
}>()
</script>

<template>
  <div class="nav-shell" @mouseleave="emit('update:menuOpen', false)">
    <SiteHeader
      :dept="dept"
      :fav-count="favCount"
      :cart-count="cartCount"
      :user="user"
      @go-home="emit('goHome')"
      @hover-dept="(d: DeptKey) => emit('hoverDept', d)"
      @select-dept="(d: DeptKey) => emit('selectDept', d)"
      @open-search="emit('update:searchOpen', true)"
      @open-user="emit('update:loginOpen', true)"
      @go-favs="emit('go', 'favoriler')"
      @go-cart="emit('go', 'sepet')"
    />

    <MegaMenu
      :open="menuOpen"
      :dept="menuDept"
      :products="products"
      @close="emit('update:menuOpen', false)"
      @browse="(p: BrowsePayload) => emit('browse', p)"
      @open-product="(id: number) => emit('openProduct', id)"
      @open-store-locator="emit('openStoreLocator')"
    />
  </div>

  <main><slot /></main>

  <SiteFooter
    :region="region"
    @go="(r: string) => emit('go', r)"
    @open-login="emit('update:loginOpen', true)"
    @open-store-locator="emit('openStoreLocator')"
    @update:region="(v: string) => emit('update:region', v)"
  />

  <SearchPanel
    :model-value="searchOpen"
    :products="products"
    @update:model-value="(v: boolean) => emit('update:searchOpen', v)"
    @open-product="(id: number) => emit('openProduct', id)"
  />

  <FilterPanel
    :model-value="filterOpen"
    :fl="fl"
    :bounds="bounds"
    :base-list="baseList"
    :result-count="resultCount"
    @update:model-value="(v: boolean) => emit('update:filterOpen', v)"
    @update:fl="(v: FilterState) => emit('update:fl', v)"
    @reset="emit('resetFilters')"
  />

  <AuthModal
    :open="loginOpen"
    :user="user"
    :users="users"
    :newsletter="newsletter"
    :addresses="addresses"
    :orders="orders"
    @close="emit('update:loginOpen', false)"
    @login="(e: string) => emit('login', e)"
    @register="(a: UserAccount) => emit('register', a)"
    @logout="emit('logout')"
    @add-address="(a: Omit<Address, 'id'>) => emit('addAddress', a)"
    @remove-address="(id: number) => emit('removeAddress', id)"
    @set-default-address="(id: number) => emit('setDefaultAddress', id)"
  />

  <SideDrawer
    :model-value="drawerOpen"
    :title="'SEPET (' + cartCount + ')'"
    @update:model-value="(v: boolean) => emit('update:drawerOpen', v)"
  >
    <CartList
      :cart="cart"
      :products="products"
      :dept="dept"
      :cart-total="cartTotal"
      @change-qty="(i: number, d: number) => emit('changeQty', i, d)"
      @remove-item="(i: number) => emit('removeItem', i)"
      @open-product="(id: number) => emit('openProduct', id)"
      @continue-shopping="(d: DeptKey) => { emit('update:drawerOpen', false); emit('go', d) }"
    />
    <template #footer>
      <BaseButton @click="emit('update:drawerOpen', false); emit('go', 'sepet')">Sepete git</BaseButton>
    </template>
  </SideDrawer>

  <StoreLocatorModal
    :open="storeLocatorOpen"
    :region="region"
    :product="storeLocatorProduct"
    :color-idx="storeLocatorColorIdx"
    :selected-size="storeLocatorSize"
    @close="emit('update:storeLocatorOpen', false)"
  />
</template>
