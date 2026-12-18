<script setup lang="ts">
import BaseDivider from '~/components/atoms/BaseDivider.vue'

useSeoMeta({
  title: 'Hakkımızda | H&M TR',
  description: 'H&M Türkiye hakkında, sürdürülebilir moda yaklaşımımız ve değerlerimiz.',
  ogTitle: 'Hakkımızda | H&M TR',
  ogDescription: 'Moda ve kaliteyi en iyi fiyata sürdürülebilir şekilde sunuyoruz.'
})
</script>

<template>
  <article class="info-page">
    <h1>HAKKIMIZDA</h1>
    <p class="info-lead">
      H&amp;M olarak iş fikrimiz, moda ve kaliteyi en iyi fiyata sürdürülebilir bir şekilde sunmaktır.
    </p>
    <BaseDivider />
    <section class="info-section">
      <h2>Sürdürülebilirlik Yaklaşımımız</h2>
      <p>
        2030 yılına kadar tüm malzemelerimizin geri dönüştürülmüş veya daha sürdürülebilir kaynaklardan elde edilmesini hedefliyoruz.
        Mağazalarımızdaki giysi toplama kutuları ile tekstil döngüselliğine katkıda bulunuyoruz.
      </p>
    </section>
    <section class="info-section">
      <h2>Türkiye'de H&amp;M</h2>
      <p>
        Kadın, Erkek, Çocuk ve H&amp;M Home koleksiyonlarımızla Türkiye genelindeki mağazalarımızda ve online platformumuzda
        müşterilerimize ilham vermeye devam ediyoruz.
      </p>
    </section>
  </article>
</template>

<style scoped>
.info-page {
  max-width: 820px;
  margin: 0 auto;
  padding: 40px 20px 64px;
  color: #222;
}

.info-page h1 {
  margin: 0 0 12px;
  font-size: 26px;
  font-weight: 700;
}

.info-lead {
  font-size: 16px;
  line-height: 1.6;
  color: #444;
}

.info-section {
  margin-top: 24px;
}

.info-section h2 {
  font-size: 18px;
  margin: 0 0 8px;
}

.info-section p {
  font-size: 14px;
  line-height: 1.7;
  color: #444;
}
</style>
