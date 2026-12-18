<script setup lang="ts">
import BaseDivider from '~/components/atoms/BaseDivider.vue'

useSeoMeta({
  title: 'Kullanım Koşulları | H&M TR',
  description: 'H&M Türkiye web sitesi kullanım şartları ve mesafeli satış esasları.',
  ogTitle: 'Kullanım Koşulları | H&M TR',
  ogDescription: 'H&M Türkiye online alışveriş kullanım koşulları.'
})
</script>

<template>
  <article class="legal-page">
    <h1>KULLANIM KOŞULLARI</h1>
    <p>Bu web sitesini kullanarak aşağıdaki genel hüküm ve koşulları kabul etmiş sayılırsınız.</p>
    <BaseDivider />
    <h2>1. Genel Hükümler</h2>
    <p>Ürün fiyatları ve stok durumları anlık olarak güncellenebilir. Sipariş onayı ödeme işleminin tamamlanmasıyla geçerlilik kazanır.</p>
    <h2>2. Fikri Mülkiyet</h2>
    <p>Site içerisindeki tüm görseller, tasarımlar ve metinler eğitim amaçlı bu klon proje kapsamında yer almaktadır.</p>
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
