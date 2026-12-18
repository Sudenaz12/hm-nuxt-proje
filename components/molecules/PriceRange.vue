<script setup>
import { tl } from '~/utils/catalogHelpers'
defineProps({ min: Number, max: Number, lo: Number, hi: Number }); const emit = defineEmits(['update:min', 'update:max'])
</script>
<template>
  <div>
    <b class="t">FİYAT ARALIĞI</b>
    <div class="v"><b>{{ tl(min) }}</b><b>{{ tl(max) }}</b></div>
    <input type="range" :min="lo" :max="hi" step="10" :value="min" @input="emit('update:min', Math.min(+$event.target.value, max))" />
    <input type="range" :min="lo" :max="hi" step="10" :value="max" @input="emit('update:max', Math.max(+$event.target.value, min))" />
  </div>
</template>
<style scoped>.t{font-size:12px}.v{display:flex;justify-content:space-between;margin:8px 0}input{width:100%;accent-color:var(--fg)}</style>
