<script setup>defineProps({ n: Number })</script>
<template><b v-if="n" class="badge">{{ n }}</b></template>
<style scoped>.badge{position:absolute;top:-6px;right:-9px;background:var(--red);color:#fff;border-radius:9px;font-size:10px;padding:0 5px}</style>
