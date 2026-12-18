<script setup lang="ts">
import BaseDivider from '~/components/atoms/BaseDivider.vue'

useSeoMeta({
  title: 'Gizlilik Politikası | H&M TR',
  description: 'H&M Türkiye kişisel verilerin korunması ve gizlilik bildirimi.',
  ogTitle: 'Gizlilik Politikası | H&M TR',
  ogDescription: 'Kişisel verilerinizin nasıl işlendiği ve korunduğu hakkında bilgi alın.'
})
</script>

<template>
  <article class="legal-page">
    <h1>GİZLİLİK POLİTİKASI</h1>
    <p>Kişisel verileriniz 6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) kapsamında korunmaktadır.</p>
    <BaseDivider />
    <h2>1. Toplanan Veriler</h2>
    <p>Sipariş oluşturma, teslimat ve üyelik işlemleri sırasında ad, soyad, e-posta, telefon ve adres bilgileriniz işlenir.</p>
    <h2>2. Verilerin Kullanım Amacı</h2>
    <p>Bilgileriniz yalnızca sipariş süreçlerinin yürütülmesi, müşteri desteği ve yasal yükümlülüklerin yerine getirilmesi amacıyla kullanılır.</p>
    <h2>3. Haklarınız</h2>
    <p>Verilerinize erişme, düzeltme veya silme taleplerinizi iletişim sayfamız üzerinden bize iletebilirsiniz.</p>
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
