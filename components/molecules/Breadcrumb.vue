<script setup>defineProps({ items: Array })</script>
<template><nav class="bc" aria-label="Sayfa yolu"><template v-for="(it, i) in items" :key="i"><span v-if="i"> / </span><a v-if="i < items.length - 1" @click="it.go()">{{ it.t }}</a><b v-else>{{ it.t }}</b></template></nav></template>
<style scoped>.bc{padding:14px 20px;font-size:12px;text-transform:uppercase;color:var(--mut)}.bc a{cursor:pointer}.bc a:hover{text-decoration:underline}.bc b{font-weight:400;color:var(--fg)}</style>
