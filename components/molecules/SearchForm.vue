<script setup>
import BaseLabel from '../atoms/BaseLabel.vue'; import BaseInput from '../atoms/BaseInput.vue'; import IconButton from '../atoms/IconButton.vue'
defineProps({ modelValue: String }); defineEmits(['update:modelValue', 'close'])
</script>
<template>
  <form class="sf" @submit.prevent>
    <BaseLabel class="sr">Ara</BaseLabel>
    <IconButton icon="⌕" label="Ara" />
    <BaseInput :model-value="modelValue" placeholder="Ara" autofocus @update:model-value="$emit('update:modelValue', $event)" />
    <IconButton icon="✕" label="Kapat" type="button" @click="$emit('close')" />
  </form>
</template>
<style scoped>.sf{display:flex;align-items:center;gap:10px;border-bottom:1px solid var(--fg);margin-bottom:26px}.sf :deep(.inp){border:0;outline:0;margin:0}.sr{position:absolute;left:-9999px}</style>
