<script setup lang="ts">
import { reactive, ref } from 'vue'
import BaseButton from '~/components/atoms/BaseButton.vue'
import BaseInput from '~/components/atoms/BaseInput.vue'
import BaseLabel from '~/components/atoms/BaseLabel.vue'
import { useToast } from '~/composables/useToast'
import { isEmail } from '~/utils/validators'

useSeoMeta({
  title: 'İletişim | H&M TR',
  description: 'H&M Türkiye müşteri hizmetleri iletişim kanalları ve destek formu.',
  ogTitle: 'İletişim | H&M TR',
  ogDescription: 'Sorularınız için H&M Türkiye müşteri hizmetlerine ulaşın.'
})

const toast = useToast()

const form = reactive({
  name: '',
  email: '',
  subject: '',
  message: ''
})
const errors = reactive<Record<string, string>>({})
const submitted = ref(false)

function validate(): boolean {
  Object.keys(errors).forEach((k) => delete errors[k])
  if (!form.name.trim()) errors.name = 'Ad Soyad zorunludur.'
  if (!isEmail(form.email.trim())) errors.email = 'Geçerli bir e-posta girin.'
  if (!form.subject.trim()) errors.subject = 'Konu başlığı zorunludur.'
  if (form.message.trim().length < 10) errors.message = 'Mesajınız en az 10 karakter olmalıdır.'
  return Object.keys(errors).length === 0
}

function submit() {
  if (!validate()) return
  submitted.value = true
  toast.success('Mesajınız müşteri hizmetlerine iletildi.')
}
</script>

<template>
  <section class="contact-page">
    <h1>İLETİŞİM</h1>
    <p class="contact-sub">Müşteri Hizmetleri: Hafta içi 09:00 - 18:00 · destek@hm-tr-ornek.com</p>

    <div v-if="submitted" class="contact-ok">
      <p>Mesajınız için teşekkür ederiz. En kısa sürede dönüş yapacağız.</p>
      <BaseButton variant="secondary" @click="submitted = false">Yeni Mesaj Gönder</BaseButton>
    </div>

    <form v-else class="contact-form" novalidate @submit.prevent="submit">
      <div class="contact-field">
        <BaseLabel for="c-name" required>Ad Soyad</BaseLabel>
        <BaseInput id="c-name" v-model="form.name" placeholder="Ad Soyad" />
        <p v-if="errors.name" class="contact-err">{{ errors.name }}</p>
      </div>

      <div class="contact-field">
        <BaseLabel for="c-email" required>E-posta</BaseLabel>
        <BaseInput id="c-email" v-model="form.email" type="email" placeholder="ornek@eposta.com" />
        <p v-if="errors.email" class="contact-err">{{ errors.email }}</p>
      </div>

      <div class="contact-field">
        <BaseLabel for="c-subject" required>Konu</BaseLabel>
        <BaseInput id="c-subject" v-model="form.subject" placeholder="Sipariş, İade, Ürün Bilgisi" />
        <p v-if="errors.subject" class="contact-err">{{ errors.subject }}</p>
      </div>

      <div class="contact-field">
        <BaseLabel for="c-msg" required>Mesajınız</BaseLabel>
        <BaseInput id="c-msg" v-model="form.message" placeholder="Detayları yazın..." />
        <p v-if="errors.message" class="contact-err">{{ errors.message }}</p>
      </div>

      <BaseButton type="submit" variant="primary">Gönder</BaseButton>
    </form>
  </section>
</template>

<style scoped>
.contact-page {
  max-width: 680px;
  margin: 0 auto;
  padding: 40px 20px 64px;
}

.contact-page h1 {
  margin: 0 0 8px;
  font-size: 26px;
}

.contact-sub {
  margin: 0 0 24px;
  font-size: 14px;
  color: #555;
}

.contact-form {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.contact-field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.contact-err {
  margin: 0;
  font-size: 12px;
  color: #e50010;
}

.contact-ok {
  padding: 20px;
  border: 1px solid #c8e6c9;
  background: #f1f8e9;
}
</style>
