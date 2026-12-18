<script setup lang="ts">
import { ref } from 'vue'
import BaseButton from '~/components/atoms/BaseButton.vue'
import BaseInput from '~/components/atoms/BaseInput.vue'
import BaseLabel from '~/components/atoms/BaseLabel.vue'
import { useToast } from '~/composables/useToast'
import { isEmail } from '~/utils/validators'

definePageMeta({
  layout: 'auth',
  middleware: 'guest'
})

useSeoMeta({
  title: 'Şifre Sıfırla | H&M TR',
  description: 'H&M hesabınız için şifre sıfırlama bağlantısı isteyin.'
})

const toast = useToast()
const email = ref('')
const error = ref('')
const sent = ref(false)

function submit() {
  error.value = ''
  if (!isEmail(email.value.trim())) {
    error.value = 'Lütfen geçerli bir e-posta adresi girin.'
    return
  }
  sent.value = true
  toast.success('Şifre sıfırlama bağlantısı e-posta adresinize gönderildi.')
}
</script>

<template>
  <section class="auth-card">
    <h1 class="auth-card__title">ŞİFRE SIFIRLAMA</h1>
    <p class="auth-card__sub">
      Kayıtlı e-posta adresinizi girin, size şifre sıfırlama bağlantısı gönderelim.
    </p>

    <div v-if="sent" class="reset-success">
      <p><strong>{{ email }}</strong> adresine şifre sıfırlama talimatları gönderildi.</p>
      <BaseButton variant="primary" @click="navigateTo('/giris')">Giriş Sayfasına Dön</BaseButton>
    </div>

    <form v-else class="auth-form" novalidate @submit.prevent="submit">
      <div class="auth-field">
        <BaseLabel for="reset-email" required>E-posta</BaseLabel>
        <BaseInput id="reset-email" v-model="email" type="email" placeholder="ornek@eposta.com" />
        <p v-if="error" class="auth-err">{{ error }}</p>
      </div>

      <BaseButton type="submit" variant="primary" class="auth-submit">
        Sıfırlama Bağlantısı Gönder
      </BaseButton>
    </form>

    <div class="auth-links">
      <NuxtLink to="/giris">Giriş sayfasına dön</NuxtLink>
    </div>
  </section>
</template>

<style scoped>
.auth-card__title {
  margin: 0 0 8px;
  font-size: 22px;
  font-weight: 700;
}

.auth-card__sub {
  margin: 0 0 24px;
  font-size: 13px;
  color: #555;
}

.auth-form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.auth-field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.auth-err {
  margin: 0;
  font-size: 12px;
  color: #e50010;
}

.auth-submit {
  width: 100%;
}

.reset-success {
  padding: 16px;
  border: 1px solid #c8e6c9;
  background: #f1f8e9;
  display: flex;
  flex-direction: column;
  gap: 12px;
  font-size: 14px;
}

.auth-links {
  margin-top: 20px;
  font-size: 13px;
}

.auth-links a {
  color: #222;
  text-decoration: underline;
}
</style>
