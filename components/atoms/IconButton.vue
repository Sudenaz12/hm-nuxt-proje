<script setup>defineProps({ icon: String, label: String })</script>
<template><button class="ib" :title="label" :aria-label="label"><template v-if="icon">{{ icon }}</template><slot /></button></template>
<style scoped>.ib{position:relative;display:inline-flex;align-items:center;justify-content:center;font-size:16px;line-height:1}</style>
