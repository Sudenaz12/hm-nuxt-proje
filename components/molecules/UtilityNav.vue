<script setup>
import IconButton from '../atoms/IconButton.vue'; import CountBadge from '../atoms/CountBadge.vue'
defineProps({ favs: Number, cart: Number, user: String }); defineEmits(['search', 'user', 'favs', 'cart'])
</script>
<template>
  <div class="u">
    <IconButton label="Ara" @click="$emit('search')">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
    </IconButton>
    <IconButton :label="user || 'Oturum aç'" @click="$emit('user')">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4" /><path d="M4 20c0-3.3 3.6-6 8-6s8 2.7 8 6" /><circle v-if="user" cx="19" cy="5" r="2.2" fill="currentColor" stroke="none" /></svg>
    </IconButton>
    <IconButton label="Favoriler" @click="$emit('favs')">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20.5s-7.5-4.7-9.2-9.4C1.6 7.8 4 4.5 7.4 4.5c2 0 3.7 1.1 4.6 2.7.9-1.6 2.6-2.7 4.6-2.7 3.4 0 5.8 3.3 4.6 6.6-1.7 4.7-9.2 9.4-9.2 9.4z" /></svg>
      <CountBadge :n="favs" />
    </IconButton>
    <IconButton label="Sepet" @click="$emit('cart')">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 8h14l1 12H4L5 8z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></svg>
      <CountBadge :n="cart" />
    </IconButton>
  </div>
</template>
<style scoped>.u{display:flex;gap:20px}@media(max-width:760px){.u{gap:14px}}</style>
