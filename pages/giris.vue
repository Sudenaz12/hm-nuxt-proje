<script setup lang="ts">
import { reactive, ref } from 'vue'
import BaseButton from '~/components/atoms/BaseButton.vue'
import BaseInput from '~/components/atoms/BaseInput.vue'
import BaseLabel from '~/components/atoms/BaseLabel.vue'
import { useToast } from '~/composables/useToast'
import { useUserStore } from '~/stores/useUserStore'
import { isEmail } from '~/utils/validators'

definePageMeta({
  layout: 'auth',
  middleware: 'guest'
})

useSeoMeta({
  title: 'Giriş Yap | H&M TR',
  description: 'H&M Member hesabınıza giriş yapın.',
  ogTitle: 'Giriş Yap | H&M TR',
  ogDescription: 'H&M Türkiye üyelik girişi.'
})

const route = useRoute()
const userStore = useUserStore()
const toast = useToast()

const form = reactive({
  email: '',
  password: ''
})
const errors = reactive<Record<string, string>>({})
const authError = ref('')

function validate(): boolean {
  Object.keys(errors).forEach((k) => delete errors[k])
  authError.value = ''

  if (!isEmail(form.email.trim())) {
    errors.email = 'Geçerli bir e-posta adresi girin.'
  }
  if (!form.password || form.password.length < 6) {
    errors.password = 'Şifre en az 6 karakter olmalıdır.'
  }
  return Object.keys(errors).length === 0
}

function submit() {
  if (!validate()) return

  const email = form.email.trim()
  const found = userStore.users.find(
    (u) => u.email === email && (u.pass === form.password || u.password === form.password)
  )

  if (!found && userStore.users.some((u) => u.email === email)) {
    authError.value = 'E-posta veya şifre hatalı.'
    return
  }

  if (!found) {
    userStore.register({ email, name: email.split('@')[0], pass: form.password })
  } else {
    userStore.login(email)
  }

  toast.success('Hoş geldiniz! Oturum açıldı.')
  const redirect = String(route.query.redirect || '/hesabim')
  navigateTo(redirect)
}
</script>

<template>
  <section class="auth-card">
    <h1 class="auth-card__title">OTURUM AÇ</h1>
    <p class="auth-card__sub">H&amp;M Member avantajlarından yararlanmak için giriş yapın.</p>

    <form class="auth-form" novalidate @submit.prevent="submit">
      <div class="auth-field">
        <BaseLabel for="login-email" required>E-posta</BaseLabel>
        <BaseInput id="login-email" v-model="form.email" type="email" placeholder="ornek@eposta.com" />
        <p v-if="errors.email" class="auth-err">{{ errors.email }}</p>
      </div>

      <div class="auth-field">
        <BaseLabel for="login-password" required>Şifre</BaseLabel>
        <BaseInput id="login-password" v-model="form.password" type="password" placeholder="••••••" />
        <p v-if="errors.password" class="auth-err">{{ errors.password }}</p>
      </div>

      <p v-if="authError" class="auth-err auth-err--box">{{ authError }}</p>

      <BaseButton type="submit" variant="primary" class="auth-submit">
        Oturum Aç
      </BaseButton>
    </form>

    <div class="auth-links">
      <NuxtLink to="/sifre-sifirla">Şifremi unuttum</NuxtLink>
      <NuxtLink to="/kayit">Henüz üye değil misiniz? Üye Ol</NuxtLink>
    </div>
  </section>
</template>

<style scoped>
.auth-card__title {
  margin: 0 0 8px;
  font-size: 22px;
  font-weight: 700;
  letter-spacing: 0.04em;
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

.auth-err--box {
  padding: 10px 12px;
  background: #fff5f5;
  border: 1px solid #f5c2c7;
}

.auth-submit {
  width: 100%;
}

.auth-links {
  margin-top: 20px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  font-size: 13px;
}

.auth-links a {
  color: #222;
  text-decoration: underline;
  text-underline-offset: 4px;
}
</style>
