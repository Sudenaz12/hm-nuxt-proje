export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },
  experimental: {
    appManifest: false
  },
  
  // Server-Side Rendering aktif (ilk istekte HTML sunucudan gelir)
  ssr: true,

  routeRules: {
    // SSR
    '/': { ssr: true },
    '/kadin': { ssr: true },
    '/erkek': { ssr: true },
    '/cocuk': { ssr: true },
    '/home': { ssr: true },
    '/arama': { ssr: true },
    '/urun/**': { ssr: true },
    '/kampanya/**': { ssr: true },
    // SSG (prerender)
    '/hakkimizda': { prerender: true },
    '/sss': { prerender: true },
    '/iletisim': { prerender: true },
    '/gizlilik': { prerender: true },
    '/iade-kosullari': { prerender: true },
    '/kullanim-kosullari': { prerender: true },
    // CSR
    '/sepet': { ssr: false },
    '/odeme': { ssr: false },
    '/siparis-onay': { ssr: false },
    '/hesabim/**': { ssr: false },
    '/favoriler': { ssr: false }
  },

  modules: ['@pinia/nuxt'],

  css: ['~/assets/styles/tokens.css'],

  typescript: {
    strict: true,
    typeCheck: false
  },

  // Node.js sunucu (Nitro) + Static Site Generation (prerender) ayarları
  nitro: {
    preset: 'node-server',
    prerender: {
      crawlLinks: true,
      routes: [
        '/',
        '/kadin',
        '/erkek',
        '/cocuk',
        '/home',
        '/sepet',
        '/favoriler',
        '/api/products',
        '/api/campaigns'
      ]
    }
  },

  app: {
    head: {
      htmlAttrs: { lang: 'tr' },
      title: 'H&M Online Alışveriş - Moda, Ev & Giyim Markası | H&M TR',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content:
            'H&M Türkiye online mağazası - Kadın, Erkek, Çocuk ve Home koleksiyonları.'
        }
      ]
    }
  }
})
