<script setup>defineProps({ label: String, checked: Boolean, type: { type: String, default: 'checkbox' } }); defineEmits(['change'])</script>
<template><label class="opt"><input :type="type" :checked="checked" @change="$emit('change')" /> {{ label }}</label></template>
<style scoped>.opt{display:flex;gap:12px;align-items:center;padding:12px 0;cursor:pointer}</style>
