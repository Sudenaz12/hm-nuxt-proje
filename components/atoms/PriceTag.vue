<script setup>import { tl } from '~/utils/catalogHelpers'; defineProps({ value: Number, old: Number })</script>
<template><b class="price"><span :class="{ sale: old }">{{ tl(value) }}</span><s v-if="old" class="old">{{ tl(old) }}</s></b></template>
<style scoped>.price{display:block;margin-top:3px}.sale{color:var(--red)}.old{margin-left:8px;font-weight:400;color:var(--mut)}</style>
