
# AGENTS.md — H&M Türkiye Nuxt 3 E-Ticaret Klonu

## Teknoloji Yığını

- **Framework:** Nuxt 3 (SSR + SSG/prerender + CSR via `routeRules`)
- **UI & Dil:** Vue 3 (`<script setup lang="ts">`), TypeScript (`strict: true`)
- **Durum Yönetimi:** Pinia (`stores/`: `useCartStore`, `useCatalogStore`, `useUiStore`, `useUserStore`, `useFavoritesStore`)
- **Mimari:** Atomic Design (`components/atoms/`, `molecules/`, `organisms/`, `templates/` + `layouts/`, `pages/`)
- **Veri Katmanı:** Yerel katalog API (`server-api/` Express + JSON, port `3001`) ve kullanıcıya özel veri için Firebase (Auth + Firestore)
- **Test:** Vitest (`npm run test -- --no-cache`)

## Atomic Design Kuralları

- **Atom (`components/atoms/`):** Tek sorumluluklu en küçük arayüz parçası. Başka bileşen, store veya API import etmez.
- **Molecule (`components/molecules/`):** Yalnızca atomlardan oluşur, prop/emit ile çalışır; doğrudan Pinia store kullanmaz.
- **Organism (`components/organisms/`):** Bağımsız arayüz bölümü; gerekirse composable veya store kullanabilir (mevcut closed-box yapısını mümkün olduğunca koru).
- **Template / Layout (`layouts/`):** Yalnızca yerleşim iskeleti ve `<slot />` içerir.
- **Page (`pages/`):** Rotaya karşılık gelir, veriyi çeker ve organism'leri bir araya getirir.
- Bağımlılık yönü yalnızca yukarı doğrudur: atom → molecule/organism importu yasaktır; molecule → organism importu yasaktır.

## TypeScript ve İsimlendirme Kuralları

- Tüm yeni bileşenler `<script setup lang="ts">` ile yazılır; Options API kullanılmaz.
- Açık `any` kullanımı yasaktır. Ortak tipler `types/index.ts` (veya `types/`) altında tanımlanır.
- Bileşenler `PascalCase.vue` (`BaseSpinner.vue`), store ve composable'lar `use*.ts`, sayfalar ve middleware dosyaları `kebab-case.ts` / `kebab-case.vue` olarak adlandırılır.
- `server/data/products.json` ile `public/data/products.json` her zaman byte-byte aynı tutulur.

## Yapılmaması Gerekenler

- `node_modules/`, `.nuxt/`, `.output/`, `dist/` ve `HM.html` dosyalarına asla dokunma, silme veya taşıma.
- Gerçek API anahtarı, Firebase gizli bilgisi veya kişisel veriyi koda/sohbete yazma; yalnızca `.env.example` ve `runtimeConfig` kullan.
- `json-server` kullanma; yerel katalog API'si öğrenci tarafından yazılan Express uygulamasıdır.
- Çalıştırıp test etmeden (`npm run test -- --no-cache` / `npm run dev`) commit atma.
- Tek seferde dev commit yerine küçük ve anlamlı commit'ler oluştur.
