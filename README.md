# H&M Türkiye — Nuxt 3 E-Ticaret Klonu

## Proje Hakkında ve Seçim Gerekçesi

Bu proje, **H&M Türkiye** (`hm.com/tr_tr`) online mağazasının **Nuxt 3 + Vue 3 + TypeScript + Pinia** kullanılarak **Atomic Design** mimarisiyle geliştirilmiş tam kapsamlı bir e-ticaret klonudur.

**Hedef Site Seçim Gerekçesi:**
- Çok departmanlı yapı (`Kadın`, `Erkek`, `Çocuk`, `Home`) ve derin kategori hiyerarşisi
- Renk/beden varyantları, kampanya sayfaları ve dinamik ürün filtreleme/sıralama ihtiyaçları
- SSR (katalog/ürün SEO), SSG (kurumsal/yasal içerik) ve CSR (sepet/ödeme/hesap) render stratejilerini aynı projede sergilemeye uygun olması

---

## Kurulum ve Çalıştırma

### 1. Bağımlılıkları Kurun
```bash
npm install
```
> Not: Kök dizindeki `.npmrc` dosyasında `legacy-peer-deps=true` ayarı bulunur.

### 2. Ortam Değişkenlerini Hazırlayın
`.env.example` dosyasını kopyalayarak `.env` oluşturun:
```bash
cp .env.example .env
```
Firebase kullanmak için kendi proje anahtarlarınızı `.env` dosyasına girin (anahtar girilmezse uygulama çökmez, güvenli yerel fallback modunda çalışır).

### 3. Komutlar
| Komut | Açıklama |
| :--- | :--- |
| `npm run api` | Yerel Express katalog API sunucusunu başlatır (`http://localhost:3001`) |
| `npm run dev` | Nuxt 3 geliştirme sunucusunu başlatır (`http://localhost:3000`) |
| `npm run build` | Production SSR sunucu derlemesi (`nuxt build`) |
| `npm run generate` | Statik çıktı / prerender derlemesi (`nuxt generate`) |
| `npm run test -- --no-cache` | Vitest birim ve bileşen testlerini çalıştırır |

---

## Klasör Yapısı (Atomic Design)

```text
hm-nuxt/
├── components/
│   ├── atoms/        # Tek sorumluluklu temel parçalar (15 bileşen)
│   ├── molecules/    # Yalnızca atomlardan oluşan bileşenler (20 bileşen)
│   ├── organisms/    # Bağımsız arayüz bölümleri ve modallar (21 bileşen)
│   └── templates/    # Sayfa şablonları (MainLayout, ListingTemplate, ProductTemplate)
├── layouts/          # default, auth, checkout, account
├── pages/            # 24 sayfa (`marka/[slug].vue` dahil, dinamik ve iç içe rotalar)
├── stores/           # Pinia: useCatalogStore, useCartStore, useUserStore, useUiStore, useFavoritesStore
├── composables/      # useProducts, useProductFilters, useCart, useCategories, useFavorites, useToast, useFirebaseAuth, useFirestoreService
├── middleware/       # auth, guest, cart-not-empty
├── plugins/          # firebase.client.ts
├── server/           # Nitro API uçları ve products.json / campaigns.json
├── server-api/       # Bağımsız Express yerel JSON API (port 3001)
├── types/            # Ortak TypeScript arayüzleri (strict: true)
└── tests/            # 32 Vitest test dosyası (48/48 test)
```

---

## Sayfa ve Render Stratejisi (`routeRules`)

| Rota Grubu | Render Modu | Gerekçe |
| :--- | :--- | :--- |
| `/`, `/kadin`, `/erkek`, `/cocuk`, `/home`, `/arama`, `/urun/**`, `/kampanya/**`, `/marka/**` | **SSR** (`ssr: true`) | Arama motoru indekslemesi (SEO), hızlı ilk içerik çizimi ve güncel katalog verisi |
| `/hakkimizda`, `/sss`, `/iletisim`, `/gizlilik`, `/iade-kosullari`, `/kullanim-kosullari` | **SSG** (`prerender: true`) | Nadiren değişen kurumsal ve yasal içeriklerin derleme zamanında statik üretimi |
| `/sepet`, `/odeme`, `/siparis-onay`, `/hesabim/**`, `/favoriler` | **CSR** (`ssr: false`) | Kullanıcıya özel oturum, sepet ve ödeme adımlarının istemci tarafında etkileşimli yönetimi |

---

## Veri Katmanı: Express API & Firebase

### Express Yerel Katalog API (`server-api/index.js`, Port `3001`)
`server/data/products.json` (1.085 ürün) ve `server/data/campaigns.json` verilerini kullanarak 13 adet GET uç noktası sunar:
- `GET /api/health`
- `GET /api/products` (`dept`, `type`, `sub`, `brand`, `minPrice`, `maxPrice`, `search`, `isNew`, `onSale`, `sort`, `page`, `limit`)
- `GET /api/products/featured`
- `GET /api/products/:id`
- `GET /api/categories` ve `GET /api/categories/:slug`
- `GET /api/brands` ve `GET /api/brands/:slug` (10 H&M alt markası/koleksiyonu)
- `GET /api/campaigns` ve `GET /api/campaigns/:slug`
- `GET /api/banners`
- `GET /api/search/suggestions?q=`
- `GET /api/filters/meta`

### Firebase Auth & Firestore
- `plugins/firebase.client.ts`, `runtimeConfig.public` üzerinden `.env` anahtarlarını okur (canlı Firebase projesi `.env` üzerinden bağlanır; anahtar yoksa güvenli `localStorage` fallback aktif olur).
- `composables/useFirebaseAuth.ts` ve `composables/useFirestoreService.ts` aracılığıyla `firestore.rules` ile uyumlu **6 koleksiyon** (`users`, `carts`, `favorites`, `addresses`, `orders`, `reviews`) yönetilir.

### Güncel Doğrulama Özeti
- **Testler:** `32/32` dosya, `48/48` test geçti (`npm run test -- --no-cache`).
- **Commit Sayısı:** `51+` anlamlı commit.
- **Rota / 404 Düzeltmesi:** Bilinmeyen departman rotaları (`pages/[dept].vue`) `createError({ statusCode: 404, message: 'Sayfa bulunamadı', fatal: true })` ile doğrudan `error.vue` sayfasına düşer.
- **Marka Sayfası:** `pages/marka/[slug].vue` (`/marka/**`, SSR) `server-api` `/api/brands/:slug` üzerinden veya yerel katalog fallback'i ile markaya özel ürünleri listeler.

---

## Bilinen Eksikler ve Notlar
- Ödeme, kargo takibi ve stok düşümü eğitim/demo amaçlı simüle edilmektedir; gerçek bir ödeme altyapısına bağlı değildir.
- Firebase kimlik doğrulama ve Firestore senkronizasyonu için `.env` dosyasına geçerli Firebase proje anahtarlarının girilmesi gerekir; anahtar yoksa uygulama yerel `localStorage` fallback'i ile çalışmaya devam eder.
