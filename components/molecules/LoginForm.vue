<script setup>
import { ref } from 'vue'
import BaseLabel from '../atoms/BaseLabel.vue'; import BaseInput from '../atoms/BaseInput.vue'; import BaseButton from '../atoms/BaseButton.vue'
const emit = defineEmits(['submit']); const email = ref(''); const err = ref('')
function send() { if (!/^\S+@\S+\.\S+$/.test(email.value)) { err.value = 'Geçerli bir e-posta adresi girin.'; return } err.value = ''; emit('submit', email.value); email.value = '' }
</script>
<template>
  <div>
    <BaseLabel required>E-posta</BaseLabel>
    <BaseInput v-model="email" type="email" placeholder="E-posta" @enter="send" />
    <div class="err">{{ err }}</div>
    <BaseButton @click="send">Devam et</BaseButton>
  </div>
</template>
<style scoped>.err{color:var(--red);height:18px;margin:6px 0}</style>
