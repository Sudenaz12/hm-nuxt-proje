<script setup lang="ts">
import BaseLogo from '~/components/atoms/BaseLogo.vue'
</script>

<template>
  <div class="account-layout">
    <header class="account-layout__header">
      <div class="account-layout__header-inner">
        <NuxtLink to="/" aria-label="H&M Ana Sayfa">
          <BaseLogo />
        </NuxtLink>
        <nav class="account-layout__nav" aria-label="Hesap Menüsü">
          <NuxtLink to="/hesabim">Genel Bakış</NuxtLink>
          <NuxtLink to="/hesabim/siparislerim">Siparişlerim</NuxtLink>
          <NuxtLink to="/hesabim/adreslerim">Adreslerim</NuxtLink>
          <NuxtLink to="/hesabim/yorumlarim">Yorumlarım</NuxtLink>
          <NuxtLink to="/favoriler">Favorilerim</NuxtLink>
        </nav>
      </div>
    </header>
    <main class="account-layout__main">
      <slot />
    </main>
  </div>
</template>

<style scoped>
.account-layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: #fff;
  color: #222;
}

.account-layout__header {
  border-bottom: 1px solid #e5e5e5;
}

.account-layout__header-inner {
  max-width: 1240px;
  margin: 0 auto;
  padding: 18px 24px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.account-layout__nav {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  font-size: 13px;
  font-weight: 600;
}

.account-layout__nav a {
  color: #222;
  text-decoration: none;
}

.account-layout__nav a.router-link-active {
  text-decoration: underline;
  text-underline-offset: 4px;
}

.account-layout__main {
  flex: 1;
  width: 100%;
  max-width: 1240px;
  margin: 0 auto;
  padding: 32px 24px;
}
</style>
