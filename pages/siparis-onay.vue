<script setup lang="ts">
import { computed } from 'vue'
import BaseButton from '~/components/atoms/BaseButton.vue'
import BaseDivider from '~/components/atoms/BaseDivider.vue'
import BaseIcon from '~/components/atoms/BaseIcon.vue'
import { useCartStore } from '~/stores/useCartStore'
import type { Order } from '~/types'

definePageMeta({
  layout: 'checkout'
})

useSeoMeta({
  title: 'Sipariş Onayı | H&M TR',
  description: 'Sipariş detaylarınız ve teslimat özeti.'
})

const route = useRoute()
const cartStore = useCartStore()

const orderId = computed(() => String(route.query.id || ''))
const order = computed<Order | undefined>(() =>
  cartStore.orders.find((o) => o.id === orderId.value) || cartStore.orders[0]
)
</script>

<template>
  <section class="confirm-page">
    <div v-if="!order" class="confirm-card confirm-card--empty">
      <h1>Sipariş bulunamadı</h1>
      <p>Görüntülenecek bir sipariş kaydı bulunamadı.</p>
      <BaseButton variant="primary" @click="navigateTo('/')">Alışverişe Devam Et</BaseButton>
    </div>

    <div v-else class="confirm-card">
      <div class="confirm-badge">
        <BaseIcon name="check" :size="24" />
      </div>
      <h1>SİPARİŞİNİZ ALINDI</h1>
      <p class="confirm-sub">
        Sipariş Numarası: <strong>{{ order.id }}</strong> · Durum: <strong>{{ order.status }}</strong>
      </p>

      <BaseDivider />

      <div class="confirm-meta">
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

      <ul class="confirm-items">
        <li v-for="(item, idx) in order.items" :key="idx" class="confirm-item">
          <span>{{ item.name }} ({{ item.color }} / {{ item.size }}) × {{ item.qty }}</span>
          <strong>{{ (item.price * item.qty).toFixed(2) }} TL</strong>
        </li>
      </ul>

      <BaseDivider />

      <div class="confirm-total">
        <span>Toplam Ödenen</span>
        <strong>{{ order.total.toFixed(2) }} TL</strong>
      </div>

      <div class="confirm-actions">
        <BaseButton variant="secondary" @click="navigateTo('/hesabim/siparislerim')">
          Siparişlerime Git
        </BaseButton>
        <BaseButton variant="primary" @click="navigateTo('/')">
          Alışverişe Devam Et
        </BaseButton>
      </div>
    </div>
  </section>
</template>

<style scoped>
.confirm-page {
  max-width: 720px;
  margin: 0 auto;
}

.confirm-card {
  background: #fff;
  border: 1px solid #e5e5e5;
  padding: 32px;
}

.confirm-card--empty {
  text-align: center;
}

.confirm-badge {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: #2e7d32;
  color: #fff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 14px;
}

.confirm-card h1 {
  margin: 0 0 8px;
  font-size: 22px;
  font-weight: 700;
}

.confirm-sub {
  margin: 0;
  font-size: 14px;
  color: #555;
}

.confirm-meta {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.confirm-meta h3 {
  margin: 0 0 6px;
  font-size: 13px;
  text-transform: uppercase;
}

.confirm-meta p {
  margin: 0 0 4px;
  font-size: 13px;
  color: #444;
}

.confirm-items {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.confirm-item,
.confirm-total {
  display: flex;
  justify-content: space-between;
  font-size: 14px;
}

.confirm-total {
  font-size: 16px;
  font-weight: 700;
}

.confirm-actions {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 24px;
}

@media (max-width: 600px) {
  .confirm-meta {
    grid-template-columns: 1fr;
  }
}
</style>
