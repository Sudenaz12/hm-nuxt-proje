<script setup>defineProps({ variant: { type: String, default: 'solid' } })</script>
<template><button :class="['btn', variant]"><slot /></button></template>
<style scoped>
.btn{height:48px;padding:0 20px;text-transform:uppercase;font-size:12px;font-weight:600;letter-spacing:.4px;line-height:1;width:100%;display:inline-flex;align-items:center;justify-content:center}
.solid{background:var(--fg);color:var(--bg)}.ghost{background:var(--card)}.outline{border:1px solid var(--fg)}
</style>
