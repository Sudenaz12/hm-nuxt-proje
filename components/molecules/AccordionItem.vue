<script setup>import { ref } from 'vue'; defineProps({ title: String }); const open = ref(false)</script>
<template><div class="ac"><button @click="open = !open"><span>{{ title }}</span><span>{{ open ? '−' : '+' }}</span></button><p v-if="open"><slot /></p></div></template>
<style scoped>.ac{border-bottom:1px solid var(--line)}button{width:100%;display:flex;justify-content:space-between;padding:15px 0;text-transform:uppercase;font-size:12px}p{margin:0 0 16px;color:var(--mut)}</style>
