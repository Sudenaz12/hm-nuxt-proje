<script setup lang="ts">
import { computed } from 'vue'
import BaseButton from '~/components/atoms/BaseButton.vue'
import BaseDivider from '~/components/atoms/BaseDivider.vue'
import { useFavorites } from '~/composables/useFavorites'
import { useToast } from '~/composables/useToast'
import { useCartStore } from '~/stores/useCartStore'
import { useUserStore } from '~/stores/useUserStore'

definePageMeta({
  layout: 'account',
  middleware: 'auth'
})

useSeoMeta({
  title: 'Hesabım | H&M TR',
  description: 'H&M Member hesap özeti, siparişler ve kayıtlı adresler.'
})

const userStore = useUserStore()
const cartStore = useCartStore()
const { favoriteCount } = useFavorites()
const toast = useToast()

const currentAccount = computed(() =>
  userStore.users.find((u) => u.email === userStore.user)
)

function handleLogout() {
  userStore.logout()
  toast.info('Oturum kapatıldı.')
  navigateTo('/giris')
}
</script>

<template>
  <section class="acc-page">
    <div class="acc-head">
      <div>
        <h1>HESABIM</h1>
        <p class="acc-sub">Hoş geldin, {{ currentAccount?.name || userStore.user }}</p>
      </div>
      <BaseButton variant="outline" class="acc-logout" @click="handleLogout">Çıkış Yap</BaseButton>
    </div>

    <BaseDivider />

    <div class="acc-cards">
      <NuxtLink to="/hesabim/siparislerim" class="acc-card">
        <span class="acc-card__num">{{ cartStore.orders.length }}</span>
        <span class="acc-card__label">Siparişlerim</span>
      </NuxtLink>
      <NuxtLink to="/hesabim/adreslerim" class="acc-card">
        <span class="acc-card__num">{{ cartStore.addresses.length }}</span>
        <span class="acc-card__label">Kayıtlı Adres</span>
      </NuxtLink>
      <NuxtLink to="/favoriler" class="acc-card">
        <span class="acc-card__num">{{ favoriteCount }}</span>
        <span class="acc-card__label">Favori Ürün</span>
      </NuxtLink>
      <NuxtLink to="/hesabim/yorumlarim" class="acc-card">
        <span class="acc-card__num">→</span>
        <span class="acc-card__label">Yorumlarım</span>
      </NuxtLink>
    </div>
  </section>
</template>

<style scoped>
.acc-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
}

.acc-head h1 {
  margin: 0 0 6px;
  font-size: 22px;
  font-weight: 700;
}

.acc-sub {
  margin: 0;
  font-size: 14px;
  color: #555;
}

.acc-logout {
  width: auto !important;
  min-width: 130px;
}

.acc-cards {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
}

.acc-card {
  border: 1px solid #e5e5e5;
  padding: 24px 18px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  text-decoration: none;
  color: #222;
  background: #fff;
  min-width: 0;
  overflow: hidden;
  box-sizing: border-box;
}

.acc-card:hover {
  border-color: #222;
}

.acc-card__num {
  font-size: 26px;
  font-weight: 700;
}

.acc-card__label {
  font-size: 13px;
  font-weight: 600;
  text-transform: uppercase;
  overflow-wrap: break-word;
  word-break: break-word;
}

@media (max-width: 768px) {
  .acc-cards {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
