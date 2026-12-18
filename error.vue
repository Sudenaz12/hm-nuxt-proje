<script setup lang="ts">
import { computed } from 'vue'
import BaseButton from '~/components/atoms/BaseButton.vue'
import BaseLogo from '~/components/atoms/BaseLogo.vue'
import type { NuxtError } from '#app'

const props = defineProps<{
  error: NuxtError
}>()

const isNotFound = computed(() => props.error?.statusCode === 404)

const heading = computed(() =>
  isNotFound.value ? 'Aradığınız sayfa bulunamadı' : 'Beklenmeyen bir hata oluştu'
)

const description = computed(() =>
  isNotFound.value
    ? 'Ulaşmaya çalıştığınız sayfa taşınmış, kaldırılmış veya geçici olarak erişilemiyor olabilir.'
    : props.error?.statusMessage || 'İşleminiz sırasında bir sorun meydana geldi. Lütfen tekrar deneyin.'
)

function goHome() {
  clearError({ redirect: '/' })
}
</script>

<template>
  <div class="error-page">
    <header class="error-page__header">
      <NuxtLink to="/" aria-label="H&M Ana Sayfa" @click.prevent="goHome">
        <BaseLogo />
      </NuxtLink>
    </header>

    <main class="error-page__main">
      <p class="error-page__code">{{ error?.statusCode || 500 }}</p>
      <h1 class="error-page__title">{{ heading }}</h1>
      <p class="error-page__desc">{{ description }}</p>

      <div class="error-page__actions">
        <BaseButton variant="primary" @click="goHome">
          Ana Sayfaya Dön
        </BaseButton>
        <NuxtLink to="/kadin" class="error-page__link" @click.prevent="clearError({ redirect: '/kadin' })">
          Koleksiyonları Keşfet
        </NuxtLink>
      </div>
    </main>
  </div>
</template>

<style scoped>
.error-page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: #fff;
  color: #222;
  font-family: inherit;
}

.error-page__header {
  display: flex;
  justify-content: center;
  padding: 24px 16px;
  border-bottom: 1px solid #ececec;
}

.error-page__main {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 48px 20px;
  max-width: 560px;
  margin: 0 auto;
}

.error-page__code {
  font-size: 56px;
  font-weight: 700;
  letter-spacing: 0.04em;
  color: #e50010;
  margin: 0 0 12px;
  line-height: 1;
}

.error-page__title {
  font-size: 24px;
  font-weight: 600;
  margin: 0 0 12px;
  text-transform: uppercase;
  letter-spacing: 0.03em;
}

.error-page__desc {
  font-size: 14px;
  line-height: 1.6;
  color: #555;
  margin: 0 0 28px;
}

.error-page__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 16px;
}

.error-page__link {
  font-size: 13px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: #222;
  text-decoration: underline;
  text-underline-offset: 4px;
}
</style>
