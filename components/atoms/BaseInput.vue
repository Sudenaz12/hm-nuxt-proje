<script setup>
import { ref, onMounted } from 'vue'
const props = defineProps({ modelValue: String, type: { type: String, default: 'text' }, placeholder: String, autofocus: Boolean })
defineEmits(['update:modelValue', 'enter'])
const el = ref(null)
onMounted(() => props.autofocus && el.value.focus())
</script>
<template><input ref="el" class="inp" :type="type" :placeholder="placeholder" :value="modelValue"
  @input="$emit('update:modelValue', $event.target.value)" @keyup.enter="$emit('enter')" /></template>
<style scoped>.inp{width:100%;height:50px;border:1px solid var(--fg);background:none;color:inherit;padding:0 14px;font:inherit;margin-top:6px}</style>
