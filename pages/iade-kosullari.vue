<script setup lang="ts">
import BaseDivider from '~/components/atoms/BaseDivider.vue'

useSeoMeta({
  title: 'İade Koşulları | H&M TR',
  description: 'H&M Türkiye online mağaza iade ve değişim şartları.',
  ogTitle: 'İade Koşulları | H&M TR',
  ogDescription: '30 gün içinde ücretsiz ve kolay iade süreci.'
})
</script>

<template>
  <article class="legal-page">
    <h1>İADE KOŞULLARI</h1>
    <p>Online mağazamızdan aldığınız ürünleri teslimat tarihinden itibaren 30 gün içinde ücretsiz iade edebilirsiniz.</p>
    <BaseDivider />
    <h2>İade Şartları</h2>
    <p>Ürünlerin yıkanmamış, kullanılmamış ve orijinal etiketlerinin üzerinde olması gerekmektedir.</p>
    <h2>Ücret İadesi</h2>
    <p>İade edilen ürünler depomuza ulaştıktan sonra 3-7 iş günü içinde ödeme yönteminize iade edilir.</p>
  </article>
</template>

<style scoped>
.legal-page {
  max-width: 820px;
  margin: 0 auto;
  padding: 40px 20px 64px;
  color: #222;
}

.legal-page h1 {
  margin: 0 0 12px;
  font-size: 24px;
}

.legal-page h2 {
  margin: 22px 0 8px;
  font-size: 16px;
}

.legal-page p {
  font-size: 14px;
  line-height: 1.7;
  color: #444;
}
</style>
