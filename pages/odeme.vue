<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import BaseButton from '~/components/atoms/BaseButton.vue'
import BaseCheckbox from '~/components/atoms/BaseCheckbox.vue'
import BaseDivider from '~/components/atoms/BaseDivider.vue'
import BaseInput from '~/components/atoms/BaseInput.vue'
import BaseLabel from '~/components/atoms/BaseLabel.vue'
import AddressModal from '~/components/organisms/AddressModal.vue'
import { useToast } from '~/composables/useToast'
import { useCartStore } from '~/stores/useCartStore'
import { useCatalogStore } from '~/stores/useCatalogStore'
import { useUserStore } from '~/stores/useUserStore'
import type { Address, Order, OrderItem } from '~/types'

definePageMeta({
  layout: 'checkout',
  middleware: 'cart-not-empty'
})

useSeoMeta({
  title: 'Ödeme | H&M TR',
  description: 'Güvenli ödeme adımlarıyla siparişinizi tamamlayın.'
})

const cartStore = useCartStore()
const catalogStore = useCatalogStore()
const userStore = useUserStore()
const toast = useToast()

const step = ref<1 | 2 | 3>(1)
const selectedAddressId = ref<number | null>(
  cartStore.addresses.find((a) => a.isDefault)?.id || cartStore.addresses[0]?.id || null
)
const addressModalOpen = ref(false)
const shippingMethod = ref<'standard' | 'express'>('standard')

const payment = reactive({
  cardHolder: '',
  cardNumber: '',
  expiry: '',
  cvv: '',
  acceptTerms: false
})
const paymentErrors = reactive<Record<string, string>>({})
const stepError = ref('')

const subtotal = computed(() => cartStore.cartTotalFor(catalogStore.products))
const discount = computed(() => cartStore.cartDiscountFor(catalogStore.products))
const shippingCost = computed(() => {
  if (shippingMethod.value === 'express') return 99.99
  if (cartStore.activePromo?.type === 'shipping') return 0
  return subtotal.value >= 1250 ? 0 : 49.99
})
const grandTotal = computed(() => Math.max(0, subtotal.value - discount.value + shippingCost.value))

const selectedAddress = computed<Address | undefined>(() =>
  cartStore.addresses.find((a) => a.id === selectedAddressId.value)
)

function handleSaveAddress(payload: Omit<Address, 'id'>) {
  const created = cartStore.addAddress(payload)
  selectedAddressId.value = created.id
  addressModalOpen.value = false
  stepError.value = ''
  toast.success('Yeni teslimat adresi eklendi.')
}

function goToShipping() {
  stepError.value = ''
  if (!selectedAddress.value) {
    stepError.value = 'Devam etmek için bir teslimat adresi seçin veya ekleyin.'
    return
  }
  step.value = 2
}

function validatePayment(): boolean {
  Object.keys(paymentErrors).forEach((k) => delete paymentErrors[k])
  if (!payment.cardHolder.trim() || payment.cardHolder.trim().length < 3) {
    paymentErrors.cardHolder = 'Kart üzerindeki ad soyad en az 3 karakter olmalıdır.'
  }
  const digits = payment.cardNumber.replace(/\s+/g, '')
  if (!/^\d{16}$/.test(digits)) {
    paymentErrors.cardNumber = 'Kart numarası 16 haneli rakam olmalıdır.'
  }
  if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(payment.expiry.trim())) {
    paymentErrors.expiry = 'Son kullanma tarihi AA/YY formatında olmalıdır.'
  }
  if (!/^\d{3,4}$/.test(payment.cvv.trim())) {
    paymentErrors.cvv = 'CVV 3 veya 4 haneli olmalıdır.'
  }
  if (!payment.acceptTerms) {
    paymentErrors.acceptTerms = 'Mesafeli satış sözleşmesini onaylamanız gerekir.'
  }
  return Object.keys(paymentErrors).length === 0
}

function completeOrder() {
  stepError.value = ''
  if (!selectedAddress.value) {
    step.value = 1
    stepError.value = 'Teslimat adresi bulunamadı.'
    return
  }
  if (!validatePayment()) {
    stepError.value = 'Lütfen ödeme bilgilerindeki hataları düzeltin.'
    return
  }

  const items: OrderItem[] = cartStore.cart.map((c) => {
    const prod = catalogStore.byId(c.id)
    return {
      id: c.id,
      name: prod?.name || `Ürün #${c.id}`,
      color: prod?.colors?.[c.color]?.n || 'Standart',
      size: c.size,
      qty: c.qty,
      price: c.unitPrice ?? prod?.price ?? 0
    }
  })

  const orderId = `HM-${Date.now().toString().slice(-6)}`
  const order: Order = {
    id: orderId,
    date: new Date().toISOString(),
    status: 'Hazırlanıyor',
    items,
    subtotal: subtotal.value,
    discount: discount.value,
    shipping: shippingCost.value,
    total: grandTotal.value,
    promoCode: cartStore.promoCode || undefined,
    email: userStore.user || 'misafir@hm.com',
    phone: selectedAddress.value.phone,
    delivery: shippingMethod.value === 'express' ? 'Hızlı Kargo (1-2 İş Günü)' : 'Standart Kargo (2-4 İş Günü)',
    paymentMethod: `Kredi Kartı (**** ${payment.cardNumber.replace(/\s+/g, '').slice(-4)})`,
    address: `${selectedAddress.value.title} - ${selectedAddress.value.addressLine}, ${selectedAddress.value.district}/${selectedAddress.value.city}`
  }

  cartStore.placeOrder(order)
  toast.success('Siparişiniz başarıyla oluşturuldu!')
  navigateTo(`/siparis-onay?id=${orderId}`)
}
</script>

<template>
  <section class="checkout-page">
    <div class="checkout-steps" aria-label="Ödeme Adımları">
      <button type="button" class="step-tab" :class="{ 'step-tab--active': step === 1 }" @click="step = 1">
        1. Adres
      </button>
      <button type="button" class="step-tab" :class="{ 'step-tab--active': step === 2 }" @click="selectedAddress && (step = 2)">
        2. Kargo
      </button>
      <button type="button" class="step-tab" :class="{ 'step-tab--active': step === 3 }" @click="selectedAddress && (step = 3)">
        3. Ödeme
      </button>
    </div>

    <div class="checkout-grid">
      <div class="checkout-main">
        <p v-if="stepError" class="checkout-err-banner">{{ stepError }}</p>

        <!-- Adım 1: Adres -->
        <div v-if="step === 1" class="checkout-card">
          <div class="checkout-card__head">
            <h1>TESLİMAT ADRESİ</h1>
            <BaseButton variant="outline" class="checkout-btn--auto" @click="addressModalOpen = true">+ Yeni Adres Ekle</BaseButton>
          </div>

          <div v-if="!cartStore.addresses.length" class="checkout-empty">
            <p>Kayıtlı teslimat adresiniz yok. Devam etmek için adres ekleyin.</p>
          </div>

          <div v-else class="address-list">
            <label
              v-for="addr in cartStore.addresses"
              :key="addr.id"
              class="address-option"
              :class="{ 'address-option--selected': selectedAddressId === addr.id }"
            >
              <input v-model="selectedAddressId" type="radio" name="addr" :value="addr.id">
              <div>
                <strong>{{ addr.title }} — {{ addr.fullName }}</strong>
                <p>{{ addr.addressLine }}, {{ addr.district }} / {{ addr.city }}</p>
                <p>{{ addr.phone }}</p>
              </div>
            </label>
          </div>

          <div class="checkout-actions">
            <BaseButton variant="solid" class="checkout-btn--auto" @click="goToShipping">Kargo Seçimine Geç</BaseButton>
          </div>
        </div>

        <!-- Adım 2: Kargo -->
        <div v-else-if="step === 2" class="checkout-card">
          <h1>KARGO YÖNTEMİ</h1>
          <div class="address-list">
            <label class="address-option" :class="{ 'address-option--selected': shippingMethod === 'standard' }">
              <input v-model="shippingMethod" type="radio" name="shipping" value="standard">
              <div>
                <strong>Standart Kargo (2-4 İş Günü)</strong>
                <p>{{ subtotal >= 1250 ? 'Ücretsiz' : '49,99 TL' }}</p>
              </div>
            </label>
            <label class="address-option" :class="{ 'address-option--selected': shippingMethod === 'express' }">
              <input v-model="shippingMethod" type="radio" name="shipping" value="express">
              <div>
                <strong>Hızlı Kargo (1-2 İş Günü)</strong>
                <p>99,99 TL</p>
              </div>
            </label>
          </div>
          <div class="checkout-actions">
            <BaseButton variant="outline" class="checkout-btn--auto" @click="step = 1">Geri</BaseButton>
            <BaseButton variant="solid" class="checkout-btn--auto" @click="step = 3">Ödeme Adımına Geç</BaseButton>
          </div>
        </div>

        <!-- Adım 3: Ödeme -->
        <form v-else class="checkout-card" novalidate @submit.prevent="completeOrder">
          <h1>KART BİLGİLERİ</h1>

          <div class="pay-field">
            <BaseLabel for="pay-holder" required>Kart Üzerindeki Ad Soyad</BaseLabel>
            <BaseInput id="pay-holder" v-model="payment.cardHolder" placeholder="AD SOYAD" />
            <p v-if="paymentErrors.cardHolder" class="pay-err">{{ paymentErrors.cardHolder }}</p>
          </div>

          <div class="pay-field">
            <BaseLabel for="pay-number" required>Kart Numarası (16 hane)</BaseLabel>
            <BaseInput id="pay-number" v-model="payment.cardNumber" placeholder="4543 6000 0000 0000" />
            <p v-if="paymentErrors.cardNumber" class="pay-err">{{ paymentErrors.cardNumber }}</p>
          </div>

          <div class="pay-row">
            <div class="pay-field">
              <BaseLabel for="pay-expiry" required>Son Kullanma (AA/YY)</BaseLabel>
              <BaseInput id="pay-expiry" v-model="payment.expiry" placeholder="08/28" />
              <p v-if="paymentErrors.expiry" class="pay-err">{{ paymentErrors.expiry }}</p>
            </div>
            <div class="pay-field">
              <BaseLabel for="pay-cvv" required>CVV</BaseLabel>
              <BaseInput id="pay-cvv" v-model="payment.cvv" placeholder="123" />
              <p v-if="paymentErrors.cvv" class="pay-err">{{ paymentErrors.cvv }}</p>
            </div>
          </div>

          <label class="pay-terms">
            <BaseCheckbox v-model="payment.acceptTerms" />
            <span>Ön bilgilendirme formunu ve mesafeli satış sözleşmesini onaylıyorum.</span>
          </label>
          <p v-if="paymentErrors.acceptTerms" class="pay-err">{{ paymentErrors.acceptTerms }}</p>

          <div class="checkout-actions">
            <BaseButton type="button" variant="outline" class="checkout-btn--auto" @click="step = 2">Geri</BaseButton>
            <BaseButton type="submit" variant="solid" class="checkout-btn--auto">Siparişi Onayla</BaseButton>
          </div>
        </form>
      </div>

      <aside class="checkout-summary">
        <h2>SİPARİŞ ÖZETİ</h2>
        <div class="summary-row">
          <span>Ürün Toplamı ({{ cartStore.cartCount }} adet)</span>
          <span>{{ subtotal.toFixed(2) }} TL</span>
        </div>
        <div v-if="discount > 0" class="summary-row summary-row--discount">
          <span>İndirim</span>
          <span>-{{ discount.toFixed(2) }} TL</span>
        </div>
        <div class="summary-row">
          <span>Kargo</span>
          <span>{{ shippingCost === 0 ? 'Ücretsiz' : `${shippingCost.toFixed(2)} TL` }}</span>
        </div>
        <BaseDivider />
        <div class="summary-row summary-row--total">
          <span>Toplam</span>
          <span>{{ grandTotal.toFixed(2) }} TL</span>
        </div>
      </aside>
    </div>

    <AddressModal
      :open="addressModalOpen"
      @close="addressModalOpen = false"
      @save="handleSaveAddress"
    />
  </section>
</template>

<style scoped>
.checkout-steps {
  display: flex;
  gap: 12px;
  margin-bottom: 24px;
}

.step-tab {
  flex: 1;
  padding: 12px;
  border: 1px solid #d4d4d4;
  background: #fff;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}

.step-tab--active {
  background: #222;
  color: #fff;
  border-color: #222;
}

.checkout-grid {
  display: grid;
  grid-template-columns: 1fr 340px;
  gap: 24px;
  align-items: start;
}

.checkout-card,
.checkout-summary {
  background: #fff;
  border: 1px solid #e5e5e5;
  padding: 24px;
}

.checkout-card__head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.checkout-card h1,
.checkout-summary h2 {
  margin: 0 0 16px;
  font-size: 16px;
  font-weight: 700;
  letter-spacing: 0.04em;
}

.checkout-card__head h1 {
  margin: 0;
}

.address-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 20px;
}

.address-option {
  display: flex;
  gap: 12px;
  padding: 14px;
  border: 1px solid #d4d4d4;
  cursor: pointer;
}

.address-option--selected {
  border-color: #222;
  background: #faf9f8;
}

.address-option p {
  margin: 4px 0 0;
  font-size: 13px;
  color: #555;
}

.pay-field {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 14px;
}

.pay-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.pay-terms {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  margin: 10px 0;
  cursor: pointer;
}

.pay-err,
.checkout-err-banner {
  color: #e50010;
  font-size: 12px;
  margin: 4px 0 0;
}

.checkout-err-banner {
  padding: 10px 14px;
  background: #fff5f5;
  border: 1px solid #f5c2c7;
  margin-bottom: 14px;
}

.checkout-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 18px;
}

.checkout-btn--auto {
  width: auto !important;
  min-width: 150px;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  font-size: 14px;
  margin-bottom: 10px;
}

.summary-row--discount {
  color: #e50010;
}

.summary-row--total {
  font-size: 16px;
  font-weight: 700;
}

@media (max-width: 900px) {
  .checkout-grid {
    grid-template-columns: 1fr;
  }
}
</style>
