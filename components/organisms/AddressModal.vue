<script setup lang="ts">
import { onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue'
import BaseButton from '../atoms/BaseButton.vue'
import BaseCheckbox from '../atoms/BaseCheckbox.vue'
import BaseIcon from '../atoms/BaseIcon.vue'
import BaseInput from '../atoms/BaseInput.vue'
import BaseLabel from '../atoms/BaseLabel.vue'
import type { Address } from '~/types'

const props = defineProps<{
  open: boolean
  address?: Address | null
}>()

const emit = defineEmits<{
  (e: 'close'): void
  (e: 'save', payload: Omit<Address, 'id'>, editId?: number): void
}>()

function onKeyDown(e: KeyboardEvent) {
  if (props.open && e.key === 'Escape') {
    emit('close')
  }
}

onMounted(() => {
  window.addEventListener('keydown', onKeyDown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeyDown)
})

const form = reactive({
  title: '',
  fullName: '',
  phone: '',
  city: 'İstanbul',
  district: '',
  neighborhood: '',
  addressLine: '',
  postalCode: '',
  isDefault: false
})

const errors = reactive<Record<string, string>>({})
const formError = ref('')

watch(
  () => [props.open, props.address],
  () => {
    Object.keys(errors).forEach((k) => delete errors[k])
    formError.value = ''
    if (props.address) {
      form.title = props.address.title
      form.fullName = props.address.fullName
      form.phone = props.address.phone
      form.city = props.address.city
      form.district = props.address.district
      form.neighborhood = props.address.neighborhood || ''
      form.addressLine = props.address.addressLine
      form.postalCode = props.address.postalCode || ''
      form.isDefault = Boolean(props.address.isDefault)
    } else {
      form.title = ''
      form.fullName = ''
      form.phone = ''
      form.city = 'İstanbul'
      form.district = ''
      form.neighborhood = ''
      form.addressLine = ''
      form.postalCode = ''
      form.isDefault = false
    }
  },
  { immediate: true }
)

function validate(): boolean {
  Object.keys(errors).forEach((k) => delete errors[k])
  formError.value = ''

  if (!form.title.trim() || form.title.trim().length < 2) {
    errors.title = 'Adres başlığı en az 2 karakter olmalıdır.'
  }
  if (!form.fullName.trim() || form.fullName.trim().length < 3) {
    errors.fullName = 'Ad Soyad en az 3 karakter olmalıdır.'
  }
  const digits = form.phone.replace(/\D/g, '')
  if (digits.length < 10 || digits.length > 12) {
    errors.phone = 'Geçerli bir telefon numarası girin (ör. 05XX XXX XX XX).'
  }
  if (!form.city.trim()) {
    errors.city = 'İl alanı zorunludur.'
  }
  if (!form.district.trim()) {
    errors.district = 'İlçe alanı zorunludur.'
  }
  if (!form.addressLine.trim() || form.addressLine.trim().length < 10) {
    errors.addressLine = 'Açık adres en az 10 karakter olmalıdır.'
  }
  if (form.postalCode.trim() && !/^\d{5}$/.test(form.postalCode.trim())) {
    errors.postalCode = 'Posta kodu 5 haneli rakam olmalıdır.'
  }

  return Object.keys(errors).length === 0
}

function submit() {
  if (!validate()) {
    formError.value = 'Lütfen formdaki hatalı alanları düzeltin.'
    return
  }
  emit(
    'save',
    {
      title: form.title.trim(),
      fullName: form.fullName.trim(),
      phone: form.phone.trim(),
      city: form.city.trim(),
      district: form.district.trim(),
      neighborhood: form.neighborhood.trim() || undefined,
      addressLine: form.addressLine.trim(),
      postalCode: form.postalCode.trim() || undefined,
      isDefault: form.isDefault
    },
    props.address?.id
  )
}
</script>

<template>
  <Teleport to="body">
    <div v-if="open" class="addr-modal-bg" @click.self="emit('close')">
      <div class="addr-modal" role="dialog" aria-modal="true" aria-labelledby="addr-modal-title">
        <header class="addr-modal__head">
          <h2 id="addr-modal-title" class="addr-modal__title">
            {{ address ? 'ADRESİ DÜZENLE' : 'YENİ ADRES EKLE' }}
          </h2>
          <button type="button" class="addr-modal__close" aria-label="Kapat" @click="emit('close')">
            <BaseIcon name="close" :size="18" />
          </button>
        </header>

        <form class="addr-modal__form" novalidate @submit.prevent="submit">
          <div class="addr-field">
            <BaseLabel for="addr-title" required>Adres Başlığı</BaseLabel>
            <BaseInput id="addr-title" v-model="form.title" placeholder="Ev, İş vb." />
            <p v-if="errors.title" class="addr-err">{{ errors.title }}</p>
          </div>

          <div class="addr-field">
            <BaseLabel for="addr-name" required>Ad Soyad</BaseLabel>
            <BaseInput id="addr-name" v-model="form.fullName" placeholder="Ad Soyad" />
            <p v-if="errors.fullName" class="addr-err">{{ errors.fullName }}</p>
          </div>

          <div class="addr-row">
            <div class="addr-field">
              <BaseLabel for="addr-phone" required>Telefon</BaseLabel>
              <BaseInput id="addr-phone" v-model="form.phone" type="tel" placeholder="05XX XXX XX XX" />
              <p v-if="errors.phone" class="addr-err">{{ errors.phone }}</p>
            </div>
            <div class="addr-field">
              <BaseLabel for="addr-postal">Posta Kodu</BaseLabel>
              <BaseInput id="addr-postal" v-model="form.postalCode" placeholder="34000" />
              <p v-if="errors.postalCode" class="addr-err">{{ errors.postalCode }}</p>
            </div>
          </div>

          <div class="addr-row">
            <div class="addr-field">
              <BaseLabel for="addr-city" required>İl</BaseLabel>
              <BaseInput id="addr-city" v-model="form.city" placeholder="İstanbul" />
              <p v-if="errors.city" class="addr-err">{{ errors.city }}</p>
            </div>
            <div class="addr-field">
              <BaseLabel for="addr-district" required>İlçe</BaseLabel>
              <BaseInput id="addr-district" v-model="form.district" placeholder="Kadıköy" />
              <p v-if="errors.district" class="addr-err">{{ errors.district }}</p>
            </div>
          </div>

          <div class="addr-field">
            <BaseLabel for="addr-neighborhood">Mahalle</BaseLabel>
            <BaseInput id="addr-neighborhood" v-model="form.neighborhood" placeholder="Mahalle (opsiyonel)" />
          </div>

          <div class="addr-field">
            <BaseLabel for="addr-line" required>Açık Adres</BaseLabel>
            <BaseInput id="addr-line" v-model="form.addressLine" placeholder="Cadde, sokak, bina ve daire no" />
            <p v-if="errors.addressLine" class="addr-err">{{ errors.addressLine }}</p>
          </div>

          <label class="addr-default">
            <BaseCheckbox v-model="form.isDefault" />
            <span>Varsayılan teslimat adresi olarak ayarla</span>
          </label>

          <p v-if="formError" class="addr-err addr-err--summary">{{ formError }}</p>

          <div class="addr-modal__actions">
            <BaseButton type="button" variant="secondary" @click="emit('close')">
              İptal
            </BaseButton>
            <BaseButton type="submit" variant="primary">
              {{ address ? 'Güncelle' : 'Adresi Kaydet' }}
            </BaseButton>
          </div>
        </form>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.addr-modal-bg {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.55);
  z-index: 1200;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
}

.addr-modal {
  background: #fff;
  width: 100%;
  max-width: 520px;
  max-height: 90vh;
  overflow-y: auto;
  padding: 24px;
  color: #222;
}

.addr-modal__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 18px;
}

.addr-modal__title {
  margin: 0;
  font-size: 16px;
  font-weight: 700;
  letter-spacing: 0.04em;
}

.addr-modal__close {
  border: 0;
  background: transparent;
  cursor: pointer;
  padding: 4px;
  color: #222;
}

.addr-modal__form {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.addr-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.addr-field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.addr-default {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  cursor: pointer;
}

.addr-err {
  margin: 0;
  font-size: 12px;
  color: #e50010;
}

.addr-err--summary {
  padding: 8px 10px;
  background: #fff5f5;
  border: 1px solid #f5c2c7;
}

.addr-modal__actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 8px;
}

@media (max-width: 540px) {
  .addr-row {
    grid-template-columns: 1fr;
  }
}
</style>
