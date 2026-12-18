<script setup lang="ts">
import CartRow from '../molecules/CartRow.vue'
import PriceTag from '../atoms/PriceTag.vue'
import type { CartItem, DeptKey, Product } from '~/types'
import { productImages } from '~/utils/catalogHelpers'

const props = defineProps<{
  cart: CartItem[]
  products: Product[]
  dept: DeptKey
  cartTotal: number
}>()

const emit = defineEmits<{
  (e: 'changeQty', index: number, delta: number): void
  (e: 'removeItem', index: number): void
  (e: 'openProduct', id: number): void
  (e: 'continueShopping', dept: DeptKey): void
}>()

const findProduct = (id: number) => props.products.find((p) => p.id === id)
</script>

<template>
  <div>
    <p v-if="!cart.length">
      Sepetiniz boş.
      <a class="lnk" @click="emit('continueShopping', dept)">Alışverişe devam et</a>
    </p>
    <template v-for="(l, i) in cart" :key="`${l.id}-${l.color}-${l.size}`">
      <CartRow
        v-if="findProduct(l.id)"
        :image="productImages(findProduct(l.id)!, l.color)[0]"
        :name="findProduct(l.id)!.name"
        :variant="(findProduct(l.id)!.colors?.[l.color]?.n || findProduct(l.id)!.colors?.[0]?.n || '') + ' · ' + l.size"
        :total="findProduct(l.id)!.price * l.qty"
        :qty="l.qty"
        @change="(d: number) => emit('changeQty', i, d)"
        @remove="emit('removeItem', i)"
        @open="emit('openProduct', l.id)"
      />
    </template>
    <div v-if="cart.length" class="t">
      <b>Toplam</b>
      <PriceTag :value="cartTotal" />
    </div>
  </div>
</template>

<style scoped>
.t { display: flex; justify-content: space-between; margin-top: 20px; font-size: 15px; }
</style>
