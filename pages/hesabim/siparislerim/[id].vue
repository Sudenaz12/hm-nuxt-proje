<script setup lang="ts">
import { computed } from 'vue'
import BaseButton from '~/components/atoms/BaseButton.vue'
import BaseDivider from '~/components/atoms/BaseDivider.vue'
import BaseTag from '~/components/atoms/BaseTag.vue'
import { useCartStore } from '~/stores/useCartStore'
import type { Order } from '~/types'

definePageMeta({
  layout: 'account',
  middleware: 'auth'
})

const route = useRoute()
const cartStore = useCartStore()

const orderId = computed(() => String(route.params.id || ''))
const order = computed<Order | undefined>(() =>
  cartStore.orders.find((o) => o.id === orderId.value)
)

useSeoMeta({
  title: () => (order.value ? `Sipariş #${order.value.id} | H&M TR` : 'Sipariş Detayı | H&M TR'),
  description: 'Sipariş kalemleri, kargo ve ödeme bilgileri.'
})
</script>

<template>
  <section class="order-detail">
    <NuxtLink to="/hesabim/siparislerim" class="order-detail__back">← Siparişlerime Dön</NuxtLink>

    <div v-if="!order" class="order-detail__empty">
      <h1>Sipariş bulunamadı</h1>
      <p>#{{ orderId }} numaralı sipariş kaydı bulunamadı.</p>
      <BaseButton variant="primary" @click="navigateTo('/hesabim/siparislerim')">
        Tüm Siparişler
      </BaseButton>
    </div>

    <div v-else class="order-detail__card">
      <div class="order-detail__head">
        <div>
          <h1>SİPARİŞ #{{ order.id }}</h1>
          <p class="order-detail__date">{{ new Date(order.date).toLocaleString('tr-TR') }}</p>
        </div>
        <BaseTag variant="dark">{{ order.status }}</BaseTag>
      </div>

      <BaseDivider />

      <div class="order-detail__meta">
        <div>
          <h3>Teslimat Adresi</h3>
          <p>{{ order.address }}</p>
        </div>
        <div>
          <h3>Kargo &amp; Ödeme</h3>
          <p>{{ order.delivery }}</p>
          <p>{{ order.paymentMethod }}</p>
        </div>
      </div>

      <BaseDivider />

      <ul class="order-detail__items">
        <li v-for="(item, idx) in order.items" :key="idx" class="order-detail__item">
          <span>{{ item.name }} ({{ item.color }} / {{ item.size }}) × {{ item.qty }}</span>
          <strong>{{ (item.price * item.qty).toFixed(2) }} TL</strong>
        </li>
      </ul>

      <BaseDivider />

      <div class="order-detail__totals">
        <div><span>Ara Toplam</span><span>{{ order.subtotal.toFixed(2) }} TL</span></div>
        <div v-if="order.discount > 0"><span>İndirim</span><span>-{{ order.discount.toFixed(2) }} TL</span></div>
        <div><span>Kargo</span><span>{{ order.shipping === 0 ? 'Ücretsiz' : `${order.shipping.toFixed(2)} TL` }}</span></div>
        <div class="order-detail__grand"><span>Toplam</span><span>{{ order.total.toFixed(2) }} TL</span></div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.order-detail__back {
  display: inline-block;
  margin-bottom: 16px;
  font-size: 13px;
  font-weight: 600;
  color: #222;
  text-decoration: underline;
}

.order-detail__card,
.order-detail__empty {
  border: 1px solid #e5e5e5;
  padding: 24px;
  background: #fff;
}

.order-detail__empty {
  text-align: center;
}

.order-detail__head {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.order-detail__head h1 {
  margin: 0 0 4px;
  font-size: 20px;
}

.order-detail__date {
  margin: 0;
  font-size: 13px;
  color: #666;
}

.order-detail__meta {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.order-detail__meta h3 {
  margin: 0 0 6px;
  font-size: 13px;
  text-transform: uppercase;
}

.order-detail__meta p {
  margin: 0 0 4px;
  font-size: 13px;
  color: #444;
}

.order-detail__items {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.order-detail__item {
  display: flex;
  justify-content: space-between;
  font-size: 14px;
}

.order-detail__totals {
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 14px;
}

.order-detail__totals > div {
  display: flex;
  justify-content: space-between;
}

.order-detail__grand {
  font-size: 16px;
  font-weight: 700;
  margin-top: 4px;
}
</style>
