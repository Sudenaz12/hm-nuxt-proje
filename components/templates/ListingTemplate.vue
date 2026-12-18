<script setup>defineProps({ title: String })</script>
<template>
  <slot name="promo" />
  <h1 v-if="title" class="pt">{{ title }}</h1>
  <div class="tabs"><slot name="tabs" /></div>
  <div class="bar"><slot name="bar" /></div>
  <slot name="grid" />
</template>
<style scoped>.tabs{margin-top:40px}.bar{position:sticky;top:var(--hdr);z-index:10;background:var(--bg);display:flex;justify-content:space-between;padding:14px 24px;color:var(--mut);font-size:12px}.bar :deep(button){color:var(--fg)}</style>
