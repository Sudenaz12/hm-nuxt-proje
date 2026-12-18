<script setup>
import { ref, watch, computed } from 'vue'
import { fallbackFor } from '~/utils/photos'
// fit: 'auto' = fotoğraf kareyi doldurur (cover), çizim/ürün görseli sığar (contain)
const props = defineProps({ src: String, alt: { type: String, default: '' }, fit: { type: String, default: 'auto' }, eager: { type: Boolean, default: false } })
const bad = ref(false); watch(() => props.src, () => bad.value = false)
const shown = computed(() => bad.value ? fallbackFor(props.src) || props.src : props.src)   // fotoğraf açılmazsa çizime dön
const photo = computed(() => !!shown.value && !shown.value.startsWith('data:image/svg'))
const objFit = computed(() => props.fit === 'auto' ? (photo.value ? 'cover' : 'contain') : props.fit)
</script>
<template><img :src="shown" :alt="alt" :loading="eager ? 'eager' : 'lazy'" :style="{ objectFit: objFit, objectPosition: 'center 18%', padding: objFit === 'contain' ? '12%' : undefined, background: photo ? (objFit === 'contain' ? '#f4f4f2' : '#fafafa') : undefined }" @error="bad = true" /></template>
<style scoped>img{width:100%;height:100%;display:block}</style>
