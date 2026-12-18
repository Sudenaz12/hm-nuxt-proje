<script setup>defineProps({ modelValue: Boolean }); defineEmits(['update:modelValue'])</script>
<template><input class="cb" type="checkbox" :checked="modelValue" @change="$emit('update:modelValue', $event.target.checked)" /></template>
<style scoped>.cb{width:22px;height:22px;flex:none;accent-color:var(--fg)}</style>
