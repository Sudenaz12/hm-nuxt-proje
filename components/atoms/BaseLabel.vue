<script setup>defineProps({ required: Boolean })</script>
<template><label><slot /><span v-if="required" class="req"> *</span></label></template>
<style scoped>.req{color:var(--red)}</style>
