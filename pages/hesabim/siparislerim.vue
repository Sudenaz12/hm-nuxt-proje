<script setup lang="ts">
import BaseButton from '~/components/atoms/BaseButton.vue'
import BaseTag from '~/components/atoms/BaseTag.vue'
import { useCartStore } from '~/stores/useCartStore'

definePageMeta({
  layout: 'account',
  middleware: 'auth'
})

useSeoMeta({
  title: 'Siparişlerim | H&M TR',
  description: 'Geçmiş ve aktif H&M siparişlerinizi görüntüleyin.'
})

const cartStore = useCartStore()
</script>

<template>
  <section class="orders-page">
    <h1>SİPARİŞLERİM</h1>

    <div v-if="!cartStore.orders.length" class="orders-empty">
      <p>Henüz oluşturulmuş bir siparişiniz bulunmuyor.</p>
      <BaseButton variant="primary" @click="navigateTo('/kadin')">Alışverişe Başla</BaseButton>
    </div>

    <div v-else class="orders-list">
      <article v-for="order in cartStore.orders" :key="order.id" class="order-card">
        <div class="order-card__top">
          <div>
            <strong>Sipariş #{{ order.id }}</strong>
            <p class="order-card__date">{{ new Date(order.date).toLocaleDateString('tr-TR') }}</p>
          </div>
          <BaseTag variant="dark">{{ order.status }}</BaseTag>
        </div>

        <div class="order-card__bottom">
          <span>{{ order.items.length }} ürün · Toplam: <strong>{{ order.total.toFixed(2) }} TL</strong></span>
          <NuxtLink :to="`/hesabim/siparislerim/${order.id}`" class="order-card__link">
            Detayları Gör →
          </NuxtLink>
        </div>
      </article>
    </div>
  </section>
</template>

<style scoped>
.orders-page h1 {
  margin: 0 0 20px;
  font-size: 22px;
  font-weight: 700;
}

.orders-empty {
  border: 1px solid #e5e5e5;
  padding: 40px 20px;
  text-align: center;
}

.orders-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.order-card {
  border: 1px solid #e5e5e5;
  padding: 18px 20px;
  background: #fff;
}

.order-card__top,
.order-card__bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
}

.order-card__top {
  margin-bottom: 12px;
}

.order-card__date {
  margin: 4px 0 0;
  font-size: 12px;
  color: #666;
}

.order-card__bottom {
  font-size: 14px;
}

.order-card__link {
  color: #222;
  font-weight: 600;
  text-decoration: underline;
}
</style>
