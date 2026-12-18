<script setup lang="ts">
import { ref } from 'vue'
import AccordionItem from '~/components/molecules/AccordionItem.vue'

useSeoMeta({
  title: 'Sıkça Sorulan Sorular | H&M TR',
  description: 'Sipariş, kargo, iade ve H&M Member üyeliği hakkında sıkça sorulan sorular.',
  ogTitle: 'Sıkça Sorulan Sorular | H&M TR',
  ogDescription: 'H&M Türkiye müşteri hizmetleri yardım merkezi.'
})

const openIndex = ref<number | null>(0)

const faqs = [
  {
    q: 'Siparişim ne zaman teslim edilir?',
    a: 'Standart kargo ile siparişleriniz 2-4 iş günü içinde, hızlı kargo seçeneği ile 1-2 iş günü içinde teslim edilir.'
  },
  {
    q: 'İade süresi kaç gündür?',
    a: 'Teslim aldığınız ürünleri kullanılmamış ve etiketi üzerinde olmak kaydıyla 30 gün içinde ücretsiz iade edebilirsiniz.'
  },
  {
    q: 'Kargo ücreti ne kadardır?',
    a: '1.250 TL ve üzeri alışverişlerde standart kargo ücretsizdir. 1.250 TL altındaki siparişlerde standart kargo ücreti 49,99 TL dir.'
  },
  {
    q: 'H&M Member üyeliği ücretli midir?',
    a: 'Hayır, H&M Member üyeliği tamamen ücretsizdir ve özel indirimler ile puan avantajları sunar.'
  }
]

function toggle(idx: number) {
  openIndex.value = openIndex.value === idx ? null : idx
}
</script>

<template>
  <section class="faq-page">
    <h1>SIKÇA SORULAN SORULAR</h1>
    <div class="faq-list">
      <AccordionItem
        v-for="(item, idx) in faqs"
        :key="idx"
        :title="item.q"
        :open="openIndex === idx"
        @toggle="toggle(idx)"
      >
        <p class="faq-answer">{{ item.a }}</p>
      </AccordionItem>
    </div>
  </section>
</template>

<style scoped>
.faq-page {
  max-width: 820px;
  margin: 0 auto;
  padding: 40px 20px 64px;
}

.faq-page h1 {
  margin: 0 0 24px;
  font-size: 26px;
  font-weight: 700;
}

.faq-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.faq-answer {
  margin: 0;
  font-size: 14px;
  line-height: 1.6;
  color: #444;
}
</style>
