<script setup>
import BaseImage from '../atoms/BaseImage.vue'
import { computed } from 'vue'
const props = defineProps({ images: Array, modelValue: Number, max: { type: Number, default: 9 } })
defineEmits(['update:modelValue'])
const shown = computed(() => props.images.slice(0, props.images.length > props.max ? props.max : props.images.length)); const more = computed(() => props.images.length - shown.value.length)
</script>
<template>
  <div class="sw">
    <button v-for="(im, i) in shown" :key="i" :class="{ on: modelValue === i }" :aria-label="'Renk ' + (i + 1)" @click="$emit('update:modelValue', i)"><BaseImage :src="im" fit="contain" eager /></button>
    <span v-if="more > 0" class="more">+{{ more }}</span>
  </div>
</template>
<style scoped>.sw{display:grid;grid-template-columns:repeat(5,1fr);margin:8px 0 22px;border-top:1px solid var(--line);border-left:1px solid var(--line)}
button,.more{aspect-ratio:2/3;border-right:1px solid var(--line);border-bottom:1px solid var(--line);background:var(--art);display:grid;place-items:center}.more{background:none;font-size:12px}
button.on{outline:1px solid var(--fg);outline-offset:-1px}</style>
