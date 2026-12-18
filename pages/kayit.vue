<script setup lang="ts">
import { reactive, ref } from 'vue'
import BaseButton from '~/components/atoms/BaseButton.vue'
import BaseCheckbox from '~/components/atoms/BaseCheckbox.vue'
import BaseInput from '~/components/atoms/BaseInput.vue'
import BaseLabel from '~/components/atoms/BaseLabel.vue'
import { useToast } from '~/composables/useToast'
import { useUserStore } from '~/stores/useUserStore'
import { isEmail, passwordRules } from '~/utils/validators'

definePageMeta({
  layout: 'auth',
  middleware: 'guest'
})

useSeoMeta({
  title: 'Üye Ol | H&M TR',
  description: 'H&M Member hesabı oluşturun, özel fırsatlara ve ücretsiz kargoya erişin.',
  ogTitle: 'Üye Ol | H&M TR',
  ogDescription: 'H&M Türkiye yeni üyelik kaydı.'
})

const userStore = useUserStore()
const toast = useToast()

const form = reactive({
  name: '',
  email: '',
  password: '',
  passwordConfirm: '',
  acceptTerms: false
})
const errors = reactive<Record<string, string>>({})
const formError = ref('')

function validate(): boolean {
  Object.keys(errors).forEach((k) => delete errors[k])
  formError.value = ''

  if (!form.name.trim() || form.name.trim().length < 2) {
    errors.name = 'Ad Soyad en az 2 karakter olmalıdır.'
  }
  if (!isEmail(form.email.trim())) {
    errors.email = 'Geçerli bir e-posta adresi girin.'
  }
  const rules = passwordRules(form.password)
  if (!rules.every((r: { ok: boolean }) => r.ok)) {
    errors.password = 'Şifre 8-25 karakter olmalı; büyük/küçük harf ve rakam içermelidir.'
  }
  if (form.password !== form.passwordConfirm) {
    errors.passwordConfirm = 'Şifreler birbiriyle eşleşmiyor.'
  }
  if (!form.acceptTerms) {
    errors.acceptTerms = 'Üyelik koşullarını kabul etmeniz gerekir.'
  }
  return Object.keys(errors).length === 0
}

function submit() {
  if (!validate()) {
    formError.value = 'Lütfen tüm alanları doğru şekilde doldurun.'
    return
  }
  const email = form.email.trim()
  if (userStore.users.some((u) => u.email === email)) {
    errors.email = 'Bu e-posta adresi ile daha önce kayıt olunmuş.'
    return
  }

  userStore.register({
    email,
    name: form.name.trim(),
    pass: form.password
  })
  toast.success('H&M Member üyeliğiniz oluşturuldu!')
  navigateTo('/hesabim')
}
</script>

<template>
  <section class="auth-card">
    <h1 class="auth-card__title">H&amp;M MEMBER OL</h1>
    <p class="auth-card__sub">Puan kazanın, özel tekliflerden ilk siz haberdar olun.</p>

    <form class="auth-form" novalidate @submit.prevent="submit">
      <div class="auth-field">
        <BaseLabel for="reg-name" required>Ad Soyad</BaseLabel>
        <BaseInput id="reg-name" v-model="form.name" placeholder="Adınız Soyadınız" />
        <p v-if="errors.name" class="auth-err">{{ errors.name }}</p>
      </div>

      <div class="auth-field">
        <BaseLabel for="reg-email" required>E-posta</BaseLabel>
        <BaseInput id="reg-email" v-model="form.email" type="email" placeholder="ornek@eposta.com" />
        <p v-if="errors.email" class="auth-err">{{ errors.email }}</p>
      </div>

      <div class="auth-field">
        <BaseLabel for="reg-pass" required>Şifre</BaseLabel>
        <BaseInput id="reg-pass" v-model="form.password" type="password" placeholder="En az 8 karakter" />
        <p v-if="errors.password" class="auth-err">{{ errors.password }}</p>
      </div>

      <div class="auth-field">
        <BaseLabel for="reg-pass2" required>Şifre Tekrar</BaseLabel>
        <BaseInput id="reg-pass2" v-model="form.passwordConfirm" type="password" placeholder="Şifrenizi tekrar girin" />
        <p v-if="errors.passwordConfirm" class="auth-err">{{ errors.passwordConfirm }}</p>
      </div>

      <label class="auth-terms">
        <BaseCheckbox v-model="form.acceptTerms" />
        <span>H&amp;M Member üyelik koşullarını ve gizlilik politikasını kabul ediyorum.</span>
      </label>
      <p v-if="errors.acceptTerms" class="auth-err">{{ errors.acceptTerms }}</p>

      <p v-if="formError" class="auth-err auth-err--box">{{ formError }}</p>

      <BaseButton type="submit" variant="primary" class="auth-submit">
        Üye Ol
      </BaseButton>
    </form>

    <div class="auth-links">
      <NuxtLink to="/giris">Zaten üye misiniz? Oturum Açın</NuxtLink>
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
  gap: 14px;
}

.auth-field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.auth-terms {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  cursor: pointer;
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
  font-size: 13px;
}

.auth-links a {
  color: #222;
  text-decoration: underline;
  text-underline-offset: 4px;
}
</style>
