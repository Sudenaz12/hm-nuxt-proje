// @ts-nocheck
// H&M menü ağacı (sınırsız derinlik). Satır biçimi:  Etiket | n | f=anahtar | d=bölüm | a=Takma ad (Home grubu) | x=g:kiz,age:2-8
// Girinti = alt seviye, "# Başlık" = bölüm başlığı. Anahtarı olmayan yaprak etiketten otomatik üretilir (slug).
export const slug = s => s.toLocaleLowerCase('tr').replace(/ç/g, 'c').replace(/ğ/g, 'g').replace(/ı/g, 'i').replace(/ö/g, 'o').replace(/ş/g, 's').replace(/ü/g, 'u').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
const ind = (t, n) => t.trim().split('\n').map(l => ' '.repeat(n) + l).join('\n')

const KADIN = `
Yeni Gelenler | f=yeni
Dress Code : Yılbaşı | n | f=parti-kiyafetleri
Parti Kıyafetleri | f=parti-kiyafetleri
Hediye Rehberi | f=mont-ceket,kazak-hirka,aksesuarlar,pijama-gecelik
Giyim
  # Kategoriler
  Hepsini İncele
  Kazak & Hırka
  Mont & Ceket | n
  Jean
  Pantolon
  Elbise & Tulum | n
  Üstler
  Blazer Ceket & Yelek
  İç Çamaşırı
  Pijama & Gecelik
  Gömlekler & Bluzlar
  Etekler
  Basic
  Şort
  Ev kıyafetleri
  Çorap & Külotlu Çorap
  Sweatshirt & Kapüşonlular
  Kıyafet bakım ürünleri
  # Koleksiyonlar
  Takım
  Keten
  H&M Studio
  Spor
  Functional Essentials
  Hamile Giyim
  Premium Selection | f=premium
  # Özel davetler
  Ofis Kıyafeteri
  Parti Kıyafetleri
  Düğün
  Denim
Aksesuarlar
  Hepsini incele
  Çanta Süsü
  Çanta ve Cüzdanlar
  Takı
  Güneş gözlüğü
  Mavi Işık Gözlüğü
  Saç Aksesuarları
  Kemer
  Eldiven
  Şapka
  Telefon Aksesuarları
  Atkı
  Premium Aksesuarlar
  Evcil hayvan koleksiyonu
Ayakkabı
  Hepsini incele
  Bot ve Çizme
  Loafer
  Balerin Ayakkabı
  Topuklu
  Düz Ayakkabılar
  Spor Ayakkabı
  Arkası Açık Ayakkabı
  Mary Janes
  Mule & Topuklu Terlik
  Klasik Topuklu Ayakkabı
  Espadril
  Sandalet
  Ev Terliği
  Premium Ayakkabılar
Home
  Tüm Ürünleri İncele | d=home | f=*
  Yeni Gelenler | d=home | f=yeni
  Dekorasyon | a=Dekorasyonlar
  Kırlent | d=home
  Perde | d=home
  Nevresim ve Battaniyeler | a=Nevresim ve Battaniyeler
  Pişirme ve Yemek Takımları | a=Pişirme ve Yemek Takımları
  Banyo & Duş Aksesuarları | a=Banyo & Duş
  Oda Kokusu | a=Oda Kokusu
  Battaniyeler | d=home
  Halı | d=home
  Saklama Kutuları & Ev Düzenleyiciler | a=Saklama Kutusu
  Premium Selection | d=home | f=premium
  Çocuk Odası | a=Çocuklar ve Bebek
Spor
  Hepsini İncele
  Yeni | f=yeni
  Uyumlu Takımlar
  SoftMove™
  SculptMove™
  Spor Tayt
  Spor Sütyen
  Üstler ve Atletler
  Kapüşonlu ve Sweatshirt
  Eşofman Altı ve Jogger
  Şort
  Elbise
  Ceketler ve Atletler
  Polar ve Tüylü
  Aksesuarlar ve Ekipmanlar
  Çorap
  Sporcu Mayosu
  Koşu
  Yoga ve pilates
`
const ERKEK = `
Yeni Gelenler | f=yeni
Kışlık Şişme Montlar | f=ceket-ve-mont
Parti Kıyafeti | f=blazer-ceket-takim-elbise
Hediye Rehberi | f=ceket-ve-mont,kazak-ve-hirka,sal,canta
Giyim
  # Kategoriler
  Hepsini İncele
  Kazak ve Hırka
  Hoodie & Sweatshirt
  Ceket ve Mont
  Blazer Ceket & Takım Elbise
  Jean
  Pantolon
  Gömlek
  Tişörtler & Üstler
  Polo Yaka
  Basic
  Co-ord Sets
  Eşofman Altı
  İç Çamaşırı
  Çorap
  Pijama & Ev Giyim
  Şort
    Şort | f=sort
    Keten Şort | f=sort | x=sub:Keten Şort
    Erkek Penye Şort | f=sort | x=sub:Erkek Penye Şort
    Kot Şort | f=sort | x=sub:Kot Şort
    Bermuda Şort | f=sort | x=sub:Bermuda Şort
    Kargo Şort | f=sort | x=sub:Kargo Şort
    Günlük | f=sort | x=sub:Günlük
  Mayo
  # Koleksiyonlar
  Atelier
  Merch & Graphics
  Premium selection | f=premium
  Functional Essentials
  Büyük Beden
Aksesuar
  Hepsini İncele
  Şapkalar ve Bereler
  Şal
  Eldiven
  Kemer ve Pantolon Askıları
  Kravat & Papyon
  Çanta
  Takı
  Güneş Gözlüğü
Ayakkabı
  Hepsini incele
  Bot
  Smart Ayakkabı
  Loafer
  Spor Ayakkabı
  Sandalet & Espadril
  Terlik
  Önü Kapalı Terlik
  Chelsea Bot
Spor
  Hepsini İncele
  Yeni | f=yeni
  Üstler ve Atletler
  Sweatshirt’ler & Kapüşonlular
  Pantolon ve Tayt
  Spor Şortu
  Dış Giyim
  Aksesuarlar ve Ekipmanlar
  Spor Çorap
  Antrenman & Spor
  Koşu
  Raket Sporları
`
const GIRL = `
Yeni | f=yeni
Yılbaşı
%50'ye Varan Fırsatlar : Yeni Stiller eklendi | f=sale
Giyim
  # Kategoriler
  Hepsini incele
  Elbiseler
  Çoklu Paketler
  Kazak & Sweatshirt
  Üst & Tişört
  Basics
  Pantolon
  Kot Pantolon
  Pijama & Ev Giyim
  Etek
  Çorap & Külotlu Çorap
  İç Çamaşırı
  Dış Giyim
  Tulum & Şort Tulum
  Şort
  Bakım ürünleri
  Plaj Giyim
  # Koleksiyonlar
  Set & Takım
  Lisans
  Keten
  Spor Dalları
  Özel Gün & Davet
  Kostümler
Ayakkabı
  Hepsini incele
  Bot & Çizme
  Spor Ayakkabı
  Loafer
  Sandalet & Terlik
  Babet & Düz Taban
Aksesuar
  Hepsini incele
  Atkı & Eldiven
  Şapka
  Güneş Gözlüğü
  Çanta
  Saç Aksesuarları
  Takı
H&M Adorables
Dış Giyim
  Hepsini İncele
  Şişme Mont
  Yağmurluk
  Ceket
  Parka
  Polar & Peluş
  Bomber Ceket
  Şişme Yelek
  Pantolon
Spor Giyim
  Hepsini incele
  Yeni | f=yeni
  Kayak Koleksiyonu
  Uyumlu Takımlar
  Spor Tişört ve Üst
  Sweatshirt’ler & Kapüşonlular
  Spor Dış Giyim
  Spor Tayt
  Eşofman Altı ve Jogger
  SoftMove™
  Spor Şortu
  Elbiseler ve Etekler
  Spor Aksesuarlar
  Dans
  Futbol
  Tenis
  Spor Mayo
Plaj Giyim
Çocuk Odası ve Oyuncaklar | d=home | a=Çocuklar ve Bebek
`
const BOY = `
Yeni | f=yeni
Yılbaşı
%50'ye Varan Fırsatlar : Yeni Stiller eklendi | f=sale
Giyim
  # Kategoriler
  Hepsini incele
  Tişört & Gömlek
  Basics
  Çoklu Paketler
  Kazak & Sweatshirt
  Dış Giyim
  Pantolon
  Kot Pantolon
  Ev Pijaması & Uyku Giyim
  İç Çamaşırı
  Takım Elbise & Ceket
  Çorap
  Şort
  Bakım ürünleri
  Mayo
  # Koleksiyonlar
  Lisans
  Set & Takım
  Spor Dalları
  Özel Gün & Davet
  Kostümler
  Keten
Ayakkabı
  Hepsini incele
  Bot & Çizme
  Spor Ayakkabı
  Loafer
  Sandalet & Terlik
Aksesuar
  Hepsini incele
  Atkı & Eldiven
  Şapka
  Kemer & Pantolon Askısı
  Güneş Gözlüğü
  Çanta
  Kravat & Papyon
H&M Adorables
Dış Giyim
  Hepsini İncele
  Ceket
  Yağmurluk
  Bomber Ceket
  Shell Mont
  Şişme Mont
  Polar & Peluş
  Şişme Yelek
  Pantolon
Spor Giyim
  Hepsini incele
  Yeni | f=yeni
  Kayak Koleksiyonu
  Çoklu Paketler ve Setler
  Spor Tişört ve Üst
  Sweatshirt’ler & Kapüşonlular
  Spor Dış Giyim
  Spor Tayt
  Eşofman Altı ve Jogger
  Spor Şortu
  Spor Aksesuarlar
  Futbol
  Tenis & Golf
  Basketbol
  Spor Mayo
Çocuk Odası ve Oyuncaklar | d=home | a=Çocuklar ve Bebek
`
const NEWBORN = `
Yeni | f=yeni
H&M Adorables
Giyim
  # Kategoriler
  Hepsini İncele
  Body
  Üst & Tişört
  Elbise & Etek
  Pantolon
  Pijama & Uyku Tulumu
  Çorap & Külotlu Çorap
  Yenidoğan Tulumları
  Kazak & Hırka
  Dış Giyim
  Şort
  # Koleksiyonlar
  Set & Takım
  Lisans
  Keten
Aksesuar
Ayakkabı
Dış Giyim
Bebek Eşyaları
`
const BABY = `
Yeni | f=yeni
Kutlamaya özel minik anlar
Favori Karakterler
Çocuklara özel hediyeler
Giyim
  # Kategoriler
  Hepsini incele
  Elbise
  Body
  Basics
  Çoklu Paketler
  Kazak & Hırka
  Dış Giyim
  Üst & Tişört
  Pantolon & Kot Pantolon
  Kot Pantolon
  Tulum & Şort Tulum
  Pijama & Ev Giyim
  Şort
  Mayo
  Çorap & Külotlu Çorap
  # Koleksiyonlar
  Set & Takım
  Lisans
  Keten
  Özel Gün & Davet
  Kostümler
Ayakkabı
  Hepsini incele
  Bot & Çizme
  Çizme
  Spor Ayakkabı
  Babet & Düz Taban
  Sandalet & Terlik
  Kışlık Terlik & Panduf
Aksesuar
  Hepsini İncele
  Şapka
  Saç Bandı
  Fular Önlük & Mama Önlüğü
  Atkı & Eldiven
H&M Adorables
Dış Giyim
  Hepsini İncele
  Ceket, Mont & Kaban
  Yağmurluk
  Polar
Bebek Eşyaları
`
const COCUK = `
# Kız
2-8 Yaş | x=g:kiz,age:2-8
${ind(GIRL, 2)}
9-14 Yaş | x=g:kiz,age:9-14
${ind(GIRL, 2)}
# Erkek
2-8 Yaş | x=g:erkek,age:2-8
${ind(BOY, 2)}
9-14 Yaş | x=g:erkek,age:9-14
${ind(BOY, 2)}
# Bebek
Yenidoğan | x=g:bebek,age:0
${ind(NEWBORN, 2)}
Kız | x=g:bebek,s:kiz
${ind(BABY, 2)}
Erkek | x=g:bebek,s:erkek
${ind(BABY, 2)}
# Çocuk
Tüm Çocuk Ürünleri | f=*
`
const HOME = `
YENİ GELENLER | f=yeni
KUTLAMA SOFRASI | n | f=masa-ortusu-runner,pecete,servis-tabaklari,tabak,vazolar,kokulu-mumlar
HEDİYE REHBERİ | f=kokulu-mumlar,kirlent,battaniyeler,vazolar
TÜM ÜRÜNLER | f=*
Dekorasyonlar
  Hepsini incele
  Kırlent
  Saksı & Dekoratif Saksı
  Vazolar
  Mumluk
  Duvar Dekorasyonu
  Tepsiler
  Dekor & Aksesuar
Tekstil
  Hepsini İncele
  Kırlent
  Minder
  Perde
  Havlu
  Masa Örtüsü & Runner
  Halı
  Mutfak Havlusu
  Peçete
  Battaniyeler
  Banyo Halısı
  Duş Perdesi
Nevresim ve Battaniyeler
  Hepsini incele
  Nevresim Takımı
  Yastık kılıfı
  Çarşaflar
  Yatak Örtüsü
  Baza Eteği
  Battaniyeler
Pişirme ve Yemek Takımları
  Hepsini İncele
  Tabak
  Servis Tabakları
  Çay Bardağı & Kupa Bardaklar
    Kahve Kupası
    Çay Fincanı
  Cam Eşyalar
    Şarap Kadehleri
    Termos Bardak
  Sürahi & Karaf
  Masa Örtüsü & Runner
  Peçete
  Amerikan Servis & Servis Altlıkları
  Mutfak Havlusu
  Mutfak Önlüğü
Banyo & Duş
  Hepsini incele
  Havlu
  Banyo Halısı
  Duş Perdesi
  Banyo Aksesuarları
  Sabunlar ve losyonlar
Saklama Kutusu
  Hepsini incele
  Kavanoz
  Çamaşır Sepeti
  Saklama Kutusu
  Düzenleyici Sepetler
  Duvar Askısı
  Mutfak Düzenleyici & Aksesuarları
Çocuklar ve Bebek
  Hepsini incele
  Havlular
  Oyuncaklar
  Yatak Takımı
  Kırlent
  Saklama Çözümleri
  Halı
  Oda Dekorasyonu
  Battaniyeler
Oda Kokusu
  Hepsini incele
  Kokulu mumlar
  Koku Difüzörü
  Sabunlar ve losyonlar
Premium Selection | f=premium
Pijama
Evcil hayvan koleksiyonu
Odaya göre Alışveriş
  Balkon & Dış Mekan
  Mutfak
  Oturma Odası
  Yatak Odası Dekorasyonu
  Banyo
  Çocuk Odası
  Bebek Odası
  Antre & Hol
`
function parse(text, dept) {
  const root = { kids: [], dept, x: {} }, stack = [{ node: root, depth: -1 }]
  for (const raw of text.split('\n')) {
    if (!raw.trim()) continue
    const depth = raw.match(/^ */)[0].length / 2, line = raw.trim()
    while (stack[stack.length - 1].depth >= depth) stack.pop()
    const parent = stack[stack.length - 1].node; (parent.kids = parent.kids || [])
    if (line[0] === '#') { parent.kids.push({ heading: line.slice(1).trim() }); continue }
    const [lab, ...flds] = line.split(' | '); const n = { t: lab.trim(), kids: null }
    for (const f of flds) {
      if (f === 'n') n.isNew = true
      else if (f.startsWith('f=')) n.f = f.slice(2)
      else if (f.startsWith('d=')) n.dept = f.slice(2)
      else if (f.startsWith('a=')) n.alias = f.slice(2)
      else if (f.startsWith('x=')) n.x = Object.fromEntries(f.slice(2).split(',').map(p => p.split(':')))
    }
    parent.kids.push(n); stack.push({ node: n, depth })
  }
  return root
}
export const SPECS = new Map(), ALIASES = []
function fin(n, par) {
  n.dept = n.dept || par.dept; n.x = n.alias ? {} : { ...par.x, ...(n.x || {}) }
  if (n.kids) {
    n.kids.forEach(k => { if (!k.heading) fin(k, n) })
    n.all = [...new Set(n.kids.flatMap(k => k.heading ? [] : k.kids ? k.all.split(',') : (k.plain || k.f) ? [k.f] : []))].filter(Boolean).join(',')
  } else if (n.alias) ALIASES.push(n)
  else if (n.f !== undefined) { if (n.f === '*') n.f = '*' }
  else if (/^hepsini/i.test(n.t)) n.isAll = true
  else {
    n.f = slug(n.t); n.plain = true
    const g = n.x.g || '', key = `${n.dept}|${n.f}|${g}`
    if (!SPECS.has(key)) SPECS.set(key, { dept: n.dept, slug: n.f, label: n.t, g })
  }
}
export const ROOTS = {}
for (const [d, text] of Object.entries({ kadin: KADIN, erkek: ERKEK, cocuk: COCUK, home: HOME })) { ROOTS[d] = parse(text, d); fin(ROOTS[d], { dept: d, x: {} }) }
for (const n of ALIASES) { const t = ROOTS.home.kids.find(k => k.t === n.alias); n.dept = 'home'; n.f = t.kids ? t.all : t.f; n.plain = false }

export function childCategoryTabs(node) {
  return [
    { t: 'Hepsi', f: node.all, x: node.x },
    ...node.kids
      .filter(k => !k.heading && !k.isAll && (k.kids || k.f !== undefined))
      .map(k => ({ t: k.t, f: k.kids ? k.all : k.f, x: k.x }))
  ]
}
