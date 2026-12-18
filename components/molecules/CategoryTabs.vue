<script setup>
defineProps({ tabs: Array, modelValue: String })
defineEmits(['update:modelValue'])
</script>

<template>
  <div class="tabs">
    <button
      v-for="t in tabs"
      :key="t.f"
      :class="{ on: modelValue === t.f }"
      @click="$emit('update:modelValue', t.f)"
    >
      {{ t.t }}
    </button>
  </div>
</template>

<style scoped>
.tabs {
  display: flex;
  gap: 22px;
  overflow-x: auto;
  padding: 0 24px 4px;
  border-bottom: 1px solid var(--line);
  scrollbar-width: none;
}

.tabs:hover {
  scrollbar-width: thin;
  scrollbar-color: rgba(17, 17, 17, 0.28) transparent;
}

.tabs::-webkit-scrollbar {
  height: 4px;
}

.tabs::-webkit-scrollbar-track {
  background: transparent;
}

.tabs::-webkit-scrollbar-thumb {
  background: transparent;
  border-radius: 2px;
}

.tabs:hover::-webkit-scrollbar-thumb {
  background: rgba(17, 17, 17, 0.28);
}

.tabs:hover::-webkit-scrollbar-thumb:hover {
  background: rgba(17, 17, 17, 0.5);
}

button {
  padding: 13px 0 11px;
  color: var(--mut);
  white-space: nowrap;
  font-size: 12px;
  line-height: 1.3;
  letter-spacing: 0.2px;
  border-bottom: 2px solid transparent;
  transition: color 0.15s ease;
}

button:hover {
  color: var(--fg);
}

.on {
  color: var(--fg);
  font-weight: 700;
  border-color: var(--fg);
}

@media (max-width: 760px) {
  .tabs {
    padding: 0 14px 4px;
    gap: 16px;
  }
}
</style>
