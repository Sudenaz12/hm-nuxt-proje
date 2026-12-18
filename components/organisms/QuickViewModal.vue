<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import BaseButton from '../atoms/BaseButton.vue'
import BaseIcon from '../atoms/BaseIcon.vue'
import BaseImage from '../atoms/BaseImage.vue'
import BaseRating from '../atoms/BaseRating.vue'
import BaseTag from '../atoms/BaseTag.vue'
import PriceTag from '../atoms/PriceTag.vue'
import ColorSwatches from '../molecules/ColorSwatches.vue'
import SizeSelector from '../molecules/SizeSelector.vue'
import { useCart } from '~/composables/useCart'
import { useFavorites } from '~/composables/useFavorites'
import { useToast } from '~/composables/useToast'
import type { Product } from '~/types'
import { productImages, sizesOf, stockOf } from '~/utils/catalogHelpers'

const props = defineProps<{
  open: boolean
  product: Product | null
}>()

const emit = defineEmits<{
  (e: 'close'): void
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

const { addToCart } = useCart()
const { isFavorite, toggleFavorite } = useFavorites()
const toast = useToast()

const selectedColor = ref(0)
const selectedSize = ref('')
const sizeError = ref('')

const sizes = computed(() => (props.product ? sizesOf(props.product) : []))
const imageSrc = computed(() => {
  if (!props.product) return ''
  return productImages(props.product, selectedColor.value)[0] || ''
})
const favActive = computed(() => (props.product ? isFavorite(props.product.id) : false))

watch(
  () => [props.open, props.product?.id],
  () => {
    selectedColor.value = 0
    selectedSize.value = sizes.value[0] || ''
    sizeError.value = ''
  },
  { immediate: true }
)

function handleAdd() {
  if (!props.product) return
  if (!selectedSize.value) {
    sizeError.value = 'Lütfen bir beden seçin.'
    return
  }
  const ok = addToCart(props.product.id, selectedColor.value, selectedSize.value)
  if (ok) {
    toast.success(`${props.product.name} sepete eklendi.`)
    emit('close')
  } else {
    toast.error('Seçilen beden için stok bulunmuyor.')
  }
}

function handleToggleFav() {
  if (!props.product) return
  const wasFav = isFavorite(props.product.id)
  toggleFavorite(props.product.id)
  toast.info(wasFav ? 'Favorilerden çıkarıldı.' : 'Favorilere eklendi.')
}
</script>

<template>
  <Teleport to="body">
    <div v-if="open && product" class="qv-bg" @click.self="emit('close')">
      <div class="qv-modal" role="dialog" aria-modal="true" :aria-label="product.name">
        <button type="button" class="qv-close" aria-label="Kapat" @click="emit('close')">
          <BaseIcon name="close" :size="18" />
        </button>

        <div class="qv-grid">
          <div class="qv-media">
            <BaseImage :src="imageSrc" :alt="product.name" />
          </div>

          <div class="qv-body">
            <div class="qv-tags">
              <BaseTag v-if="product.isNew" variant="new">Yeni</BaseTag>
              <BaseTag v-if="product.old" variant="sale">İndirim</BaseTag>
            </div>

            <h2 class="qv-title">{{ product.name }}</h2>
            <PriceTag :price="product.price" :old-price="product.old" />

            <BaseRating
              v-if="product.reviews"
              :rating="Number(product.reviews.avg)"
              :count="product.reviews.n"
            />

            <div class="qv-section">
              <p class="qv-label">
                Renk: <strong>{{ product.colors?.[selectedColor]?.n || 'Standart' }}</strong>
              </p>
              <ColorSwatches
                v-if="product.colors?.length"
                :colors="product.colors"
                :active="selectedColor"
                @select="(i) => (selectedColor = i)"
              />
            </div>

            <div class="qv-section">
              <p class="qv-label">Beden</p>
              <SizeSelector
                :sizes="sizes"
                :active="selectedSize"
                :stock-of="(s: string) => stockOf(product!, s)"
                @select="(s: string) => { selectedSize = s; sizeError = '' }"
              />
              <p v-if="sizeError" class="qv-err">{{ sizeError }}</p>
            </div>

            <div class="qv-actions">
              <BaseButton variant="primary" class="qv-add" @click="handleAdd">
                Sepete Ekle
              </BaseButton>
              <BaseButton variant="secondary" @click="handleToggleFav">
                {{ favActive ? 'Favorilerde' : 'Favorile' }}
              </BaseButton>
            </div>

            <NuxtLink :to="`/urun/${product.id}`" class="qv-link" @click="emit('close')">
              Ürün Detaylarına Git →
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.qv-bg {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.55);
  z-index: 1200;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
}

.qv-modal {
  position: relative;
  background: #fff;
  width: 100%;
  max-width: 780px;
  max-height: 90vh;
  overflow-y: auto;
  padding: 24px;
  color: #222;
}

.qv-close {
  position: absolute;
  top: 16px;
  right: 16px;
  border: 0;
  background: transparent;
  cursor: pointer;
  padding: 4px;
  color: #222;
}

.qv-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
}

.qv-media {
  background: #f5f5f5;
  aspect-ratio: 3 / 4;
  overflow: hidden;
}

.qv-media :deep(img) {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.qv-body {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.qv-tags {
  display: flex;
  gap: 8px;
}

.qv-title {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
}

.qv-section {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.qv-label {
  margin: 0;
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: #555;
}

.qv-err {
  margin: 0;
  font-size: 12px;
  color: #e50010;
}

.qv-actions {
  display: flex;
  gap: 10px;
  margin-top: 4px;
}

.qv-add {
  flex: 1;
}

.qv-link {
  font-size: 13px;
  font-weight: 600;
  color: #222;
  text-decoration: underline;
  text-underline-offset: 4px;
}

@media (max-width: 680px) {
  .qv-grid {
    grid-template-columns: 1fr;
  }
}
</style>
