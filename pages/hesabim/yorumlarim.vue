<script setup lang="ts">
import { reactive, ref } from 'vue'
import BaseButton from '~/components/atoms/BaseButton.vue'
import BaseInput from '~/components/atoms/BaseInput.vue'
import BaseLabel from '~/components/atoms/BaseLabel.vue'
import BaseRating from '~/components/atoms/BaseRating.vue'
import { useToast } from '~/composables/useToast'

interface UserReview {
  id: number
  productName: string
  rating: number
  comment: string
  date: string
}

definePageMeta({
  layout: 'account',
  middleware: 'auth'
})

useSeoMeta({
  title: 'Yorumlarım | H&M TR',
  description: 'Ürün yorumlarınızı ve değerlendirmelerinizi yönetin.'
})

const toast = useToast()

const reviews = ref<UserReview[]>([
  {
    id: 1,
    productName: 'Pamuklu Oversize Tişört',
    rating: 5,
    comment: 'Kumaşı çok kaliteli ve kalıbı tam istediğim gibi.',
    date: new Date().toLocaleDateString('tr-TR')
  }
])

const draft = reactive({
  productName: '',
  rating: 5,
  comment: ''
})
const error = ref('')

function addReview() {
  error.value = ''
  if (!draft.productName.trim() || draft.comment.trim().length < 5) {
    error.value = 'Ürün adı ve en az 5 karakterlik yorum girin.'
    return
  }
  reviews.value.unshift({
    id: Date.now(),
    productName: draft.productName.trim(),
    rating: draft.rating,
    comment: draft.comment.trim(),
    date: new Date().toLocaleDateString('tr-TR')
  })
  draft.productName = ''
  draft.comment = ''
  draft.rating = 5
  toast.success('Yorumunuz eklendi.')
}

function removeReview(id: number) {
  reviews.value = reviews.value.filter((r) => r.id !== id)
  toast.info('Yorum silindi.')
}
</script>

<template>
  <section class="reviews-page">
    <h1>YORUMLARIM</h1>

    <form class="review-form" @submit.prevent="addReview">
      <h2>Yeni Değerlendirme Ekle</h2>
      <div class="review-field">
        <BaseLabel for="rev-prod" required>Ürün Adı</BaseLabel>
        <BaseInput id="rev-prod" v-model="draft.productName" placeholder="Ör. Yün Karışımlı Kaban" />
      </div>
      <div class="review-field">
        <BaseLabel for="rev-rate">Puan (1-5)</BaseLabel>
        <select id="rev-rate" v-model.number="draft.rating" class="review-select">
          <option :value="5">5 Yıldız</option>
          <option :value="4">4 Yıldız</option>
          <option :value="3">3 Yıldız</option>
          <option :value="2">2 Yıldız</option>
          <option :value="1">1 Yıldız</option>
        </select>
      </div>
      <div class="review-field">
        <BaseLabel for="rev-comment" required>Yorumunuz</BaseLabel>
        <BaseInput id="rev-comment" v-model="draft.comment" placeholder="Deneyiminizi paylaşın..." />
      </div>
      <p v-if="error" class="review-err">{{ error }}</p>
      <BaseButton type="submit" variant="primary">Yorumu Gönder</BaseButton>
    </form>

    <div v-if="!reviews.length" class="reviews-empty">
      <p>Henüz ürün yorumunuz bulunmuyor.</p>
    </div>

    <div v-else class="reviews-list">
      <article v-for="rev in reviews" :key="rev.id" class="review-card">
        <div class="review-card__top">
          <strong>{{ rev.productName }}</strong>
          <BaseRating :rating="rev.rating" />
        </div>
        <p class="review-card__body">{{ rev.comment }}</p>
        <div class="review-card__foot">
          <span>{{ rev.date }}</span>
          <button type="button" @click="removeReview(rev.id)">Sil</button>
        </div>
      </article>
    </div>
  </section>
</template>

<style scoped>
.reviews-page h1 {
  margin: 0 0 20px;
  font-size: 22px;
  font-weight: 700;
}

.review-form {
  border: 1px solid #e5e5e5;
  padding: 20px;
  margin-bottom: 24px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-width: 560px;
}

.review-form h2 {
  margin: 0;
  font-size: 15px;
}

.review-field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.review-select {
  padding: 10px 12px;
  border: 1px solid #ccc;
  background: #fff;
}

.review-err {
  margin: 0;
  font-size: 12px;
  color: #e50010;
}

.reviews-empty {
  border: 1px solid #e5e5e5;
  padding: 32px;
  text-align: center;
}

.reviews-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.review-card {
  border: 1px solid #e5e5e5;
  padding: 16px 20px;
  background: #fff;
}

.review-card__top,
.review-card__foot {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.review-card__body {
  margin: 10px 0;
  font-size: 14px;
  color: #333;
}

.review-card__foot {
  font-size: 12px;
  color: #666;
}

.review-card__foot button {
  border: 0;
  background: transparent;
  color: #e50010;
  cursor: pointer;
  text-decoration: underline;
}
</style>
