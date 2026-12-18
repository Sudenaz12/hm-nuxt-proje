// @ts-nocheck
import type { CampaignAgeFilter, CampaignDetail, CampaignLook, Product } from '~/types'

export const CAMPAIGNS: Record<string, CampaignDetail> = {
  'parti-sezonu': {
    dept: 'kadin',
    title: 'Dress Code : Yılbaşı',
    subtitle: 'Işıltılı dokular, saten silüetler ve geceye özel seçkin parçalarla yeni yıl stilini keşfet.',
    looks: [
      { img: 'hm_holiday', label: 'Gece Işıltısı', types: ['elbise-tulum', 'ustler', 'ayakkabi', 'aksesuarlar'] },
      { img: 'hm_campus', label: 'Şehir Şıklığı', types: ['mont-ceket', 'kazak-hirka', 'jean', 'bot-ve-cizme'] }
    ],
    filter: p => p.d === 'kadin' && ['elbise-tulum', 'ustler', 'mont-ceket', 'kazak-hirka', 'aksesuarlar', 'pijama-gecelik'].includes(p.type)
  },
  'kampus-stilleri': {
    dept: 'kadin',
    title: 'Yeni: Kampüs Stilleri',
    subtitle: 'Rahat kesimler, katmanlı trikolar ve günlük denimlerle modern kolej görünümü.',
    looks: [
      { img: 'hm_campus', label: 'Kampüs Kombini', types: ['mont-ceket', 'jean', 'kazak-hirka', 'sweatshirt-kapusonlular'] },
      { img: 'hm_col_triko', label: 'Sıcak Trikolar', types: ['kazak-hirka', 'gomlekler-bluzlar', 'pantolon', 'aksesuarlar'] }
    ],
    filter: p => p.d === 'kadin' && ['kazak-hirka', 'jean', 'mont-ceket', 'sweatshirt-kapusonlular', 'basic'].includes(p.type)
  },
  'yilbasi-hediye-seckisi': {
    dept: 'kadin',
    title: 'Parti Kıyafetleri & Hediye Seçkisi',
    subtitle: 'Sevdiklerin ve kendin için özenle seçilmiş yılbaşı hediyeleri ve parti görünümleri.',
    looks: [
      { img: 'hm_col_pijama', label: 'Ev & Pijama Keyfi', types: ['pijama-gecelik', 'kazak-hirka', 'ev-terligi', 'aksesuarlar'] },
      { img: 'hm_col_aks', label: 'Kış Aksesuarları', types: ['aksesuarlar', 'mont-ceket', 'kazak-hirka', 'gunes-gozlugu'] }
    ],
    filter: p => p.d === 'kadin' && ['pijama-gecelik', 'aksesuarlar', 'kazak-hirka', 'elbise-tulum', 'ustler'].includes(p.type)
  },
  'erkek-parti-sezonu': {
    dept: 'erkek',
    title: 'Parti Sezonu Başlıyor',
    subtitle: 'Keskin hatlı blazer ceketler, yün karışımlı kabanlar ve şık akşam kombinleri.',
    looks: [
      { img: 'hm_men_main', label: 'Akşam Şıklığı', types: ['ceket-ve-mont', 'blazer-ceket-takim-elbise', 'gomlek', 'pantolon'] },
      { img: 'hm_men_col_kaban', label: 'Dış Giyim Seçkisi', types: ['ceket-ve-mont', 'kazak-ve-hirka', 'bot', 'loafer'] }
    ],
    filter: p => p.d === 'erkek' && ['ceket-ve-mont', 'blazer-ceket-takim-elbise', 'gomlek', 'pantolon', 'smart-ayakkabi', 'loafer'].includes(p.type)
  },
  'triko-konforu': {
    dept: 'erkek',
    title: 'Triko Konforu',
    subtitle: 'Yumuşak dokulu kazaklar, boğazlı trikolar ve katmanlı kış stilleri.',
    looks: [
      { img: 'hm_men_triko', label: 'Günlük Triko', types: ['kazak-ve-hirka', 'pantolon', 'jean', 'gomlek'] },
      { img: 'hm_men_col_kazak', label: 'Sıcak Katmanlar', types: ['kazak-ve-hirka', 'ceket-ve-mont', 'hoodie-sweatshirt', 'bot'] }
    ],
    filter: p => p.d === 'erkek' && ['kazak-ve-hirka', 'hoodie-sweatshirt', 'pantolon', 'jean'].includes(p.type)
  },
  'kis-vazgecilmezleri': {
    dept: 'erkek',
    title: 'Kış Vazgeçilmezleri',
    subtitle: 'Soğuk günler için yün kabanlar, şişme montlar ve dayanıklı botlar.',
    looks: [
      { img: 'hm_men_kis', label: 'Şehir Kışı', types: ['ceket-ve-mont', 'kazak-ve-hirka', 'bot', 'sal'] },
      { img: 'hm_men_col_pant', label: 'Kışlık Pantolonlar', types: ['pantolon', 'jean', 'ceket-ve-mont', 'sapkalar-ve-bereler'] }
    ],
    filter: p => p.d === 'erkek' && ['ceket-ve-mont', 'bot', 'sapkalar-ve-bereler', 'sal', 'eldiven', 'pantolon'].includes(p.type)
  },
  'home-gumus-isiltilari': {
    dept: 'home',
    title: 'Gümüş Işıltılarıyla Kutlama',
    subtitle: 'Sofralara ve yaşam alanlarına zarafet katan metalik detaylar, mumlar ve cam objeler.',
    looks: [
      { img: 'hm_home_main', label: 'Kutlama Sofrası', types: ['vazolar', 'kokulu-mumlar', 'mumluk', 'pecete'] },
      { img: 'hm_home_col_kirlent', label: 'Salon Dokunuşları', types: ['kirlent', 'battaniyeler', 'hali', 'perde'] }
    ],
    filter: p => p.d === 'home' && ['vazolar', 'kokulu-mumlar', 'mumluk', 'kirlent', 'battaniyeler', 'pecete'].includes(p.type)
  },
  'home-lezzetli-atistirmaliklar': {
    dept: 'home',
    title: 'Lezzetli Atıştırmalıklar',
    subtitle: 'Pişirme ve yemek takımları, keten masa örtüleri ve şık servis detayları.',
    looks: [
      { img: 'hm_home_lezzet', label: 'Mutfak & Servis', types: ['mutfak-havlusu', 'mutfak-onlugu', 'masa-ortusu-runner', 'pecete'] },
      { img: 'hm_home_col_havlu', label: 'Doğal Tekstiller', types: ['havlu', 'masa-ortusu-runner', 'mutfak-havlusu', 'servis-tabaklari'] }
    ],
    filter: p => p.d === 'home' && ['mutfak-havlusu', 'mutfak-onlugu', 'masa-ortusu-runner', 'pecete', 'servis-tabaklari', 'tabak'].includes(p.type)
  },
  'home-cocuk-odasi': {
    dept: 'home',
    title: 'Yeni: Çocuk Odası',
    subtitle: 'Miniklerin hayal dünyasına renk katan yumuşak halılar, nevresimler ve düzenleyici sepetler.',
    looks: [
      { img: 'hm_home_cocukodasi', label: 'Oyun & Uyku Alanı', types: ['hali', 'battaniyeler', 'kirlent', 'perde'] },
      { img: 'hm_home_col_cocuk', label: 'Çocuk Odası Seçkisi', types: ['havlular', 'oyuncaklar', 'yatak-takimi', 'saklama-cozumleri'] }
    ],
    filter: p => p.d === 'home' && ['hali', 'battaniyeler', 'kirlent', 'havlular', 'oyuncaklar', 'yatak-takimi', 'saklama-cozumleri', 'perde'].includes(p.type)
  },
  'cocuk-yilbasi': {
    dept: 'cocuk',
    isKids: true,
    title: 'Yılbaşı Kutlamaları, En Şık Halinle',
    subtitle: 'Kız ve erkek çocuklar için özel gün elbiseleri, şık gömlekler ve kutlama kombinleri.',
    ages: [
      { key: 'kiz-2-8', label: 'KIZ 2-8 YAŞ', g: 'kiz', age: '2-8' },
      { key: 'erkek-2-8', label: 'ERKEK 2-8 YAŞ', g: 'erkek', age: '2-8' },
      { key: 'kiz-9-14', label: 'KIZ 9-14 YAŞ', g: 'kiz', age: '9-14' },
      { key: 'erkek-9-14', label: 'ERKEK 9-14 YAŞ', g: 'erkek', age: '9-14' }
    ],
    looks: [
      { img: 'hm_kids_sik', label: 'Kutlama Stilleri', types: ['elbiseler', 'kazak-sweatshirt', 'takim-elbise-ceket', 'kot-pantolon'] },
      { img: 'hm_kids_col_9_14', label: 'Genç & Şık', types: ['kazak-sweatshirt', 'pantolon', 'dis-giyim', 'tisort-gomlek'] }
    ],
    filter: p => p.d === 'cocuk'
  },
  'cocuk-kutlama-siklik': {
    dept: 'cocuk',
    isKids: true,
    title: 'Kutlamalara Şıklık Kat',
    subtitle: '9-14 yaş ve 2-8 yaş koleksiyonlarından sezonun en sevilen parti parçaları.',
    ages: [
      { key: 'kiz-9-14', label: 'KIZ 9-14 YAŞ', g: 'kiz', age: '9-14' },
      { key: 'erkek-9-14', label: 'ERKEK 9-14 YAŞ', g: 'erkek', age: '9-14' },
      { key: 'kiz-2-8', label: 'KIZ 2-8 YAŞ', g: 'kiz', age: '2-8' },
      { key: 'erkek-2-8', label: 'ERKEK 2-8 YAŞ', g: 'erkek', age: '2-8' }
    ],
    looks: [
      { img: 'hm_kids_sik', label: 'Özel Gün Seçkisi', types: ['elbiseler', 'takim-elbise-ceket', 'kazak-sweatshirt', 'kot-pantolon'] },
      { img: 'hm_kids_col_2_8', label: 'Günlük Şıklık', types: ['ust-tisort', 'pantolon', 'dis-giyim', 'spor-ayakkabi'] }
    ],
    filter: p => p.d === 'cocuk'
  },
  'cocuk-minik-isilti': {
    dept: 'cocuk',
    isKids: true,
    title: 'Miniklere Özel Işıltı',
    subtitle: 'Bebekler ve küçük çocuklar için yumuşak dokulu, konforlu ve ışıltılı tasarımlar.',
    ages: [
      { key: 'bebek-kiz', label: 'BEBEK KIZ', g: 'bebek', s: 'kiz' },
      { key: 'bebek-erkek', label: 'BEBEK ERKEK', g: 'bebek', s: 'erkek' },
      { key: 'kiz-2-8', label: 'KIZ 2-8 YAŞ', g: 'kiz', age: '2-8' },
      { key: 'erkek-2-8', label: 'ERKEK 2-8 YAŞ', g: 'erkek', age: '2-8' }
    ],
    looks: [
      { img: 'hm_kids_minik', label: 'Minik Kutlama', types: ['elbise', 'body', 'kazak-hirka', 'dis-giyim'] },
      { img: 'hm_kids_col_bebek', label: 'Bebek Konforu', types: ['tulum-sort-tulum', 'pijama-ev-giyim', 'kazak-sweatshirt', 'ust-tisort'] }
    ],
    filter: p => p.d === 'cocuk'
  }
}

export function campaignProducts(camp: CampaignDetail, products: Product[], ageFilter: CampaignAgeFilter | null = null) {
  let list = products.filter(camp.filter)
  if (ageFilter) {
    list = list.filter(p => {
      if (ageFilter.g && p.g !== ageFilter.g) return false
      if (ageFilter.age && p.age !== ageFilter.age) return false
      if (ageFilter.s && p.s !== ageFilter.s) return false
      return true
    })
  }
  return list
}

export function lookProducts(camp: CampaignDetail, look: CampaignLook, products: Product[], ageFilter: CampaignAgeFilter | null = null) {
  const pool = campaignProducts(camp, products, ageFilter)
  const matched = pool.filter(p => look.types.includes(p.type))
  return (matched.length >= 4 ? matched : pool).slice(0, 4)
}
