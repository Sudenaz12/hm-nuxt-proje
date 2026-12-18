import { drawArt } from './art'
import { ROOTS, SPECS } from './menuData'
import { expandLocalKey, photoUrl, setFallback } from './photos'
import type { DeptKey, DeptMenuConfig, DeptMeta, MenuExtraLink, MenuNode, MenuTabItem, Product, ProductReviewSummary } from '~/types'

const PHOTO_FILES = import.meta.glob('~/assets/photos/*.{jpg,jpeg,png,webp,avif}', {
  eager: true,
  import: 'default'
}) as Record<string, string>

const PHOTOS: Record<string, string> = {}
for (const [path, url] of Object.entries(PHOTO_FILES)) {
  const m = /\/(\d+)-(\d)(?:-(\d))?\.\w+$/.exec(path)
  if (m) PHOTOS[`${m[1]}-${m[2]}-${m[3] || 0}`] = url
}

export const tl = (n: number): string =>
  Number(n || 0).toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' TL'

export const VIEWS = ['Ön', 'Arka', 'Yan', 'Detay']

export const DEPTS: DeptMeta[] = [
  { k: 'kadin', t: 'KADIN' },
  { k: 'erkek', t: 'ERKEK' },
  { k: 'cocuk', t: 'ÇOCUK' },
  { k: 'home', t: 'HOME' }
]

export const SORTS: Array<[string, string]> = [
  ['rec', 'Önerilen'],
  ['new', 'En Yeniler'],
  ['low', 'En düşük fiyat'],
  ['high', 'En Yüksek Fiyat']
]

export const MENU_EXTRA: MenuExtraLink[] = [
  { t: 'SÜRDÜRÜLEBİLİRLİK', href: 'https://hmgroup.com/sustainability/' },
  { t: 'MÜŞTERİ HİZMETLERİ', href: 'https://www2.hm.com/tr_tr/customer-service.html' },
  { t: 'MODA HABERLERİ', href: 'https://hmgroup.com/media/news/' },
  { t: 'MAĞAZA BUL', href: 'https://www2.hm.com/tr_tr/customer-service/shopping-at-hm/store-locator.html' },
  { t: 'H&M ANDROİD APP', href: 'https://play.google.com/store/apps/details?id=com.hm.goe' },
  { t: 'H&M İPHONE APP', href: 'https://apps.apple.com/tr/app/h-m/id834465911' }
]

export const CATS: Record<string, string> = {}
for (const s of SPECS.values()) CATS[s.slug] = s.label

const EXTRA: Record<DeptKey, any> = {
  kadin: {
    promos: [
      { id: 3, img: 'hm_holiday', t: 'Parti Sezonu', camp: 'parti-sezonu' },
      { id: 5, t: 'Aksesuarlar' },
      { id: 1, t: 'Kış katmanları' }
    ],
    hero: [
      { id: 1, img: 'hm_campus', t: 'YENİ: KAMPÜS STİLLERİ', camp: 'kampus-stilleri' },
      { id: 3, img: 'hm_holiday', t: 'Yılbaşı hediye seçkisi', camp: 'yilbasi-hediye-seckisi' }
    ],
    cols: [
      { id: 4, img: 'hm_col_triko', t: 'Triko', cat: 'Kazak & Hırka' },
      { id: 2, img: 'hm_col_dis', t: 'Dış Giyim', cat: 'Mont & Ceket' },
      { id: 6, img: 'hm_col_pijama', t: 'Pijama', cat: 'Pijama & Gecelik' },
      { id: 5, img: 'hm_col_aks', t: 'KIŞ AKSESUARLARI', cat: 'Aksesuarlar' }
    ]
  },
  erkek: {
    promos: [
      { id: 9206, img: 'hm_men_main', t: 'Parti sezonu başlıyor', camp: 'erkek-parti-sezonu', tag: { price: '2.299,00 TL', top: '58%', left: '53%' } },
      { id: 15, t: 'Triko' },
      { id: 17, t: 'Jean' }
    ],
    hero: [
      { id: 15, img: 'hm_men_triko', t: 'TRİKO KONFORU', camp: 'triko-konforu', tag: { price: '2.099,00 TL', top: '53%', left: '27%' } },
      { id: 9206, img: 'hm_men_kis', t: 'KIŞ VAZGEÇİLMEZLERİ', camp: 'kis-vazgecilmezleri', tag: { price: '2.999,00 TL', top: '49%', left: '58%' } }
    ],
    cols: [
      { id: 15, img: 'hm_men_col_kazak', t: 'KAZAK VE HIRKA', cat: 'Kazak ve Hırka' },
      { id: 18, img: 'hm_men_col_pant', t: 'Pantolon', cat: 'Pantolon' },
      { id: 9206, img: 'hm_men_col_kaban', t: 'Kabanlar', cat: 'Ceket ve Mont' },
      { id: 9113, img: 'hm_men_col_gomlek', t: 'Gömlekler', cat: 'Gömlek' }
    ]
  },
  cocuk: {
    promos: [
      { id: 21, img: 'hm_kids_sik', t: 'Yılbaşı kutlamaları, en şık halinle', camp: 'cocuk-yilbasi' },
      { id: 22, t: 'Kutlamaya özel' },
      { id: 23, t: 'Sweatshirtler' }
    ],
    hero: [
      { id: 23, img: 'hm_kids_col_9_14', t: 'KUTLAMALARA ŞIKLIK KAT', camp: 'cocuk-kutlama-siklik' },
      { id: 21, img: 'hm_kids_minik', t: 'MİNİKLERE ÖZEL IŞILTI', camp: 'cocuk-minik-isilti' }
    ],
    cols: [
      { id: 21, img: 'hm_kids_col_2_8', t: 'Çocuk 2-8 Yaş', cat: 'Kazak & Sweatshirt' },
      { id: 24, img: 'hm_kids_col_9_14', t: 'Çocuk 9-14 yaş', cat: 'Kot Pantolon' },
      { id: 22, img: 'hm_kids_col_bebek', t: 'BEBEK', cat: 'Dış Giyim' },
      { id: 23, img: 'hm_kids_col_yenidogan', t: 'YENİDOĞAN', cat: 'Kazak & Sweatshirt' }
    ]
  },
  home: {
    promos: [
      { id: 25, img: 'hm_home_main', t: 'GÜMÜŞ IŞILTILARIYLA KUTLAMA', camp: 'home-gumus-isiltilari', tag: { price: '1.299,00 TL', top: '56%', left: '48%' } },
      { id: 26, t: 'Mumlar' },
      { id: 27, t: 'Yastıklar' }
    ],
    hero: [
      { id: 26, img: 'hm_home_lezzet', t: 'LEZZETLİ ATIŞTIRMALIKLAR', camp: 'home-lezzetli-atistirmaliklar', tag: { price: '899,99 TL', top: '24%', left: '36%' } },
      { id: 25, img: 'hm_home_cocukodasi', t: 'YENİ: ÇOCUK ODASI', camp: 'home-cocuk-odasi', tag: { price: '1.649,00 TL', top: '59%', left: '61%' } }
    ],
    cols: [
      { id: 9120, img: 'hm_home_col_cocuk', t: 'ÇOCUK ODASI', cat: 'Vazolar' },
      { id: 28, img: 'hm_home_col_havlu', t: 'Havlular', cat: 'Havlu' },
      { id: 25, img: 'hm_home_col_battaniye', t: 'BATTANİYE', cat: 'Battaniyeler' },
      { id: 27, img: 'hm_home_col_kirlent', t: 'KIRLENT KILIFI', cat: 'Kırlent' }
    ]
  }
}

const leafTab = (n: MenuNode): MenuTabItem => ({ t: n.t, f: n.kids ? n.all : n.f, x: n.x })
const landingTabs = (d: DeptKey): MenuTabItem[] => {
  const root = ROOTS[d] as MenuNode
  if (d === 'home') return [{ t: 'Tümü', f: '*', x: {} }, ...(root.kids || []).filter((k: MenuNode) => !k.heading).map(leafTab)]
  const g = (root.kids || []).find((k: MenuNode) => k.kids && k.kids.some((c: MenuNode) => c.plain))
  return [{ t: 'Tümü', f: '*', x: {} }, ...((g?.kids || []).filter((k: MenuNode) => k.plain).slice(0, 8).map(leafTab))]
}

export const MENUS = Object.fromEntries(
  DEPTS.map(({ k }) => [k, { root: (ROOTS[k] as MenuNode).kids || [], tabs: landingTabs(k), ...EXTRA[k] }])
) as Record<DeptKey, DeptMenuConfig>

const cache = new Map<string, string[]>()

function ownNumberedPhotos(id: number, ci = 0): string[] {
  return [0, 1, 2, 3]
    .map((v) => PHOTOS[`${id}-${v}-${ci}`])
    .filter((u): u is string => Boolean(u))
}

export const photoKeys = (p: Product, ci = 0): string[] => {
  let raw: string[] = []
  if (p.photos) {
    raw = p.photos[ci] || p.photos[0] || []
  } else if (p.photo) {
    raw = ([] as string[]).concat(p.photo)
  }
  const expanded = raw.flatMap((k) => (k.startsWith('http') ? [k] : expandLocalKey(k)))
  const numbered = ownNumberedPhotos(p.id, ci)
  return [...new Set([...numbered, ...expanded].filter(Boolean))]
}

export const photoCount = (p: Product, ci = 0): number => {
  const keys = photoKeys(p, ci)
  return keys.length
}

export const angleCount = (p: Product, ci = 0): number => {
  const keys = photoKeys(p, ci)
  if (keys.length) return keys.length
  return 3
}

export const hasColorPhoto = (p: Product, ci = 0): boolean =>
  Boolean((p.photos && p.photos[ci] && p.photos[ci].length) || PHOTOS[`${p.id}-0-${ci}`] || (ci === 0 && p.photo))

export const validColorIndices = (p: Product): number[] =>
  (p.colors || []).map((_, idx) => idx).filter((idx) => hasColorPhoto(p, idx))

export function productImages(p: Product, ci = 0): string[] {
  const k = `${p.id}-${ci}`
  if (!cache.has(k)) {
    const keys = photoKeys(p, ci)
    const count = keys.length ? Math.min(4, Math.max(keys.length, 1)) : 4
    cache.set(
      k,
      Array.from({ length: count }, (_, v) => {
        const art = drawArt(p.shape, (p.colors?.[ci] || p.colors?.[0] || { h: '#ccc' }).h, p.name, v)
        if (keys[v]) {
          const u = keys[v].startsWith('http') || keys[v].startsWith('/') || keys[v].startsWith('data:') ? keys[v] : photoUrl(keys[v])
          if (u) {
            setFallback(u, art)
            return u
          }
        }
        return art
      })
    )
  }
  return cache.get(k)!
}

export function sizesOf(p: Product): string[] {
  if (p.sizes) return p.sizes
  if (p.d === 'home') {
    if (p.shape === 'curtain') return ['140x250 cm', '140x300 cm']
    if (p.shape === 'rug') return ['130x170 cm', '160x230 cm', '200x300 cm']
    if (p.shape === 'towel') return ['30x50 cm', '50x70 cm', '70x140 cm']
    if (p.shape === 'cushion') {
      if (/battaniye/i.test(p.name)) return ['130x170 cm']
      if (/nevresim/i.test(p.name)) return ['150x200 cm', '200x220 cm']
      return ['40x40 cm', '50x50 cm', '50x70 cm']
    }
    return ['Standart']
  }
  if (['bag', 'hat', 'scarf', 'glasses', 'belt', 'box', 'jar'].includes(p.shape)) return ['Tek beden']
  if (p.d === 'cocuk') {
    if (p.shape === 'shoe') return p.age === '9-14' ? ['32', '33', '34', '35', '36', '37', '38'] : p.g === 'bebek' ? ['18/19', '20/21', '22/23'] : ['24/25', '26/27', '28/29', '30/31']
    if (p.g === 'bebek') return p.age === '0' ? ['50', '56', '62', '68', '74'] : ['74', '80', '86', '92', '98']
    return p.age === '9-14' ? ['134/140', '146/152', '158/164', '170'] : ['92', '98', '104', '110', '116', '122', '128']
  }
  if (p.shape === 'shoe') return p.d === 'erkek' ? ['40', '41', '42', '43', '44', '45'] : ['35', '36', '37', '38', '39', '40', '41', '42']
  return p.d === 'erkek' ? ['S', 'M', 'L', 'XL'] : ['XS', 'S', 'M', 'L', 'XL']
}

export const stockOf = (p: Product, s: string): number => {
  const i = sizesOf(p).indexOf(s)
  if (i < 0) return 0
  if (p.stock) return p.stock[s] ?? 2
  return (p.id + i) % 5 === 0 ? 0 : (p.id + i) % 7 === 0 ? 1 : 2
}

export const reviewsOf = (p: Product): ProductReviewSummary | null =>
  p.reviews !== undefined ? p.reviews : p.id % 4 === 1 ? null : { n: 1 + ((p.id * 37) % 900), avg: (3.7 + (p.id % 12) / 10).toFixed(1) }

const artCache = new Map<number, string>()
export const artImage = (p: Product): string => {
  if (PHOTOS[`${p.id}-0-0`] || photoKeys(p, 0).length) return productImages(p, 0)[0]
  if (!artCache.has(p.id)) artCache.set(p.id, drawArt(p.shape, p.colors?.[0]?.h || '#ccc', p.name, 0, true))
  return artCache.get(p.id)!
}

const COMP: Record<string, string[]> = {
  pants: ['top', 'jacket', 'shoe', 'bag'],
  top: ['pants', 'skirt', 'jacket', 'shoe'],
  jacket: ['pants', 'top', 'shoe', 'scarf'],
  dress: ['jacket', 'shoe', 'bag', 'belt'],
  skirt: ['top', 'jacket', 'shoe', 'bag'],
  shorts: ['top', 'shoe', 'hat', 'bag'],
  shoe: ['pants', 'dress', 'bag', 'sock'],
  bag: ['dress', 'top', 'pants', 'shoe'],
  cushion: ['curtain', 'rug', 'jar', 'candle'],
  jar: ['candle', 'cushion', 'box', 'rug']
}

export function styleWith(p: Product, all: Product[], n = 10): Product[] {
  const lists = (COMP[p.shape] || (p.d === 'home' ? ['cushion', 'jar', 'candle', 'rug'] : ['top', 'pants', 'jacket', 'shoe'])).map((sh) =>
    all.filter((q) => q.d === p.d && q.shape === sh && q.id !== p.id).slice(0, 4)
  )
  const out: Product[] = []
  for (let i = 0; i < 4; i++) lists.forEach((l) => l[i] && out.push(l[i]))
  return out.slice(0, n)
}

export const similarTo = (p: Product, all: Product[], n = 10): Product[] =>
  all
    .filter((q) => q.d === p.d && q.id !== p.id && q.type === p.type)
    .concat(all.filter((q) => q.d === p.d && q.id !== p.id && q.type !== p.type && q.shape === p.shape))
    .slice(0, n)

export const alsoBought = (p: Product, all: Product[], n = 10): Product[] =>
  all.filter((q) => q.d === p.d && q.id !== p.id && q.type !== p.type && (q.id + p.id) % 6 === 0).slice(0, n)

const DNAME: Record<DeptKey, string> = { kadin: 'Kadın', erkek: 'Erkek', cocuk: 'Çocuk', home: 'Home' }
export const deptName = (d: DeptKey): string => DNAME[d]

export function relatedTags(p: Product): string[] {
  const D = DNAME[p.d]
  const Lb = p.sub || CATS[p.type] || ''
  return [
    ...p.colors.slice(0, 4).map((c) => `${D} ${c.n} ${Lb}`),
    `${D} ${Lb}`,
    `${Lb} Modelleri`,
    `Yeni Sezon ${Lb}`,
    `En Çok Satan ${Lb}`,
    `Uygun Fiyatlı ${Lb}`,
    `${Lb} Kombin Önerileri`,
    `Şık ${Lb}`,
    `Günlük ${Lb}`,
    `${p.name} Benzerleri`
  ]
}
