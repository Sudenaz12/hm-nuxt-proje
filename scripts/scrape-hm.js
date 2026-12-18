import fs from 'node:fs'
import path from 'node:path'
import { chromium } from 'playwright'

const ROOT = process.cwd()
const SERVER_PRODUCTS_PATH = path.join(ROOT, 'server', 'data', 'products.json')
const PUBLIC_PRODUCTS_PATH = path.join(ROOT, 'public', 'data', 'products.json')
const PROGRESS_PATH = path.join(ROOT, 'scripts', 'scrape-progress.json')

const TARGET_CATEGORIES = [
  { dept: 'kadin', type: 'kazak-hirka', shape: 'top', url: 'https://www2.hm.com/tr_tr/kadin/urune-gore-satin-al/kazak-ve-hirka.html' },
  { dept: 'kadin', type: 'mont-ceket', shape: 'jacket', url: 'https://www2.hm.com/tr_tr/kadin/urune-gore-satin-al/mont-ve-ceket.html' },
  { dept: 'kadin', type: 'elbise-tulum', shape: 'dress', url: 'https://www2.hm.com/tr_tr/kadin/urune-gore-satin-al/elbise.html' },
  { dept: 'kadin', type: 'pantolon', shape: 'pants', url: 'https://www2.hm.com/tr_tr/kadin/urune-gore-satin-al/pantolon.html' },
  { dept: 'erkek', type: 'kazak-ve-hirka', shape: 'top', url: 'https://www2.hm.com/tr_tr/erkek/urune-gore-satin-al/kazak-ve-hirka.html' },
  { dept: 'erkek', type: 'ceket-ve-mont', shape: 'jacket', url: 'https://www2.hm.com/tr_tr/erkek/urune-gore-satin-al/ceket-ve-mont.html' },
  { dept: 'erkek', type: 'pantolon', shape: 'pants', url: 'https://www2.hm.com/tr_tr/erkek/urune-gore-satin-al/pantolon.html' },
  { dept: 'cocuk', type: 'kazak-sweatshirt', shape: 'top', url: 'https://www2.hm.com/tr_tr/cocuk/kiz-cocuk-2-8-yas/giyim/kazak-ve-sweatshirt.html' },
  { dept: 'cocuk', type: 'dis-giyim', shape: 'jacket', url: 'https://www2.hm.com/tr_tr/cocuk/erkek-cocuk-2-8-yas/giyim/dis-giyim.html' },
  { dept: 'home', type: 'oda-kokusu', shape: 'candle', url: 'https://www2.hm.com/tr_tr/home/urune-gore-satin-al/oda-kokusu.html' },
  { dept: 'home', type: 'kirlent', shape: 'cushion', url: 'https://www2.hm.com/tr_tr/home/urune-gore-satin-al/kirlent-ve-yastik-kiliflari.html' },
  { dept: 'home', type: 'havlu', shape: 'towel', url: 'https://www2.hm.com/tr_tr/home/urune-gore-satin-al/havlu.html' }
]

const COLOR_HEX_MAP = {
  siyah: '#161616',
  beyaz: '#f5f5f5',
  krem: '#ebe3d5',
  bej: '#d6c6b2',
  kahverengi: '#6f4e37',
  kırmızı: '#b3202a',
  bordo: '#6d1d2a',
  mavi: '#4a6b8f',
  lacivert: '#1d2d44',
  yeşil: '#3d5a45',
  haki: '#5f634f',
  gri: '#7f8285',
  antrasit: '#3a3d40',
  pembe: '#d89aa7',
  mor: '#6f4e7c',
  sarı: '#d4af37',
  turuncu: '#c86432',
  gümüş: '#b8bdc2'
}

function guessColorHex(colorName = '') {
  const lower = colorName.toLocaleLowerCase('tr')
  for (const [k, v] of Object.entries(COLOR_HEX_MAP)) {
    if (lower.includes(k)) return v
  }
  return '#777777'
}

function parsePrice(text = '') {
  const cleaned = String(text)
    .replace(/[^\d.,]/g, '')
    .replace(/\./g, '')
    .replace(',', '.')
  const num = parseFloat(cleaned)
  return Number.isFinite(num) ? num : 0
}

function loadJson(filePath, fallback) {
  try {
    return JSON.parse(fs.readFileSync(filePath, 'utf8'))
  } catch {
    return fallback
  }
}

function saveProducts(list) {
  const json = JSON.stringify(list, null, 2)
  fs.writeFileSync(SERVER_PRODUCTS_PATH, json, 'utf8')
  fs.writeFileSync(PUBLIC_PRODUCTS_PATH, json, 'utf8')
}

function isBotBlocked(title = '', html = '', status = 200) {
  if (status === 403 || status === 429) return `HTTP ${status} erişim engeli`
  const lowerTitle = title.toLowerCase()
  const lowerHtml = html.slice(0, 4000).toLowerCase()
  if (
    lowerTitle.includes('access denied') ||
    lowerTitle.includes('just a moment') ||
    lowerTitle.includes('captcha') ||
    lowerHtml.includes('cf-turnstile') ||
    lowerHtml.includes('recaptcha') ||
    lowerHtml.includes('hcaptcha') ||
    lowerHtml.includes('verify you are human') ||
    lowerHtml.includes('access denied')
  ) {
    return 'Bot koruması / CAPTCHA tespit edildi'
  }
  return null
}

async function extractFromPage(page, target) {
  const nextData = await page.evaluate(() => {
    const el = document.getElementById('__NEXT_DATA__')
    if (!el) return null
    try {
      return JSON.parse(el.textContent || '{}')
    } catch {
      return null
    }
  })

  const items = []

  // 1. __NEXT_DATA__ içinde ürün listesi arama
  if (nextData) {
    const queue = [nextData]
    const visited = new Set()
    while (queue.length) {
      const node = queue.shift()
      if (!node || typeof node !== 'object' || visited.has(node)) continue
      visited.add(node)

      if (Array.isArray(node)) {
        for (const el of node) {
          if (el && typeof el === 'object' && (el.articleCode || el.code) && (el.title || el.name)) {
            const rawId = parseInt(String(el.articleCode || el.code).replace(/\D/g, '').slice(-7), 10)
            if (!rawId) continue
            const price = typeof el.price === 'number'
              ? el.price
              : parsePrice(el.price?.value || el.whitePrice?.price || el.prices?.[0]?.price || '')
            if (!price) continue

            const colors = []
            const photos = {}
            const swatches = Array.isArray(el.swatches) ? el.swatches : []
            if (swatches.length) {
              swatches.forEach((sw, idx) => {
                colors.push({
                  n: sw.colorName || sw.name || `Renk ${idx + 1}`,
                  h: sw.colorCode ? `#${String(sw.colorCode).replace('#', '')}` : guessColorHex(sw.colorName)
                })
                const imgs = []
                if (sw.productImage) imgs.push(sw.productImage)
                if (sw.modelImage) imgs.push(sw.modelImage)
                if (imgs.length) photos[idx] = imgs
              })
            } else {
              const colorName = el.colorName || 'Standart'
              colors.push({ n: colorName, h: guessColorHex(colorName) })
              const imgs = []
              if (el.image?.[0]?.url) imgs.push(el.image[0].url)
              if (el.modelImage) imgs.push(el.modelImage)
              if (el.productImage) imgs.push(el.productImage)
              if (imgs.length) photos[0] = [...new Set(imgs)]
            }

            if (Object.keys(photos).length) {
              items.push({
                id: rawId,
                d: target.dept,
                name: String(el.title || el.name).trim(),
                type: target.type,
                shape: target.shape,
                price,
                colors,
                photos,
                isNew: Boolean(el.newArrival)
              })
            }
          } else {
            queue.push(el)
          }
        }
      } else {
        for (const val of Object.values(node)) {
          if (val && typeof val === 'object') queue.push(val)
        }
      }
    }
  }

  // 2. DOM fallback (article / product card)
  if (!items.length) {
    const domItems = await page.evaluate(() => {
      const cards = Array.from(document.querySelectorAll('article, [data-articlecode], li.hm-product-item'))
      return cards.slice(0, 24).map((card) => {
        const code = card.getAttribute('data-articlecode') || card.querySelector('a')?.href?.match(/(\d{7,10})/)?.[1] || ''
        const name = card.querySelector('h2, h3, .item-heading, a[title]')?.textContent?.trim() || ''
        const priceText = card.querySelector('[data-testid="price"], .price, span')?.textContent?.trim() || ''
        const imgs = Array.from(card.querySelectorAll('img'))
          .map((img) => img.getAttribute('src') || img.getAttribute('data-src') || '')
          .filter((u) => u && u.startsWith('http'))
        return { code, name, priceText, imgs: [...new Set(imgs)] }
      })
    })

    for (const d of domItems) {
      const rawId = parseInt(String(d.code).replace(/\D/g, '').slice(-7), 10)
      const price = parsePrice(d.priceText)
      if (!rawId || !d.name || !price || !d.imgs.length) continue
      items.push({
        id: rawId,
        d: target.dept,
        name: d.name,
        type: target.type,
        shape: target.shape,
        price,
        colors: [{ n: 'Standart', h: '#777777' }],
        photos: { 0: d.imgs }
      })
    }
  }

  return items
}

async function main() {
  const existing = loadJson(SERVER_PRODUCTS_PATH, [])
  const byId = new Map(existing.map((p) => [p.id, p]))
  const progress = loadJson(PROGRESS_PATH, { completedUrls: [], blocked: [] })

  const browser = await chromium.launch({ headless: true })
  const context = await browser.newContext({
    locale: 'tr-TR',
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36'
  })
  const page = await context.newPage()

  let added = 0
  let blockedReason = null

  try {
    for (const target of TARGET_CATEGORIES) {
      if (progress.completedUrls.includes(target.url)) continue

      console.log(`Taranıyor: [${target.dept}] ${target.type} -> ${target.url}`)
      try {
        const res = await page.goto(target.url, { waitUntil: 'domcontentloaded', timeout: 25000 })
        const status = res ? res.status() : 0
        await page.waitForTimeout(1500)

        const title = await page.title()
        const html = await page.content()
        const block = isBotBlocked(title, html, status)
        if (block) {
          blockedReason = `${target.url}: ${block}`
          progress.blocked.push({ url: target.url, reason: block, at: new Date().toISOString() })
          console.warn(`ENGEL TESPİT EDİLDİ (${blockedReason}). Kurallar gereği tarama durduruluyor.`)
          break
        }

        const scraped = await extractFromPage(page, target)
        for (const item of scraped) {
          if (!byId.has(item.id)) {
            byId.set(item.id, item)
            added++
          }
        }
        progress.completedUrls.push(target.url)
        console.log(`  -> ${scraped.length} ürün bulundu, toplam yeni eklenen: ${added}`)
      } catch (err) {
        console.warn(`  -> Hata (${target.url}): ${err.message}`)
      }
    }
  } finally {
    await browser.close()
    fs.writeFileSync(PROGRESS_PATH, JSON.stringify(progress, null, 2), 'utf8')
    if (added > 0) {
      saveProducts(Array.from(byId.values()))
    }
  }

  console.log('--- ÖZET ---')
  console.log('Toplam ürün:', byId.size)
  console.log('Yeni eklenen:', added)
  if (blockedReason) {
    console.log('Erişim engeli:', blockedReason)
    process.exitCode = 2
  }
}

main()
