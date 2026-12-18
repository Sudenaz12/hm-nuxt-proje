<script setup lang="ts">
import { ref } from 'vue'
import BaseButton from '~/components/atoms/BaseButton.vue'
import BaseTag from '~/components/atoms/BaseTag.vue'
import AddressModal from '~/components/organisms/AddressModal.vue'
import { useToast } from '~/composables/useToast'
import { useCartStore } from '~/stores/useCartStore'
import type { Address } from '~/types'

definePageMeta({
  layout: 'account',
  middleware: 'auth'
})

useSeoMeta({
  title: 'Adreslerim | H&M TR',
  description: 'Kayıtlı teslimat adreslerinizi yönetin.'
})

const cartStore = useCartStore()
const toast = useToast()

const modalOpen = ref(false)
const editingAddress = ref<Address | null>(null)

function openCreate() {
  editingAddress.value = null
  modalOpen.value = true
}

function openEdit(addr: Address) {
  editingAddress.value = addr
  modalOpen.value = true
}

function handleSave(payload: Omit<Address, 'id'>, editId?: number) {
  if (editId) {
    const idx = cartStore.addresses.findIndex((a) => a.id === editId)
    if (idx >= 0) {
      if (payload.isDefault) {
        cartStore.addresses.forEach((a) => {
          a.isDefault = false
        })
      }
      cartStore.addresses[idx] = { ...payload, id: editId }
      toast.success('Adres güncellendi.')
    }
  } else {
    cartStore.addAddress(payload)
    toast.success('Yeni adres eklendi.')
  }
  modalOpen.value = false
}

function handleRemove(id: number) {
  cartStore.removeAddress(id)
  toast.info('Adres silindi.')
}
</script>

<template>
  <section class="addresses-page">
    <div class="addresses-head">
      <h1>ADRESLERİM</h1>
      <BaseButton variant="primary" @click="openCreate">+ Yeni Adres Ekle</BaseButton>
    </div>

    <div v-if="!cartStore.addresses.length" class="addresses-empty">
      <p>Henüz kayıtlı bir adresiniz yok.</p>
      <BaseButton variant="secondary" @click="openCreate">İlk Adresini Ekle</BaseButton>
    </div>

    <div v-else class="addresses-grid">
      <article v-for="addr in cartStore.addresses" :key="addr.id" class="addr-card">
        <div class="addr-card__top">
          <strong>{{ addr.title }}</strong>
          <BaseTag v-if="addr.isDefault" variant="dark">Varsayılan</BaseTag>
        </div>
        <p>{{ addr.fullName }}</p>
        <p>{{ addr.addressLine }}</p>
        <p>{{ addr.district }} / {{ addr.city }}</p>
        <p>{{ addr.phone }}</p>

        <div class="addr-card__actions">
          <button type="button" @click="openEdit(addr)">Düzenle</button>
          <button v-if="!addr.isDefault" type="button" @click="cartStore.setDefaultAddress(addr.id)">
            Varsayılan Yap
          </button>
          <button type="button" class="danger" @click="handleRemove(addr.id)">Sil</button>
        </div>
      </article>
    </div>

    <AddressModal
      :open="modalOpen"
      :address="editingAddress"
      @close="modalOpen = false"
      @save="handleSave"
    />
  </section>
</template>

<style scoped>
.addresses-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.addresses-head h1 {
  margin: 0;
  font-size: 22px;
  font-weight: 700;
}

.addresses-empty {
  border: 1px solid #e5e5e5;
  padding: 40px 20px;
  text-align: center;
}

.addresses-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.addr-card {
  border: 1px solid #e5e5e5;
  padding: 18px 20px;
  background: #fff;
}

.addr-card__top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.addr-card p {
  margin: 0 0 4px;
  font-size: 13px;
  color: #444;
}

.addr-card__actions {
  display: flex;
  gap: 14px;
  margin-top: 12px;
}

.addr-card__actions button {
  border: 0;
  background: transparent;
  padding: 0;
  font-size: 12px;
  font-weight: 600;
  text-decoration: underline;
  cursor: pointer;
  color: #222;
}

.addr-card__actions button.danger {
  color: #e50010;
}

@media (max-width: 720px) {
  .addresses-grid {
    grid-template-columns: 1fr;
  }
}
</style>
