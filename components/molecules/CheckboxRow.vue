<script setup>
import BaseCheckbox from '../atoms/BaseCheckbox.vue'
defineProps({ modelValue: Boolean }); defineEmits(['update:modelValue'])
</script>
<template><label class="r"><BaseCheckbox :model-value="modelValue" @update:model-value="$emit('update:modelValue', $event)" /><span><slot /></span></label></template>
<style scoped>.r{display:flex;gap:12px;align-items:flex-start;font-size:12px;cursor:pointer}</style>
