// @ts-nocheck
// Gerçek (stok) fotoğraflar — Unsplash, ücretsiz lisans. HER FOTOĞRAF SADECE GÖRDÜĞÜ ÜRÜNE VERİLİR
// (içerikler ekran görüntülerinden doğrulandı). İnternet yoksa/görsel açılmazsa çizime geri dönülür.
const U = (id, w = 800) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`
export const PHOTO_ID = {
  bomber: 'photo-1591047139829-d91aecb6caea',   // turuncu bomber ceket (askıda)
  biker: 'photo-1551028719-00167b16eac5',       // siyah deri biker ceket
  tee: 'photo-1618354691373-d851c5c3a990',      // siyah tişört (askıda)
  poncho: 'photo-1434389677669-e08b4cac3105',   // krem örgü panço
  shirt: 'photo-1596755094514-f87e34085b2c',    // mavi desenli gömlek
  ripped: 'photo-1541099649105-f69ad21f3246',   // yırtık/yamalı jean
  darkjean: 'photo-1624378440847-4a64ee1a889d', // koyu lacivert jean (yakın çekim)
  redtee: 'photo-1529139574466-a303027c1d8b',   // kırmızı tişört
  jogger: 'photo-1473966968600-fa801b869a1a',   // haki jogger pantolon (erkek)
  vase: 'photo-1703289803967-f8520a104eca',     // beyaz seramik vazo
  party: 'photo-1779282616179-170bbb852d80',    // siyah parti / gece kombini
  dress: 'photo-1660775189589-3433c91b39c6',    // siyah uzun elbise
  teddy: 'photo-1619602505331-3e800a88db31',    // bej pelüş/kaban ceket
  widepants: 'photo-1715541448446-3369e1cc0ee9', // siyah geniş pantolon
  blazer: 'photo-1604904612715-47bf9d9bc670',   // gri blazer ceket
  knit: 'photo-1620799140408-edc6dcb6d633',     // erkek triko kazak
  hoodie: 'photo-1593759191038-9f6c1d2f8d1d',   // erkek sweatshirt
  kidssweat: 'photo-1618490994058-586bd7606686', // çocuk kazak/sweatshirt
  kidscoat: 'photo-1573405099537-1f485cf30f2f', // çocuk/bej mont
  blanket: 'photo-1491245257527-395e9c480145',  // örme yünlü battaniye
  candle: 'photo-1623018119974-db8706b15148',   // kokulu mum
  jarcandle: 'photo-1670581710613-56de687c84e5', // cam kavanozlu mum
  cushion: 'photo-1596900779744-2bdc4a90509a',  // yastık kılıfı / kırlent
  // Orijinal H&M TR ana sayfa görselleri (www2.hm.com/tr_tr/index.html)
  hm_campus: 'https://image.hm.com/content/dam/hm-images/global-campaigns/season-04/start-page-assets/women/wk-48/WA10265P39-4x5-women-wk48.jpg?imwidth=1536',
  hm_holiday: 'https://image.hm.com/content/dam/hm-images/global-campaigns/season-05/start-page-assets/women/week-49/COCC265P01A-4x5-1.jpg?imwidth=1536',
  hm_col_triko: 'https://image.hm.com/content/dam/hm-images/global-campaigns/season-04/start-page-assets/women/wk-48/JumpersCardigans-WCE-wk49-50-2.jpg?imwidth=1536',
  hm_col_dis: 'https://image.hm.com/content/dam/hm-images/global-campaigns/season-04/start-page-assets/women/wk-48/Outdoor-WCE-wk49-50.jpg?imwidth=1536',
  hm_col_pijama: 'https://image.hm.com/content/dam/hm-images/global-campaigns/season-04/start-page-assets/women/wk-48/Nightwear-WCE-wk49-50.jpg?imwidth=1536',
  hm_col_aks: 'https://image.hm.com/content/dam/hm-images/global-campaigns/season-04/start-page-assets/women/wk-48/WinterAccessories-WCE-wk49-50-2.jpg?imwidth=1536',
  hm_barrel: 'https://image.hm.com/assets/hm/d1/b3/d1b39ce28ce70eec87b9d76a195dbfdf744e19cf.jpg?imwidth=800',
  hm_wide: 'https://image.hm.com/assets/hm/7d/18/7d18a356285f4bdb1c840ee510799f9020e126ac.jpg?imwidth=800',
  hm_vneck: 'https://image.hm.com/assets/hm/12/8f/128f59084281857c2a967654bebbd2515379f4a9.jpg?imwidth=800',
  hm_mohair: 'https://image.hm.com/assets/hm/4f/b9/4fb955afd3e34ea51de55ebc833ec8e4bcdd06f1.jpg?imwidth=800',
  hm_sweat_navy: 'https://image.hm.com/assets/hm/d8/88/d88855e609f83401c792af35cd2b590edd48e9f7.jpg?imwidth=800',
  hm_blazer_db: 'https://image.hm.com/assets/hm/29/21/292146f539e7f93887c4b4ad875982611fb14ff3.jpg?imwidth=800',
  skirt: 'photo-1621086894855-a6e46e5da68f',
  shoe: 'photo-1628537439131-8b6563761676',
  shoe2: 'photo-1676838179247-6e60dba67d5c',
  bag: 'photo-1526820463237-60878cb9b484',
  // Orijinal H&M TR Erkek, Çocuk, Home görselleri
  hm_men_main: 'https://image.hm.com/content/dam/hm-images/global-campaigns/season-05/start-page-assets/men/wk49/CFUL265C01E-Men-w49-teaser-16x9.jpg?imwidth=1536',
  hm_men_triko: 'https://image.hm.com/content/dam/hm-images/global-campaigns/season-05/start-page-assets/men/wk48/MF05265P12-4x5-men-start-page-prio-week-48.jpg?imwidth=1536',
  hm_men_kis: 'https://image.hm.com/content/dam/hm-images/global-campaigns/season-05/start-page-assets/men/wk48/MF05265P10-4x5-men-start-page-prio-week-48.jpg?imwidth=1536',
  hm_men_col_kazak: 'https://image.hm.com/content/dam/hm-images/global-campaigns/season-05/start-page-assets/men/wk48/SWEATERS-CARDIGANS-MCE-wk48-53.jpg?imwidth=1536',
  hm_men_col_pant: 'https://image.hm.com/content/dam/hm-images/global-campaigns/season-05/start-page-assets/men/wk48/TROUSERS-MCE-wk48-53.jpg?imwidth=1536',
  hm_men_col_kaban: 'https://image.hm.com/content/dam/hm-images/global-campaigns/season-05/start-page-assets/men/wk48/JACKETS-COATS-MCE-wk48-53.jpg?imwidth=1536',
  hm_men_col_gomlek: 'https://image.hm.com/content/dam/hm-images/global-campaigns/season-05/start-page-assets/men/wk48/SHIRTS-MCE-wk48-53.jpg?imwidth=1536',
  hm_kids_sik: 'https://image.hm.com/content/dam/hm-images/global-campaigns/season-05/start-page-assets/kids/week-49/KYOU264P03B-9-14y-kids-wk49-4x5.jpg?imwidth=1536',
  hm_kids_minik: 'https://image.hm.com/content/dam/hm-images/global-campaigns/season-05/start-page-assets/kids/week-48/KG10264P02B-4x5-startpage-wk48.jpg?imwidth=1536',
  hm_kids_col_2_8: 'https://image.hm.com/content/dam/hm-images/global-campaigns/season-05/start-page-assets/kids/week-48/Kids-2-8y-KCE-wk49-53.jpg?imwidth=1536',
  hm_kids_col_9_14: 'https://image.hm.com/content/dam/hm-images/global-campaigns/season-05/start-page-assets/kids/week-48/Kids-9-14y-KCE-wk49-53-new.jpg?imwidth=1536',
  hm_kids_col_bebek: 'https://image.hm.com/content/dam/hm-images/global-campaigns/season-05/start-page-assets/kids/week-48/Baby-KCE-wk49-53.jpg?imwidth=1536',
  hm_kids_col_yenidogan: 'https://image.hm.com/content/dam/hm-images/global-campaigns/season-05/start-page-assets/kids/week-48/Newborn-KCE-wk49-53.jpg?imwidth=1536',
  hm_home_main: 'https://image.hm.com/content/dam/hm-images/global-campaigns/season-05/start-page-assets/home/week-49-53/HQ40265P02-16x9.jpg?imwidth=1536',
  hm_home_lezzet: 'https://image.hm.com/content/dam/hm-images/global-campaigns/season-05/start-page-assets/home/week-49-53/HQ40265P01-4x5-1.jpg?imwidth=1536',
  hm_home_cocukodasi: 'https://image.hm.com/content/dam/hm-images/global-campaigns/season-05/start-page-assets/home/week-49-53/HQ80265P01-4x5-2.jpg?imwidth=1536',
  hm_home_col_cocuk: 'https://image.hm.com/content/dam/hm-images/global-campaigns/season-05/start-page-assets/home/week-49-53/Kids-HCE-wk49-53.jpg?imwidth=1536',
  hm_home_col_havlu: 'https://image.hm.com/content/dam/hm-images/global-campaigns/season-05/start-page-assets/home/week-49-53/Towels-HCE-wk49-53.jpg?imwidth=1536',
  hm_home_col_battaniye: 'https://image.hm.com/content/dam/hm-images/global-campaigns/season-05/start-page-assets/home/week-49-53/Blankets-HCE-wk49-53.jpg?imwidth=1536',
  hm_home_col_kirlent: 'https://image.hm.com/content/dam/hm-images/global-campaigns/season-05/start-page-assets/home/week-49-53/CushionCovers-HCE-wk49-53.jpg?imwidth=1536',
  // Ek benzersiz ürün görselleri (Kadın / Erkek / Çocuk / Home ayrımı için)
  m_bomber: 'photo-1548883354-94bcfe321cbb',
  m_biker: 'photo-1520975954732-35dd22299614',
  m_tee: 'photo-1521572163474-6864f9cf17ab',
  m_shirt: 'photo-1602810318383-e386cc2a3ccf',
  m_coat: 'photo-1539533018447-63fcce2678e3',
  m_knit2: 'photo-1576566588028-4147f3842f27',
  k_sweat2: 'photo-1519238263530-99bdd11df2ea',
  k_dress: 'photo-1518831959646-742c3a14ebf7',
  h_pillow1: 'photo-1584100936595-c0654b55a2e2',
  h_pillow2: 'photo-1616627561839-074385245ff6',
  h_duvet: 'photo-1522771739844-6a9f6d5f14af',
  h_blanket2: 'photo-1580301762395-21ce84d00bc6',
  h_towel: 'https://image.hm.com/content/dam/hm-images/global-campaigns/season-05/start-page-assets/home/week-49-53/Towels-HCE-wk49-53.jpg?imwidth=1536',
  h_vase2: 'photo-1578500494198-246f612d3b3d',
  h_candle2: 'photo-1603006905003-be475563bc59'
}
// assets/photos/<anahtar>.jpg (rakamla başlamayan adlar) → anahtarla ve çoklu açı gruplarıyla kullanılır
const LOCAL_FILES = import.meta.glob('~/assets/photos/*.{jpg,jpeg,png,webp,avif}', { eager: true, import: 'default' }) as Record<string, string>
export const LOCAL: Record<string, string> = {}
export const LOCAL_GROUPS: Record<string, string[]> = {}

for (const [p, u] of Object.entries(LOCAL_FILES)) {
  const m = /\/([^/]+)\.\w+$/.exec(p)
  if (m && !/^\d/.test(m[1])) {
    const key = m[1]
    LOCAL[key] = u
    const base = key.replace(/-\d+$/, '')
    if (!LOCAL_GROUPS[base]) LOCAL_GROUPS[base] = []
    LOCAL_GROUPS[base].push(key)
  }
}

for (const base of Object.keys(LOCAL_GROUPS)) {
  LOCAL_GROUPS[base].sort((a, b) => {
    const na = parseInt(/-(\d+)$/.exec(a)?.[1] || '0', 10)
    const nb = parseInt(/-(\d+)$/.exec(b)?.[1] || '0', 10)
    return na - nb
  })
}

export function expandLocalKey(key: string): string[] {
  if (!key) return []
  const base = key.replace(/-\d+$/, '')
  const grp = LOCAL_GROUPS[base]
  if (grp && grp.length > 1) {
    // Seçili anahtar ilk sırada kalsın, ardından aynı ürünün diğer açıları gelsin
    return [key, ...grp.filter((k) => k !== key)]
  }
  return [key]
}

export const photoUrl = (key: string): string => {
  if (!key) return ''
  if (LOCAL[key]) return LOCAL[key]
  if (key.startsWith('http')) return key
  const mapped = PHOTO_ID[key as keyof typeof PHOTO_ID]
  if (!mapped) return ''
  return mapped.startsWith('http') ? mapped : U(mapped)
}
const FB = new Map<string, string>()   // adres → çizim (görsel açılmazsa)
export const setFallback = (url: string, art: string) => FB.set(url, art)
export const fallbackFor = (url: string) => FB.get(url)
