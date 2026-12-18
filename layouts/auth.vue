<script setup lang="ts">
import BaseLogo from '~/components/atoms/BaseLogo.vue'
</script>

<template>
  <div class="auth-layout">
    <header class="auth-layout__header">
      <NuxtLink to="/" aria-label="H&M Ana Sayfa">
        <BaseLogo />
      </NuxtLink>
    </header>
    <main class="auth-layout__main">
      <slot />
    </main>
    <footer class="auth-layout__footer">
      <p>© {{ new Date().getFullYear() }} H&amp;M Türkiye</p>
    </footer>
  </div>
</template>

<style scoped>
.auth-layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: #fff;
  color: #222;
}

.auth-layout__header {
  display: flex;
  justify-content: center;
  padding: 24px 16px;
  border-bottom: 1px solid #ececec;
}

.auth-layout__main {
  flex: 1;
  width: 100%;
  max-width: 480px;
  margin: 0 auto;
  padding: 32px 16px;
}

.auth-layout__footer {
  text-align: center;
  padding: 20px 16px;
  font-size: 12px;
  color: #666;
  border-top: 1px solid #ececec;
}
</style>
