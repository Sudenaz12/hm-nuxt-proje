<script setup>
import BaseLabel from '../atoms/BaseLabel.vue'; import BaseInput from '../atoms/BaseInput.vue'
const props = defineProps({ modelValue: Object, label: String }); const emit = defineEmits(['update:modelValue'])
const set = (k, v) => emit('update:modelValue', { ...props.modelValue, [k]: v.replace(/\D/g, '') })
</script>
<template>
  <div>
    <BaseLabel>{{ label }}</BaseLabel>
    <div class="d">
      <BaseInput :model-value="modelValue.d" placeholder="GG" maxlength="2" inputmode="numeric" @update:model-value="set('d', $event)" /><i>/</i>
      <BaseInput :model-value="modelValue.m" placeholder="AA" maxlength="2" inputmode="numeric" @update:model-value="set('m', $event)" /><i>/</i>
      <BaseInput :model-value="modelValue.y" placeholder="YYYY" maxlength="4" inputmode="numeric" @update:model-value="set('y', $event)" />
    </div>
  </div>
</template>
<style scoped>.d{display:flex;align-items:center;border:1px solid var(--fg);margin-top:6px;padding:0 10px}.d :deep(.inp){border:0;outline:0;margin:0;text-align:center}i{font-style:normal}</style>
