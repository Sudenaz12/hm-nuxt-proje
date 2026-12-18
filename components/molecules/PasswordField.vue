<script setup>
import { ref, computed } from 'vue'
import BaseLabel from '../atoms/BaseLabel.vue'; import BaseInput from '../atoms/BaseInput.vue'; import IconButton from '../atoms/IconButton.vue'
import { passwordRules } from '~/utils/validators'
const props = defineProps({ modelValue: String, label: String, required: Boolean, rules: { type: Boolean, default: true } })
defineEmits(['update:modelValue', 'enter'])
const show = ref(false); const list = computed(() => passwordRules(props.modelValue || ''))
</script>
<template>
  <div>
    <BaseLabel :required="required">{{ label }}</BaseLabel>
    <div class="w">
      <BaseInput :type="show ? 'text' : 'password'" :model-value="modelValue" @update:model-value="$emit('update:modelValue', $event)" @enter="$emit('enter')" />
      <IconButton class="eye" :icon="show ? '🙈' : '👁'" label="Şifreyi göster/gizle" @click="show = !show" />
    </div>
    <ul v-if="rules"><li v-for="r in list" :key="r.t" :class="{ ok: r.ok }">{{ r.t }}</li></ul>
  </div>
</template>
<style scoped>.w{position:relative}.eye{position:absolute;right:14px;top:22px}ul{display:flex;flex-wrap:wrap;gap:6px 14px;list-style:none;padding:0;margin:8px 0 0;font-size:11px;color:var(--mut)}.ok{color:#1b8a3a}.ok::before{content:'✓ '}</style>
