<script setup lang="ts">
import { ref, computed, reactive } from 'vue'
import CartList from '~/components/organisms/CartList.vue'
import BaseButton from '~/components/atoms/BaseButton.vue'
import PriceTag from '~/components/atoms/PriceTag.vue'
import { useCatalogStore } from '~/stores/useCatalogStore'
import { useUserStore } from '~/stores/useUserStore'
import { useUiStore } from '~/stores/useUiStore'
import { useCart } from '~/composables/useCart'
import { useProducts } from '~/composables/useProducts'
import type { Address, Order } from '~/types'

const catalogStore = useCatalogStore()
const userStore = useUserStore()
const uiStore = useUiStore()
const {
  PROMO_CODES,
  cart,
  cartCount,
  subtotal: cartTotal,
  activePromo,
  discount: cartDiscount,
  promoCode,
  addresses,
  changeQty,
  removeCartItem,
  setPromoCode,
  addAddress,
  removeAddress,
  setDefaultAddress,
  placeOrder
} = useCart()
const { getProductById: byId } = useProducts()

useHead({ title: 'Alışveriş Sepeti | H&M TR' })

const go = (r: string) => {
  if (r === 'sepet') return navigateTo('/sepet')
  if (r === 'favoriler') return navigateTo('/favoriler')
  if (r.startsWith('urun-')) return navigateTo('/urun/' + r.replace('urun-', ''))
  return navigateTo('/' + (r || 'kadin'))
}

const checkoutOpen = ref(false)
const orderDone = ref<Order | null>(null)

// İndirim kodu & hediye kartı
const promoInput = ref(promoCode.value || '')
const promoMsg = ref('')
const promoErr = ref('')
const giftOpen = ref(false)
const giftCardNum = ref('')
const giftCardPin = ref('')
const giftApplied = ref(0)
const giftErr = ref('')

// İletişim (e-posta & telefon)
const contactEmail = ref(userStore.user || userStore.newsletter || '')
const contactPhone = ref('')

// Adres yönetimi
const selectedAddrId = ref<number | null>((addresses.value.find((a) => a.isDefault) || addresses.value[0])?.id || null)
const showAddrForm = ref(!addresses.value.length)
const addrErr = ref('')
const newAddr = reactive({
  title: 'Ev',
  fullName: '',
  phone: '',
  city: 'İstanbul',
  district: '',
  neighborhood: '',
  addressLine: '',
  postalCode: '',
  isDefault: true
})

const CITIES = [
  'Adana', 'Ankara', 'Antalya', 'Aydın', 'Balıkesir', 'Bursa', 'Denizli', 'Diyarbakır',
  'Edirne', 'Erzurum', 'Eskişehir', 'Gaziantep', 'Hatay', 'İçel (Mersin)', 'İstanbul',
  'İzmir', 'Kayseri', 'Kocaeli', 'Konya', 'Malatya', 'Manisa', 'Muğla', 'Samsun',
  'Sakarya', 'Şanlıurfa', 'Tekirdağ', 'Trabzon', 'Van'
]

// Teslimat seçeneği
const deliveryMethod = ref<'standard' | 'express' | 'store'>('standard')
const pickupStore = ref('İstanbul – İstinyePark H&M')
const STORES = [
  'İstanbul – İstinyePark H&M',
  'İstanbul – Zorlu Center H&M',
  'İstanbul – Bağdat Caddesi H&M',
  'Ankara – Ankamall H&M',
  'İzmir – İstinyePark İzmir H&M',
  'Bursa – Korupark H&M'
]

// Ödeme yöntemi
const payMethod = ref<'card' | 'iban' | 'cod'>('card')
const card = reactive({ name: '', number: '', expiry: '', cvv: '', installment: '1' })
const ibanForm = reactive({ bank: 'Garanti BBVA', iban: 'TR', holder: '' })
const codType = ref('Nakit')
const ibanCopied = ref(false)
const agreedTerms = ref(false)
const checkoutErr = ref('')

const freeShippingThreshold = 1500
const remainingForFree = computed(() => Math.max(0, freeShippingThreshold - cartTotal.value))
const shippingCost = computed(() => {
  if (!cart.value.length) return 0
  if (deliveryMethod.value === 'store') return 0
  if (deliveryMethod.value === 'express') return 149.99
  if (cartTotal.value >= freeShippingThreshold || activePromo.value?.type === 'shipping') return 0
  return 79.99
})
const codFee = computed(() => (checkoutOpen.value && payMethod.value === 'cod') ? 29.90 : 0)
const grandTotal = computed(() => Math.max(0, +(cartTotal.value - cartDiscount.value - giftApplied.value + shippingCost.value + codFee.value).toFixed(2)))

const cardBrand = computed(() => {
  const n = card.number.replace(/\s+/g, '')
  if (/^4/.test(n)) return 'Visa'
  if (/^5[1-5]/.test(n)) return 'Mastercard'
  if (/^9792/.test(n)) return 'Troy'
  return ''
})

function applyPromo() {
  promoErr.value = ''
  promoMsg.value = ''
  const code = promoInput.value.trim().toUpperCase()
  if (!code) { promoErr.value = 'Lütfen bir indirim kodu girin.'; return }
  const found = PROMO_CODES[code]
  if (!found) { promoErr.value = 'Geçersiz indirim kodu. (Örn: HM10, HM20, INDIRIM150, KARGO)'; return }
  if (found.min && cartTotal.value < found.min) {
    promoErr.value = `Bu kod en az ${found.min} TL alışverişlerde geçerlidir.`
    return
  }
  setPromoCode(code)
  promoMsg.value = `${found.label} uygulandı.`
}

function clearPromo() {
  setPromoCode('')
  promoInput.value = ''
  promoMsg.value = ''
  promoErr.value = ''
}

function applyGiftCard() {
  giftErr.value = ''
  const num = giftCardNum.value.replace(/\D/g, '')
  const pin = giftCardPin.value.replace(/\D/g, '')
  if (num.length < 12) { giftErr.value = 'En az 12 haneli hediye kartı numarası girin.'; return }
  if (pin.length !== 4) { giftErr.value = '4 haneli PIN kodunu girin.'; return }
  giftApplied.value = Math.min(250, cartTotal.value)
}

function saveNewAddress() {
  addrErr.value = ''
  if (!newAddr.fullName.trim() || !newAddr.phone.trim() || !newAddr.district.trim() || !newAddr.addressLine.trim()) {
    addrErr.value = 'Ad soyad, telefon, ilçe ve açık adres alanları zorunludur.'
    return
  }
  const saved = addAddress({
    title: newAddr.title.trim() || 'Adres',
    fullName: newAddr.fullName.trim(),
    phone: newAddr.phone.trim(),
    city: newAddr.city,
    district: newAddr.district.trim(),
    neighborhood: newAddr.neighborhood.trim(),
    addressLine: newAddr.addressLine.trim(),
    postalCode: newAddr.postalCode.trim(),
    isDefault: newAddr.isDefault
  })
  selectedAddrId.value = saved.id
  if (!contactPhone.value) contactPhone.value = saved.phone
  showAddrForm.value = false
  newAddr.fullName = ''; newAddr.phone = ''; newAddr.district = ''; newAddr.neighborhood = ''; newAddr.addressLine = ''; newAddr.postalCode = ''
}

function formatCardNumber(e: Event) {
  const target = e.target as HTMLInputElement
  const digits = target.value.replace(/\D/g, '').slice(0, 16)
  card.number = digits.replace(/(.{4})/g, '$1 ').trim()
}

function formatExpiry(e: Event) {
  const target = e.target as HTMLInputElement
  const d = target.value.replace(/\D/g, '').slice(0, 4)
  card.expiry = d.length > 2 ? d.slice(0, 2) + '/' + d.slice(2) : d
}

function formatIban(e: Event) {
  const target = e.target as HTMLInputElement
  let raw = target.value.toUpperCase().replace(/[^A-Z0-9]/g, '')
  if (!raw.startsWith('TR')) raw = 'TR' + raw.replace(/^T?R?/, '')
  raw = raw.slice(0, 26)
  ibanForm.iban = raw.replace(/(.{4})/g, '$1 ').trim()
}

function copyStoreIban() {
  if (import.meta.client) {
    try { navigator.clipboard?.writeText('TR320006200000100006294812') } catch {}
  }
  ibanCopied.value = true
  setTimeout(() => { ibanCopied.value = false }, 2000)
}

function completeOrder() {
  checkoutErr.value = ''
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail.value.trim())) {
    checkoutErr.value = 'Lütfen geçerli bir e-posta adresi girin.'
    return
  }
  let chosenAddr: Address | undefined
  if (deliveryMethod.value !== 'store') {
    chosenAddr = addresses.value.find((a) => a.id === selectedAddrId.value)
    if (!chosenAddr) {
      checkoutErr.value = 'Lütfen teslimat adresi seçin veya yeni adres ekleyin.'
      return
    }
  }
  let paymentSummary = ''
  if (payMethod.value === 'card') {
    const digits = card.number.replace(/\s+/g, '')
    if (!card.name.trim() || digits.length < 16 || !/^\d{2}\/\d{2}$/.test(card.expiry) || card.cvv.replace(/\D/g, '').length < 3) {
      checkoutErr.value = 'Lütfen kart üzerindeki isim, 16 haneli kart numarası, SKT (AA/YY) ve CVV bilgilerini eksiksiz girin.'
      return
    }
    paymentSummary = `${cardBrand.value || 'Kart'} (•••• ${digits.slice(-4)}) · ${card.installment === '1' ? 'Tek Çekim' : card.installment + ' Taksit'}`
  } else if (payMethod.value === 'iban') {
    const cleanIban = ibanForm.iban.replace(/\s+/g, '')
    if (!/^TR\d{24}$/.test(cleanIban) || !ibanForm.holder.trim()) {
      checkoutErr.value = 'Lütfen geçerli 26 haneli TR IBAN numaranızı ve hesap sahibi adını girin.'
      return
    }
    paymentSummary = `Havale / EFT (${ibanForm.bank} · ${cleanIban.slice(0, 6)}••••${cleanIban.slice(-4)})`
  } else {
    paymentSummary = `Kapıda Ödeme (${codType.value})`
  }
  if (!agreedTerms.value) {
    checkoutErr.value = 'Devam etmek için satış sözleşmesini onaylayın.'
    return
  }

  const order: Order = {
    id: 'HM-' + Math.floor(100000 + Math.random() * 900000),
    date: new Date().toLocaleDateString('tr-TR'),
    email: contactEmail.value.trim(),
    phone: contactPhone.value.trim() || chosenAddr?.phone || '',
    delivery: deliveryMethod.value === 'store' ? `Mağazadan Teslim (${pickupStore.value})` : deliveryMethod.value === 'express' ? 'Hızlı Teslimat' : 'Standart Teslimat',
    address: chosenAddr ? `${chosenAddr.title} — ${chosenAddr.fullName}, ${chosenAddr.addressLine}, ${chosenAddr.district}/${chosenAddr.city}` : pickupStore.value,
    paymentMethod: paymentSummary,
    items: cart.value.map((l) => ({
      id: l.id,
      name: byId(l.id)?.name || 'Ürün',
      price: byId(l.id)?.price || l.unitPrice || 0,
      color: byId(l.id)?.colors?.[l.color]?.n || '',
      size: l.size,
      qty: l.qty
    })),
    subtotal: cartTotal.value,
    discount: cartDiscount.value + giftApplied.value,
    discountCode: promoCode.value || '',
    shipping: shippingCost.value + codFee.value,
    total: grandTotal.value,
    status: payMethod.value === 'iban' ? 'Havale Onayı Bekleniyor' : 'Sipariş Hazırlanıyor'
  }

  placeOrder(order)
  giftApplied.value = 0
  orderDone.value = order
  checkoutOpen.value = false
}
</script>
<template>
  <h1 class="pt">{{ orderDone ? 'Siparişiniz Alındı' : checkoutOpen ? 'Ödeme Adımı' : `Sepetim (${cartCount})` }}</h1>

  <!-- Sipariş Onay Ekranı -->
  <div v-if="orderDone" class="done-box">
    <div class="done-badge">✓ SİPARİŞ ONAYLANDI</div>
    <h2>Teşekkürler! Sipariş Numaranız: <b>{{ orderDone.id }}</b></h2>
    <p class="done-sub">Sipariş özetiniz <b>{{ orderDone.email }}</b> adresine gönderildi.</p>
    <div class="done-grid">
      <div><span>Durum</span><b>{{ orderDone.status }}</b></div>
      <div><span>Teslimat</span><b>{{ orderDone.delivery }}</b></div>
      <div><span>Adres</span><b>{{ orderDone.address }}</b></div>
      <div><span>Ödeme Yöntemi</span><b>{{ orderDone.paymentMethod }}</b></div>
      <div><span>Toplam Tutar</span><b><PriceTag :value="orderDone.total" /></b></div>
    </div>
    <div class="done-actions">
      <BaseButton @click="orderDone = null; go(catalogStore.dept)">Alışverişe Devam Et</BaseButton>
      <BaseButton variant="outline" @click="uiStore.login = true">Siparişlerimi Gör</BaseButton>
    </div>
  </div>

  <!-- Sepet & Ödeme Grid -->
  <div v-else class="cart-wrap">
    <div class="cart-main">
      <template v-if="!checkoutOpen">
        <CartList
          :cart="cart"
          :products="catalogStore.products"
          :dept="catalogStore.dept"
          :cart-total="cartTotal"
          @change-qty="(i, d) => changeQty(i, d)"
          @remove-item="(i) => removeCartItem(i)"
          @open-product="(id) => navigateTo('/urun/' + id)"
          @continue-shopping="(d) => navigateTo('/' + d)"
        />

        <!-- İndirim Kodu ve Hediye Kartı -->
        <div v-if="cart.length" class="promo-box">
          <h3>İndirim Kodu &amp; Hediye Kartı</h3>
          <div v-if="activePromo" class="promo-active">
            <span>✓ <b>{{ activePromo.code }}</b> — {{ activePromo.label }}</span>
            <button class="lnk" @click="clearPromo">Kaldır</button>
          </div>
          <form v-else class="promo-row" @submit.prevent="applyPromo">
            <input v-model="promoInput" placeholder="İndirim kodu girin (örn: HM10, HM20, INDIRIM150, KARGO)" />
            <button type="submit" class="btn-outline">Uygula</button>
          </form>
          <p v-if="promoErr" class="err">{{ promoErr }}</p>
          <p v-if="promoMsg" class="ok">{{ promoMsg }}</p>

          <button class="lnk gift-tgl" @click="giftOpen = !giftOpen">{{ giftOpen ? '− Hediye kartını gizle' : '+ Hediye kartı ekle' }}</button>
          <div v-if="giftOpen" class="gift-box">
            <div class="gift-row">
              <input v-model="giftCardNum" placeholder="Hediye Kartı No (en az 12 hane)" maxlength="19" />
              <input v-model="giftCardPin" placeholder="PIN (4 hane)" maxlength="4" style="max-width:110px" />
              <button type="button" class="btn-outline" @click="applyGiftCard">Ekle</button>
            </div>
            <p v-if="giftErr" class="err">{{ giftErr }}</p>
            <p v-if="giftApplied" class="ok">✓ Hediye kartından <PriceTag :value="giftApplied" /> uygulandı.</p>
          </div>
        </div>
      </template>

      <!-- Ödeme Adımı Formları -->
      <template v-else>
        <button class="back-lnk" @click="checkoutOpen = false">← Sepete geri dön</button>

        <!-- 1. E-posta & İletişim -->
        <section class="chk-sec">
          <h3>1. İletişim Bilgileri (E-posta &amp; Telefon)</h3>
          <div class="form-grid">
            <label>E-posta Adresi *<input v-model="contactEmail" type="email" placeholder="ornek@eposta.com" /></label>
            <label>Telefon Numarası<input v-model="contactPhone" type="tel" placeholder="05XX XXX XX XX" /></label>
          </div>
        </section>

        <!-- 2. Teslimat Yöntemi & Adres -->
        <section class="chk-sec">
          <h3>2. Teslimat Seçeneği ve Adres</h3>
          <div class="del-opts">
            <label class="rad-card" :class="{ on: deliveryMethod === 'standard' }">
              <input type="radio" v-model="deliveryMethod" value="standard" />
              <div><b>Standart Teslimat (2–4 iş günü)</b><small>{{ cartTotal >= freeShippingThreshold || activePromo?.type === 'shipping' ? 'Ücretsiz' : '79,99 TL' }}</small></div>
            </label>
            <label class="rad-card" :class="{ on: deliveryMethod === 'express' }">
              <input type="radio" v-model="deliveryMethod" value="express" />
              <div><b>Hızlı Teslimat (1 iş günü)</b><small>149,99 TL</small></div>
            </label>
            <label class="rad-card" :class="{ on: deliveryMethod === 'store' }">
              <input type="radio" v-model="deliveryMethod" value="store" />
              <div><b>Mağazadan Teslim Al</b><small>Ücretsiz</small></div>
            </label>
          </div>

          <div v-if="deliveryMethod === 'store'" class="store-pick">
            <label>Teslim Alınacak Mağaza
              <select v-model="pickupStore"><option v-for="s in STORES" :key="s" :value="s">{{ s }}</option></select>
            </label>
          </div>

          <div v-else class="addr-area">
            <div v-if="addresses.length" class="addr-list">
              <label v-for="a in addresses" :key="a.id" class="addr-card" :class="{ on: selectedAddrId === a.id }">
                <input type="radio" v-model="selectedAddrId" :value="a.id" />
                <div class="addr-info">
                  <div><b>{{ a.title }}</b> <span v-if="a.isDefault" class="tag">Varsayılan</span></div>
                  <p>{{ a.fullName }} · {{ a.phone }}</p>
                  <p>{{ a.neighborhood ? a.neighborhood + ', ' : '' }}{{ a.addressLine }}, {{ a.district }} / {{ a.city }} {{ a.postalCode }}</p>
                </div>
                <div class="addr-act">
                  <button type="button" v-if="!a.isDefault" class="lnk" @click.prevent="setDefaultAddress(a.id)">Varsayılan yap</button>
                  <button type="button" class="lnk" @click.prevent="removeAddress(a.id); if (selectedAddrId === a.id) selectedAddrId = addresses[0]?.id || null">Sil</button>
                </div>
              </label>
            </div>

            <button type="button" class="btn-outline" style="margin-top:8px" @click="showAddrForm = !showAddrForm">
              {{ showAddrForm ? '− Adres Formunu Kapat' : '+ Yeni Adres Ekle' }}
            </button>

            <div v-if="showAddrForm" class="addr-form">
              <div class="form-grid">
                <label>Adres Başlığı *<input v-model="newAddr.title" placeholder="Ev, İş vb." /></label>
                <label>Ad Soyad *<input v-model="newAddr.fullName" placeholder="Adınız Soyadınız" /></label>
                <label>Telefon *<input v-model="newAddr.phone" placeholder="05XX XXX XX XX" /></label>
                <label>İl *
                  <select v-model="newAddr.city"><option v-for="c in CITIES" :key="c" :value="c">{{ c }}</option></select>
                </label>
                <label>İlçe *<input v-model="newAddr.district" placeholder="Örn: Kadıköy" /></label>
                <label>Mahalle<input v-model="newAddr.neighborhood" placeholder="Örn: Fenerbahçe Mah." /></label>
                <label class="full">Açık Adres *<input v-model="newAddr.addressLine" placeholder="Sokak, bina no, daire no" /></label>
                <label>Posta Kodu<input v-model="newAddr.postalCode" placeholder="34000" maxlength="5" /></label>
              </div>
              <label class="chk-inline"><input type="checkbox" v-model="newAddr.isDefault" /> Varsayılan adres olarak kaydet</label>
              <p v-if="addrErr" class="err">{{ addrErr }}</p>
              <button type="button" class="btn-dark" @click="saveNewAddress">Adresi Kaydet</button>
            </div>
          </div>
        </section>

        <!-- 3. Ödeme Yöntemi -->
        <section class="chk-sec">
          <h3>3. Ödeme Yöntemi</h3>
          <div class="pay-tabs">
            <button type="button" :class="{ on: payMethod === 'card' }" @click="payMethod = 'card'">Kredi / Banka Kartı</button>
            <button type="button" :class="{ on: payMethod === 'iban' }" @click="payMethod = 'iban'">IBAN ile Havale / EFT</button>
            <button type="button" :class="{ on: payMethod === 'cod' }" @click="payMethod = 'cod'">Kapıda Ödeme</button>
          </div>

          <!-- Kart Formu -->
          <div v-if="payMethod === 'card'" class="pay-panel">
            <div class="form-grid">
              <label class="full">Kart Üzerindeki İsim *<input v-model="card.name" placeholder="AD SOYAD" /></label>
              <label class="full">
                Kart Numarası * <span v-if="cardBrand" class="brand-pill">{{ cardBrand }}</span>
                <input :value="card.number" @input="formatCardNumber" placeholder="0000 0000 0000 0000" maxlength="19" />
              </label>
              <label>Son Kullanma (AA/YY) *<input :value="card.expiry" @input="formatExpiry" placeholder="AA/YY" maxlength="5" /></label>
              <label>CVV *<input v-model="card.cvv" type="password" placeholder="000" maxlength="4" /></label>
              <label class="full">Taksit Seçeneği
                <select v-model="card.installment">
                  <option value="1">Tek Çekim — {{ grandTotal.toLocaleString('tr-TR', { minimumFractionDigits: 2 }) }} TL</option>
                  <option value="3">3 Taksit — {{ (grandTotal / 3).toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) }} TL x 3</option>
                  <option value="6">6 Taksit — {{ (grandTotal / 6).toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) }} TL x 6</option>
                </select>
              </label>
            </div>
          </div>

          <!-- IBAN / Havale-EFT Formu -->
          <div v-else-if="payMethod === 'iban'" class="pay-panel">
            <div class="iban-info">
              <p><b>H&amp;M Türkiye Havale / EFT Hesap Bilgileri</b></p>
              <p>Alıcı: <b>H&amp;M Hennes &amp; Mauritz Tekstil Ltd. Şti.</b></p>
              <div class="iban-copy-row">
                <code>TR32 0006 2000 0010 0006 2948 12</code>
                <button type="button" class="btn-outline" @click="copyStoreIban">{{ ibanCopied ? 'Kopyalandı ✓' : 'IBAN Kopyala' }}</button>
              </div>
              <small>Ödemenizin hızlı eşleşmesi için kendi IBAN bilginizi aşağıya girin.</small>
            </div>
            <div class="form-grid" style="margin-top:14px">
              <label>Bankanız
                <select v-model="ibanForm.bank">
                  <option>Garanti BBVA</option><option>Ziraat Bankası</option><option>İş Bankası</option>
                  <option>Yapı Kredi</option><option>Akbank</option><option>QNB</option><option>Enpara</option><option>Diğer</option>
                </select>
              </label>
              <label>Hesap Sahibi Ad Soyad *<input v-model="ibanForm.holder" placeholder="Ad Soyad" /></label>
              <label class="full">Gönderici IBAN Numaranız (26 Hane) *
                <input :value="ibanForm.iban" @input="formatIban" placeholder="TR00 0000 0000 0000 0000 0000 00" maxlength="32" />
              </label>
            </div>
          </div>

          <!-- Kapıda Ödeme -->
          <div v-else class="pay-panel">
            <p class="cod-note">Kapıda ödeme hizmet bedeli: <b>29,90 TL</b>. Teslimat sırasında kuryeye ödeme yapabilirsiniz.</p>
            <div class="del-opts">
              <label class="rad-card" :class="{ on: codType === 'Nakit' }"><input type="radio" v-model="codType" value="Nakit" /><b>Kapıda Nakit</b></label>
              <label class="rad-card" :class="{ on: codType === 'Kredi Kartı' }"><input type="radio" v-model="codType" value="Kredi Kartı" /><b>Kapıda Kredi Kartı</b></label>
            </div>
          </div>

          <label class="chk-inline terms">
            <input type="checkbox" v-model="agreedTerms" />
            <span><b>Ön Bilgilendirme Koşulları</b> ve <b>Mesafeli Satış Sözleşmesi</b>'ni okudum, onaylıyorum.</span>
          </label>
          <p v-if="checkoutErr" class="err">{{ checkoutErr }}</p>
        </section>
      </template>
    </div>

    <!-- Sağ Sütun: Sipariş Özeti -->
    <aside v-if="cart.length" class="cart-sum">
      <h3>Sipariş Özeti</h3>
      <div v-if="remainingForFree > 0 && deliveryMethod === 'standard'" class="free-bar">
        Ücretsiz kargo için <b><PriceTag :value="remainingForFree" /></b> daha ekleyin!
      </div>
      <div v-else-if="deliveryMethod !== 'express'" class="free-bar ok">✓ Ücretsiz kargo hakkı kazandınız</div>

      <div class="sum-row"><span>Ürünlerin Ara Toplamı</span><PriceTag :value="cartTotal" /></div>
      <div v-if="cartDiscount > 0" class="sum-row disc"><span>İndirim ({{ promoCode }})</span><span>−<PriceTag :value="cartDiscount" /></span></div>
      <div v-if="giftApplied > 0" class="sum-row disc"><span>Hediye Kartı</span><span>−<PriceTag :value="giftApplied" /></span></div>
      <div class="sum-row"><span>Kargo Ücreti</span><span>{{ shippingCost === 0 ? 'Ücretsiz' : '' }}<PriceTag v-if="shippingCost > 0" :value="shippingCost" /></span></div>
      <div v-if="codFee > 0" class="sum-row"><span>Kapıda Ödeme Bedeli</span><PriceTag :value="codFee" /></div>
      <div class="sum-total"><b>Toplam</b><PriceTag :value="grandTotal" /></div>

      <BaseButton v-if="!checkoutOpen" style="margin-top:16px;width:100%" @click="checkoutOpen = true">Ödemeye geç</BaseButton>
      <BaseButton v-else style="margin-top:16px;width:100%" @click="completeOrder">Siparişi Tamamla</BaseButton>

      <div class="sum-notes">
        <p>🔒 256-bit SSL ile güvenli ödeme</p>
        <p>↺ 30 gün içinde ücretsiz iade</p>
      </div>
    </aside>
  </div>
</template>
<style scoped>
.cart-wrap{display:grid;grid-template-columns:1fr 340px;gap:32px;margin:0 20px;align-items:start}
@media(max-width:900px){.cart-wrap{grid-template-columns:1fr}}
.promo-box,.chk-sec{margin-top:22px;padding:18px;border:1px solid var(--line);background:var(--bg)}
.promo-box h3,.chk-sec h3{margin:0 0 12px;font-size:13px;text-transform:uppercase;letter-spacing:.3px}
.promo-row,.gift-row{display:flex;gap:8px;flex-wrap:wrap}
.promo-row input,.gift-row input,.form-grid input,.form-grid select,.store-pick select{flex:1;min-width:160px;height:40px;border:1px solid #999;padding:0 12px;font-size:13px;background:var(--bg)}
.promo-active{display:flex;justify-content:space-between;align-items:center;background:var(--card);padding:10px 12px;font-size:13px}
.gift-tgl{display:inline-block;margin-top:10px;font-size:12px}.gift-box{margin-top:10px}
.btn-outline{height:40px;padding:0 16px;border:1px solid var(--fg);font-size:12px;font-weight:700;text-transform:uppercase;background:var(--bg)}
.btn-outline:hover{background:var(--fg);color:var(--bg)}
.btn-dark{height:40px;padding:0 20px;background:var(--fg);color:var(--bg);font-size:12px;font-weight:700;text-transform:uppercase;margin-top:10px}
.back-lnk{font-size:12px;text-decoration:underline;margin-bottom:10px;display:inline-block}
.form-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.form-grid label,.store-pick label{display:flex;flex-direction:column;gap:5px;font-size:12px;font-weight:600}
.form-grid label.full{grid-column:1 / -1}
@media(max-width:600px){.form-grid{grid-template-columns:1fr}}
.del-opts{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px;margin-bottom:12px}
.rad-card{display:flex;align-items:flex-start;gap:8px;padding:12px;border:1px solid var(--line);cursor:pointer;font-size:12px}
.rad-card.on{border-color:var(--fg);background:var(--card)}
.rad-card b{display:block}.rad-card small{color:var(--mut)}
.addr-list{display:flex;flex-direction:column;gap:8px}
.addr-card{display:flex;gap:10px;align-items:flex-start;padding:12px;border:1px solid var(--line);cursor:pointer}
.addr-card.on{border-color:var(--fg);background:var(--card)}
.addr-info{flex:1;font-size:12px}.addr-info p{margin:3px 0;color:var(--mut)}
.addr-act{display:flex;flex-direction:column;gap:4px;font-size:11px;align-items:flex-end}
.tag{background:var(--fg);color:var(--bg);font-size:10px;padding:2px 6px;margin-left:6px;text-transform:uppercase}
.addr-form{margin-top:14px;padding-top:14px;border-top:1px solid var(--line)}
.chk-inline{display:flex;align-items:center;gap:8px;font-size:12px;margin-top:12px;cursor:pointer}
.pay-tabs{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px}
.pay-tabs button{padding:10px 14px;border:1px solid var(--line);font-size:12px;font-weight:600}
.pay-tabs button.on{border-color:var(--fg);background:var(--fg);color:var(--bg)}
.brand-pill{display:inline-block;background:var(--fg);color:var(--bg);font-size:10px;padding:1px 6px;margin-left:6px}
.iban-info{background:var(--card);padding:12px 14px;font-size:12px}.iban-info p{margin:0 0 6px}
.iban-copy-row{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin:8px 0}
.iban-copy-row code{background:var(--bg);padding:6px 10px;border:1px solid var(--line);font-size:12px;font-weight:700}
.cod-note{font-size:12px;margin:0 0 10px;color:var(--mut)}
.terms{margin-top:16px;padding-top:12px;border-top:1px solid var(--line)}
.cart-sum{border:1px solid var(--line);padding:20px;background:var(--card);position:sticky;top:80px}
.cart-sum h3{margin:0 0 14px;font-size:14px;text-transform:uppercase}
.free-bar{background:var(--bg);border:1px solid var(--line);padding:8px 10px;font-size:12px;margin-bottom:14px}
.free-bar.ok{border-color:#2c6e49;color:#2c6e49}
.sum-row{display:flex;justify-content:space-between;font-size:13px;margin:8px 0}
.sum-row.disc{color:#1b6e35;font-weight:600}
.sum-total{display:flex;justify-content:space-between;font-size:16px;margin-top:14px;padding-top:12px;border-top:1px solid var(--line)}
.sum-notes{margin-top:14px;font-size:11px;color:var(--mut)}.sum-notes p{margin:4px 0}
.err{color:var(--red);font-size:12px;margin:8px 0 0}
.ok{color:#1b6e35;font-size:12px;margin:8px 0 0}
.done-box{max-width:680px;margin:0 20px;padding:24px;border:1px solid var(--line);background:var(--card)}
.done-badge{display:inline-block;background:#1b6e35;color:#fff;font-size:11px;font-weight:700;padding:4px 10px;margin-bottom:10px}
.done-box h2{margin:6px 0;font-size:20px}.done-sub{color:var(--mut);margin:0 0 18px}
.done-grid{display:grid;gap:10px;background:var(--bg);padding:16px;border:1px solid var(--line);margin-bottom:18px}
.done-grid div{display:flex;justify-content:space-between;gap:12px;font-size:13px}.done-grid span{color:var(--mut)}
.done-actions{display:flex;gap:10px;flex-wrap:wrap}
</style>
