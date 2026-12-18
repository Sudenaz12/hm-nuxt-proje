<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'

const props = defineProps<{
  modelValue: boolean
  title?: string
  back?: boolean
  wide?: boolean
  plain?: boolean
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', v: boolean): void
  (e: 'back'): void
}>()

function onKeyDown(e: KeyboardEvent) {
  if (e.key === 'Escape' && props.modelValue) {
    emit('update:modelValue', false)
  }
}

onMounted(() => window.addEventListener('keydown', onKeyDown))
onUnmounted(() => window.removeEventListener('keydown', onKeyDown))
</script>
<template>
  <Teleport to="body">
    <div v-if="modelValue" class="ov" @click.self="emit('update:modelValue', false)">
      <aside :class="{ wide }">
        <header v-if="!plain"><button v-if="back" @click="emit('back')">←</button><span>{{ title }}</span><button aria-label="Kapat" @click="emit('update:modelValue', false)">✕</button></header>
        <div class="body"><slot /></div>
        <footer v-if="$slots.footer"><slot name="footer" /></footer>
      </aside>
    </div>
  </Teleport>
</template>
<style scoped>
.ov{position:fixed;inset:0;z-index:220;background:rgba(0,0,0,.45);display:flex;justify-content:flex-end}
aside{width:min(420px,100%);height:100%;background:var(--bg);padding:20px 24px;display:flex;flex-direction:column}.wide{width:min(720px,100%)}
header{display:flex;justify-content:space-between;margin-bottom:24px;text-transform:uppercase}.body{flex:1;overflow-y:auto;overflow-x:hidden}footer{display:flex;gap:8px;padding-top:14px}
</style>
