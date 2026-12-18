<script setup>
// stock(beden): 0 tükendi (üstü çizili), 1 birkaç parça kaldı (kırmızı nokta), 2 var
defineProps({ sizes: Array, modelValue: String, stock: { type: Function, default: () => 2 } }); defineEmits(['update:modelValue'])
</script>
<template>
  <div class="sz">
    <button v-for="s in sizes" :key="s" :class="{ on: modelValue === s, off: stock(s) === 0 }" :disabled="stock(s) === 0" @click="$emit('update:modelValue', s)">{{ s }}<i v-if="stock(s) === 1" /></button>
  </div>
</template>
<style scoped>.sz{display:grid;grid-template-columns:repeat(5,1fr);border-top:1px solid var(--line);border-left:1px solid var(--line)}
button{position:relative;height:52px;border-right:1px solid var(--line);border-bottom:1px solid var(--line)}.on{background:var(--fg);color:var(--bg)}
.off{color:var(--mut);text-decoration:line-through;cursor:not-allowed;opacity:.55}i{position:absolute;top:6px;right:6px;width:5px;height:5px;background:var(--red)}</style>
