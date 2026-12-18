import express from 'express'
import cors from 'cors'
import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const ROOT_DIR = resolve(__dirname, '..')

const PORT = Number(process.env.API_PORT || 3001)

const products = JSON.parse(
  readFileSync(resolve(ROOT_DIR, 'server/data/products.json'), 'utf8')
)
const campaigns = JSON.parse(
  readFileSync(resolve(ROOT_DIR, 'server/data/campaigns.json'), 'utf8')
)

const BRANDS = [
  { slug: 'hm', name: 'H&M', description: 'Günlük ve sezonluk ana koleksiyon parçaları.' },
  { slug: 'divided', name: 'Divided', description: 'Genç ve dinamik sokak modası.' },
  { slug: 'hm-move', name: 'H&M Move', description: 'Fonksiyonel spor ve aktif yaşam giyimi.' },
  { slug: 'hm-home', name: 'H&M Home', description: 'Ev tekstili, dekorasyon ve sofra ürünleri.' },
  { slug: 'conscious', name: 'Conscious', description: 'Sürdürülebilir ve geri dönüştürülmüş materyaller.' },
  { slug: 'premium-selection', name: 'Premium Selection', description: 'Kaşmir, yün ve ipek gibi seçkin materyaller.' },
  { slug: 'hm-studio', name: 'H&M Studio', description: 'Sınırlı sayıda üretilen tasarımcı koleksiyonları.' },
  { slug: 'hm-edition', name: 'H&M Edition', description: 'Zamansız kesimler ve yüksek işçilik.' },
  { slug: 'essentials', name: 'Essentials', description: 'Her gardırobun temel tamamlayıcı parçaları.' },
  { slug: 'hm-adorables', name: 'H&M Adorables', description: 'Bebek ve çocuklar için yumuşak dokulu özel seri.' }
]

const BANNERS = [
  { id: 'b-kadin-1', dept: 'kadin', title: 'Dress Code: Yılbaşı', subtitle: 'Işıltılı akşam görünümleri', campaignSlug: 'parti-sezonu' },
  { id: 'b-kadin-2', dept: 'kadin', title: 'Kampüs Stilleri', subtitle: 'Rahat triko ve denimler', campaignSlug: 'kampus-stilleri' },
  { id: 'b-erkek-1', dept: 'erkek', title: 'Parti Sezonu Başlıyor', subtitle: 'Blazer ve yün kabanlar', campaignSlug: 'erkek-parti-sezonu' },
  { id: 'b-erkek-2', dept: 'erkek', title: 'Triko Konforu', subtitle: 'Sıcak katmanlı stiller', campaignSlug: 'triko-konforu' },
  { id: 'b-cocuk-1', dept: 'cocuk', title: 'Yılbaşı Kutlamaları', subtitle: 'Çocuklar için özel gün seçkisi', campaignSlug: 'cocuk-yilbasi' },
  { id: 'b-home-1', dept: 'home', title: 'Gümüş Işıltılarıyla Kutlama', subtitle: 'Sofra ve dekorasyon', campaignSlug: 'home-gumus-isiltilari' }
]

function buildCategories() {
  const map = new Map()
  for (const p of products) {
    const key = `${p.d}:${p.type}`
    if (!map.has(key)) {
      map.set(key, {
        slug: p.type,
        dept: p.d,
        name: p.sub || p.type,
        count: 0
      })
    }
    map.get(key).count += 1
  }
  return Array.from(map.values())
}

const CATEGORIES = buildCategories()

function inferBrand(product) {
  if (product.brand) return product.brand
  if (product.d === 'home') return 'H&M Home'
  if (product.premium) return 'Premium Selection'
  if (product.type === 'spor-giyim') return 'H&M Move'
  if (product.type === 'h-m-adorables') return 'H&M Adorables'
  if (product.type === 'basic' || product.type === 'basics') return 'Essentials'
  return 'H&M'
}

function sendError(res, status, code, message) {
  return res.status(status).json({
    ok: false,
    error: { code, message }
  })
}

const app = express()
app.use(cors())
app.use(express.json())

// 1. Sağlık kontrolü
app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    service: 'hm-local-catalog-api',
    port: PORT,
    totalProducts: products.length,
    totalCategories: CATEGORIES.length,
    totalBrands: BRANDS.length,
    timestamp: new Date().toISOString()
  })
})

// 2. Öne çıkan ürünler (products/:id öncesi)
app.get('/api/products/featured', (req, res) => {
  const limit = Math.min(40, Math.max(1, Number(req.query.limit) || 12))
  const dept = req.query.dept ? String(req.query.dept) : null
  let list = products.filter((p) => p.isNew || p.premium || p.old)
  if (dept) list = list.filter((p) => p.d === dept)
  res.json({
    ok: true,
    total: list.length,
    items: list.slice(0, limit)
  })
})

// 3. Ürün listeleme (filtre, sıralama, sayfalama, arama)
app.get('/api/products', (req, res) => {
  const {
    dept,
    type,
    sub,
    brand,
    minPrice,
    maxPrice,
    search,
    isNew,
    onSale,
    sort = 'rec',
    page = '1',
    limit = '24'
  } = req.query

  const pageNum = Number(page)
  const limitNum = Number(limit)
  if (!Number.isInteger(pageNum) || pageNum < 1 || !Number.isInteger(limitNum) || limitNum < 1 || limitNum > 100) {
    return sendError(res, 400, 'INVALID_PAGINATION', 'page >= 1 ve limit 1-100 arasında tam sayı olmalıdır.')
  }

  let list = products
  if (dept) list = list.filter((p) => p.d === String(dept))
  if (type) list = list.filter((p) => p.type === String(type))
  if (sub) {
    const subQ = String(sub).toLocaleLowerCase('tr')
    list = list.filter((p) => (p.sub || '').toLocaleLowerCase('tr').includes(subQ))
  }
  if (brand) {
    const brandQ = String(brand).toLocaleLowerCase('tr')
    list = list.filter((p) => inferBrand(p).toLocaleLowerCase('tr') === brandQ)
  }
  if (minPrice !== undefined) {
    const min = Number(minPrice)
    if (Number.isNaN(min)) return sendError(res, 400, 'INVALID_PRICE', 'minPrice sayı olmalıdır.')
    list = list.filter((p) => p.price >= min)
  }
  if (maxPrice !== undefined) {
    const max = Number(maxPrice)
    if (Number.isNaN(max)) return sendError(res, 400, 'INVALID_PRICE', 'maxPrice sayı olmalıdır.')
    list = list.filter((p) => p.price <= max)
  }
  if (isNew === 'true') list = list.filter((p) => Boolean(p.isNew))
  if (onSale === 'true') list = list.filter((p) => Boolean(p.old && p.old > p.price))

  if (search) {
    const q = String(search).trim().toLocaleLowerCase('tr')
    list = list.filter((p) =>
      `${p.name} ${p.type} ${p.sub || ''} ${inferBrand(p)}`.toLocaleLowerCase('tr').includes(q)
    )
  }

  const sorted = [...list]
  if (sort === 'low') sorted.sort((a, b) => a.price - b.price)
  else if (sort === 'high') sorted.sort((a, b) => b.price - a.price)
  else if (sort === 'new') sorted.sort((a, b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)))

  const total = sorted.length
  const totalPages = Math.max(1, Math.ceil(total / limitNum))
  const start = (pageNum - 1) * limitNum
  const items = sorted.slice(start, start + limitNum)

  res.json({
    ok: true,
    page: pageNum,
    limit: limitNum,
    total,
    totalPages,
    items
  })
})

// 4. Ürün detayı
app.get('/api/products/:id', (req, res) => {
  const id = Number(req.params.id)
  if (!Number.isInteger(id) || id <= 0) {
    return sendError(res, 400, 'INVALID_PRODUCT_ID', 'Geçersiz ürün kimliği.')
  }
  const product = products.find((p) => p.id === id)
  if (!product) {
    return sendError(res, 404, 'PRODUCT_NOT_FOUND', `${id} numaralı ürün bulunamadı.`)
  }
  res.json({ ok: true, item: { ...product, brand: inferBrand(product) } })
})

// 5. Kategoriler (filtre, sıralama, sayfalama, arama)
app.get('/api/categories', (req, res) => {
  const { dept, search, sort = 'count', page = '1', limit = '50' } = req.query
  const pageNum = Math.max(1, Number(page) || 1)
  const limitNum = Math.min(100, Math.max(1, Number(limit) || 50))

  let list = CATEGORIES
  if (dept) list = list.filter((c) => c.dept === String(dept))
  if (search) {
    const q = String(search).trim().toLocaleLowerCase('tr')
    list = list.filter((c) => `${c.slug} ${c.name}`.toLocaleLowerCase('tr').includes(q))
  }

  const sorted = [...list]
  if (sort === 'name') sorted.sort((a, b) => a.name.localeCompare(b.name, 'tr'))
  else sorted.sort((a, b) => b.count - a.count)

  const total = sorted.length
  const start = (pageNum - 1) * limitNum
  res.json({
    ok: true,
    page: pageNum,
    limit: limitNum,
    total,
    items: sorted.slice(start, start + limitNum)
  })
})

// 6. Kategori detayı
app.get('/api/categories/:slug', (req, res) => {
  const slug = String(req.params.slug)
  const matched = products.filter((p) => p.type === slug)
  if (!matched.length) {
    return sendError(res, 404, 'CATEGORY_NOT_FOUND', `"${slug}" kategorisi bulunamadı.`)
  }
  res.json({
    ok: true,
    category: CATEGORIES.find((c) => c.slug === slug),
    total: matched.length,
    items: matched.slice(0, 24)
  })
})

// 7. Markalar
app.get('/api/brands', (_req, res) => {
  const items = BRANDS.map((b) => ({
    ...b,
    productCount: products.filter((p) => inferBrand(p) === b.name).length
  }))
  res.json({ ok: true, total: items.length, items })
})

// 8. Marka detayı
app.get('/api/brands/:slug', (req, res) => {
  const brand = BRANDS.find((b) => b.slug === String(req.params.slug))
  if (!brand) {
    return sendError(res, 404, 'BRAND_NOT_FOUND', 'Marka bulunamadı.')
  }
  const items = products.filter((p) => inferBrand(p) === brand.name)
  res.json({ ok: true, brand, total: items.length, items: items.slice(0, 24) })
})

// 9. Kampanyalar
app.get('/api/campaigns', (req, res) => {
  const dept = req.query.dept ? String(req.query.dept) : null
  const entries = Object.entries(campaigns)
    .map(([slug, data]) => ({ slug, ...data }))
    .filter((c) => (!dept ? true : c.dept === dept))
  res.json({ ok: true, total: entries.length, items: entries })
})

// 10. Kampanya detayı
app.get('/api/campaigns/:slug', (req, res) => {
  const slug = String(req.params.slug)
  const camp = campaigns[slug]
  if (!camp) {
    return sendError(res, 404, 'CAMPAIGN_NOT_FOUND', `"${slug}" kampanyası bulunamadı.`)
  }
  res.json({ ok: true, item: { slug, ...camp } })
})

// 11. Bannerlar
app.get('/api/banners', (req, res) => {
  const dept = req.query.dept ? String(req.query.dept) : null
  const items = dept ? BANNERS.filter((b) => b.dept === dept) : BANNERS
  res.json({ ok: true, total: items.length, items })
})

// 12. Arama önerileri
app.get('/api/search/suggestions', (req, res) => {
  const q = String(req.query.q || '').trim().toLocaleLowerCase('tr')
  if (!q) {
    return res.json({ ok: true, query: '', suggestions: [] })
  }
  const productMatches = products
    .filter((p) => p.name.toLocaleLowerCase('tr').includes(q))
    .slice(0, 6)
    .map((p) => ({ type: 'product', id: p.id, label: p.name, dept: p.d }))

  const categoryMatches = CATEGORIES
    .filter((c) => c.name.toLocaleLowerCase('tr').includes(q) || c.slug.includes(q))
    .slice(0, 4)
    .map((c) => ({ type: 'category', slug: c.slug, label: c.name, dept: c.dept }))

  res.json({
    ok: true,
    query: q,
    suggestions: [...categoryMatches, ...productMatches]
  })
})

// 13. Filtre meta verileri (bedenler, renkler, fiyat aralığı)
app.get('/api/filters/meta', (_req, res) => {
  const sizeSet = new Set()
  const colorMap = new Map()
  let minPrice = Infinity
  let maxPrice = 0

  for (const p of products) {
    if (p.price < minPrice) minPrice = p.price
    if (p.price > maxPrice) maxPrice = p.price
    for (const s of p.sizes || []) sizeSet.add(s)
    for (const c of p.colors || []) {
      if (!colorMap.has(c.n)) colorMap.set(c.n, c.h)
    }
  }

  res.json({
    ok: true,
    priceRange: { min: minPrice === Infinity ? 0 : minPrice, max: maxPrice },
    sizes: Array.from(sizeSet),
    colors: Array.from(colorMap.entries()).map(([name, hex]) => ({ name, hex }))
  })
})

// 404 fallback
app.use((_req, res) => {
  sendError(res, 404, 'ENDPOINT_NOT_FOUND', 'İstenen API uç noktası bulunamadı.')
})

// 500 error handler
app.use((err, _req, res, _next) => {
  console.error('[server-api] Unexpected error:', err)
  sendError(res, 500, 'INTERNAL_SERVER_ERROR', 'Sunucu tarafında beklenmeyen bir hata oluştu.')
})

app.listen(PORT, () => {
  console.log(`[hm-local-catalog-api] http://localhost:${PORT} adresinde çalışıyor (${products.length} ürün yüklendi).`)
})
