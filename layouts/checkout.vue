<script setup lang="ts">
import BaseLogo from '~/components/atoms/BaseLogo.vue'
</script>

<template>
  <div class="checkout-layout">
    <header class="checkout-layout__header">
      <div class="checkout-layout__header-inner">
        <NuxtLink to="/" aria-label="H&M Ana Sayfa">
          <BaseLogo />
        </NuxtLink>
        <NuxtLink to="/sepet" class="checkout-layout__back">
          Sepete Dön
        </NuxtLink>
      </div>
    </header>
    <main class="checkout-layout__main">
      <slot />
    </main>
  </div>
</template>

<style scoped>
.checkout-layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: #faf9f8;
  color: #222;
}

.checkout-layout__header {
  background: #fff;
  border-bottom: 1px solid #e5e5e5;
}

.checkout-layout__header-inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 18px 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.checkout-layout__back {
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: #222;
  text-decoration: underline;
}

.checkout-layout__main {
  flex: 1;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 32px 24px;
}
</style>
