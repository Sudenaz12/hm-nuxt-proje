<script setup>defineProps({ qty: Number }); defineEmits(['change'])</script>
<template><div class="q"><button @click="$emit('change', -1)">−</button> {{ qty }} <button @click="$emit('change', 1)">+</button></div></template>
<style scoped>.q{margin-top:6px}button{border:1px solid var(--line);width:24px;height:24px}</style>
