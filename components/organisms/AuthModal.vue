<script setup lang="ts">
import { ref, computed, watch, reactive } from 'vue'
import LoginForm from '../molecules/LoginForm.vue'
import PasswordField from '../molecules/PasswordField.vue'
import SignupForm from './SignupForm.vue'
import BaseButton from '../atoms/BaseButton.vue'
import PriceTag from '../atoms/PriceTag.vue'
import type { Address, Order, RegisterPayload, UserAccount } from '~/types'

const props = defineProps<{
  open: boolean
  user: string
  users: UserAccount[]
  newsletter: string
  addresses: Address[]
  orders: Order[]
}>()

const emit = defineEmits<{
  (e: 'close'): void
  (e: 'login', email: string): void
  (e: 'register', account: UserAccount): void
  (e: 'logout'): void
  (e: 'addAddress', addr: Omit<Address, 'id'>): void
  (e: 'removeAddress', id: number): void
  (e: 'setDefaultAddress', id: number): void
}>()

const step = ref<'email' | 'password' | 'signup'>('email')
const email = ref('')
const pw = ref('')
const err = ref('')
const tab = ref<'profile' | 'addresses' | 'orders'>('profile')
const showAddrForm = ref(false)
const addrErr = ref('')
const newAddr = reactive({
  title: 'Ev',
  fullName: '',
  phone: '',
  city: 'İstanbul',
  district: '',
  addressLine: '',
  isDefault: true
})

watch(
  () => props.open,
  (v) => {
    if (v) {
      step.value = 'email'
      email.value = ''
      pw.value = ''
      err.value = ''
      tab.value = props.orders.length && !props.addresses.length ? 'orders' : 'profile'
    }
  }
)

const done = (e: string) => {
  emit('login', e)
  emit('close')
}
const next = (e: string) => {
  email.value = e
  step.value = props.users.some((u) => u.email === e) ? 'password' : 'signup'
}
function login() {
  if (props.users.some((u) => u.email === email.value && (u.pass === pw.value || u.password === pw.value))) {
    done(email.value)
  } else {
    err.value = 'Şifre hatalı.'
  }
}
function register(d: RegisterPayload) {
  emit('register', { email: d.email, name: d.email, pass: d.password })
  emit('close')
}

function saveAddr() {
  addrErr.value = ''
  if (!newAddr.fullName.trim() || !newAddr.phone.trim() || !newAddr.district.trim() || !newAddr.addressLine.trim()) {
    addrErr.value = 'Tüm zorunlu alanları doldurun.'
    return
  }
  emit('addAddress', { ...newAddr })
  showAddrForm.value = false
  newAddr.fullName = ''
  newAddr.phone = ''
  newAddr.district = ''
  newAddr.addressLine = ''
}

const title = computed(() => (props.user ? 'HESABIM' : step.value === 'signup' ? 'MEMBER OL' : 'OTURUM AÇ'))
</script>

<template>
  <div v-if="open" class="modal" @click.self="emit('close')">
    <div class="box" :class="{ wide: !!user }">
      <div class="top">
        <span>{{ title }}</span>
        <button @click="emit('close')">✕</button>
      </div>

      <template v-if="user">
        <div class="acc-tabs">
          <button :class="{ on: tab === 'profile' }" @click="tab = 'profile'">Profilim</button>
          <button :class="{ on: tab === 'addresses' }" @click="tab = 'addresses'">
            Adreslerim ({{ addresses.length }})
          </button>
          <button :class="{ on: tab === 'orders' }" @click="tab = 'orders'">
            Siparişlerim ({{ orders.length }})
          </button>
        </div>

        <div v-if="tab === 'profile'" class="acc-body">
          <p class="lead" style="margin: 12px 0 8px">Merhaba, {{ user }}</p>
          <div class="mem-card">
            <b>H&amp;M MEMBER</b>
            <p>İlk siparişinde geçerli %10 indirim kodun: <b>HM10</b></p>
            <p v-if="newsletter">Bülten E-postası: <b>{{ newsletter }}</b></p>
          </div>
          <BaseButton style="margin-top: 14px" @click="emit('logout'); emit('close')">Çıkış yap</BaseButton>
        </div>

        <div v-else-if="tab === 'addresses'" class="acc-body">
          <div v-if="!addresses.length" class="empty">Henüz kayıtlı adresiniz yok.</div>
          <div v-for="a in addresses" :key="a.id" class="addr-item">
            <div>
              <b>{{ a.title }}</b> <span v-if="a.isDefault" class="badge">Varsayılan</span>
              <p>{{ a.fullName }} · {{ a.phone }}</p>
              <p>{{ a.addressLine }}, {{ a.district }} / {{ a.city }}</p>
            </div>
            <div class="addr-links">
              <a v-if="!a.isDefault" class="lnk" @click="emit('setDefaultAddress', a.id)">Varsayılan yap</a>
              <a class="lnk" @click="emit('removeAddress', a.id)">Sil</a>
            </div>
          </div>
          <button class="btn-out" @click="showAddrForm = !showAddrForm">
            {{ showAddrForm ? '− Kapat' : '+ Yeni Adres Ekle' }}
          </button>
          <div v-if="showAddrForm" class="addr-form">
            <input v-model="newAddr.title" placeholder="Adres Başlığı (Ev / İş)" />
            <input v-model="newAddr.fullName" placeholder="Ad Soyad *" />
            <input v-model="newAddr.phone" placeholder="Telefon (05XX...) *" />
            <input v-model="newAddr.city" placeholder="İl *" />
            <input v-model="newAddr.district" placeholder="İlçe *" />
            <input v-model="newAddr.addressLine" placeholder="Açık Adres *" />
            <p v-if="addrErr" class="err">{{ addrErr }}</p>
            <BaseButton @click="saveAddr">Adresi Kaydet</BaseButton>
          </div>
        </div>

        <div v-else class="acc-body">
          <div v-if="!orders.length" class="empty">Henüz tamamlanmış siparişiniz bulunmuyor.</div>
          <div v-for="o in orders" :key="o.id" class="ord-item">
            <div class="ord-hd"><b>{{ o.id }}</b><span>{{ o.date }}</span></div>
            <p class="ord-st">{{ o.status }} · {{ o.paymentMethod }}</p>
            <p v-if="o.address" class="ord-ad">{{ o.address }}</p>
            <div class="ord-ft">
              <span>{{ o.items.length }} ürün</span>
              <b><PriceTag :value="o.total" /></b>
            </div>
          </div>
        </div>
      </template>

      <template v-else-if="step === 'email'">
        <p class="lead">E-posta adresinle oturum aç veya Member olmak için kaydol.</p>
        <LoginForm @submit="next" />
        <p class="c">🔒 Tüm veriler güvenli bir şekilde saklanır</p>
        <p class="c"><a class="lnk" @click="email = ''; step = 'signup'">MEMBER OL</a></p>
      </template>
      <template v-else-if="step === 'password'">
        <p class="lead">{{ email }}</p>
        <PasswordField v-model="pw" label="Şifre" :rules="false" @enter="login" />
        <div class="err">{{ err }}</div>
        <BaseButton @click="login">Giriş yap</BaseButton>
        <BaseButton variant="outline" style="margin-top: 10px" @click="step = 'email'">Geri dön</BaseButton>
      </template>
      <SignupForm v-else :email="email" @submit="register" @back="step = 'email'" />
    </div>
  </div>
</template>

<style scoped>
.modal { position: fixed; inset: 0; z-index: 60; background: rgba(0, 0, 0, 0.6); display: grid; place-items: center; }
.box { background: var(--bg); width: min(400px, 92%); max-height: 92vh; overflow: auto; padding: 22px 22px 26px; }
.box.wide { width: min(480px, 94%); }
.top { display: flex; justify-content: space-between; font-weight: 700; }
.lead { font-weight: 700; margin: 26px 0 20px; }
.c { text-align: center; font-size: 11px; }
.err { color: var(--red); min-height: 18px; margin: 6px 0; }
.acc-tabs { display: flex; gap: 6px; margin: 16px 0; border-bottom: 1px solid var(--line); padding-bottom: 8px; }
.acc-tabs button { font-size: 12px; padding: 6px 10px; border: 1px solid transparent; }
.acc-tabs button.on { border-color: var(--fg); font-weight: 700; }
.acc-body { font-size: 12px; }
.mem-card { background: var(--card); padding: 14px; border: 1px solid var(--line); }
.mem-card p { margin: 6px 0 0; }
.empty { color: var(--mut); padding: 16px 0; }
.addr-item, .ord-item { border: 1px solid var(--line); padding: 10px 12px; margin-bottom: 8px; }
.addr-item { display: flex; justify-content: space-between; gap: 10px; }
.addr-item p, .ord-item p { margin: 3px 0; color: var(--mut); }
.addr-links { display: flex; flex-direction: column; gap: 4px; align-items: flex-end; font-size: 11px; }
.badge { background: var(--fg); color: var(--bg); font-size: 10px; padding: 1px 6px; margin-left: 6px; }
.btn-out { width: 100%; height: 38px; border: 1px solid var(--fg); font-size: 12px; font-weight: 700; text-transform: uppercase; margin-top: 6px; }
.addr-form { display: flex; flex-direction: column; gap: 8px; margin-top: 10px; }
.addr-form input { height: 38px; border: 1px solid #999; padding: 0 10px; font-size: 12px; }
.ord-hd, .ord-ft { display: flex; justify-content: space-between; align-items: center; }
.ord-ft { margin-top: 6px; padding-top: 6px; border-top: 1px solid var(--line); }
</style>
