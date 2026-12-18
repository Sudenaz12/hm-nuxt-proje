<script setup>
import { ref } from 'vue'
import BaseLogo from '../atoms/BaseLogo.vue'
const props = defineProps({ region: { type: String, default: 'Türkiye (TL)' } })
const emit = defineEmits(['go', 'openLogin', 'openStoreLocator', 'update:region'])
const go = r => emit('go', r)

const cols = [
  ['ONLINE ALIŞVERİŞ', [
    { t: 'KADIN', action: () => go('kadin') },
    { t: 'ERKEK', action: () => go('erkek') },
    { t: 'ÇOCUK', action: () => go('cocuk') },
    { t: 'HOME', action: () => go('home') },
    { t: 'HEDİYE KARTI', href: 'https://www2.hm.com/tr_tr/customer-service/hediye-karti.html' }
  ]],
  ['KURUMSAL BİLGİLER', [
    { t: "H&M'DE KARİYER", href: 'https://career.hm.com/?utm_source=hm.com' },
    { t: 'H&M GRUBU HAKKINDA', href: 'https://hmgroup.com/about-us/' },
    { t: 'SÜRDÜRÜLEBİLİRLİK H&M GROUP', href: 'https://hmgroup.com/sustainability/' },
    { t: 'BASIN', href: 'https://hmgroup.com/media/news/' },
    { t: 'YATIRIMCI İLİŞKİLERİ', href: 'https://hmgroup.com/investors/' },
    { t: 'CORPORATE GOVERNANCE', href: 'https://hmgroup.com/about-us/corporate-governance/' }
  ]],
  ['YARDIM', [
    { t: 'MÜŞTERİ HİZMETLERİ', href: 'https://www2.hm.com/tr_tr/customer-service.html' },
    { t: 'HESABIM', action: () => { emit('openLogin') } },
    { t: 'MAĞAZA BULMA ARACI', action: () => { emit('openStoreLocator') } },
    { t: 'GİZLİLİK BİLDİRİMİ', href: 'https://www2.hm.com/tr_tr/customer-service/legal-and-privacy/privacy-link.html' },
    { t: 'İLETİŞİM', href: 'https://www2.hm.com/tr_tr/customer-service/contact.html' },
    { t: 'GÜVENLİ ALIŞVERİŞ', href: 'https://www2.hm.com/tr_tr/customer-service/legal-and-privacy/secure-shopping.html' },
    { t: 'ÇEREZ BİLDİRİMİ', href: 'https://www2.hm.com/tr_tr/customer-service/legal-and-privacy/cookie-notice.html' },
    { t: 'ÇEREZ AYARLARI', action: () => { infoModal.value = 'cookies' } }
  ]]
]

const socials = {
  instagram: 'https://www.instagram.com/hm/',
  tiktok: 'https://www.tiktok.com/@hm',
  spotify: 'https://open.spotify.com/user/hm',
  youtube: 'https://www.youtube.com/@hennesandmauritz',
  pinterest: 'https://www.pinterest.com/hm/',
  facebook: 'https://www.facebook.com/hm'
}

const regionOpen = ref(false)
const openRegion = ref('')
const infoModal = ref('')
const cookieAnalytics = ref(true)
const cookieAds = ref(false)

const REGIONS = [
  { name: 'AFRİCA', countries: [
    { name: 'Egypt', shop: true },
    { name: 'Morocco', shop: true },
    { name: 'South Africa', shop: true },
    { name: 'Tunisia', shop: false }
  ]},
  { name: 'ASİA', countries: [
    { name: 'Cambodia', shop: false },
    { name: "China's Mainland (en) | 中国大陆", shop: true },
    { name: 'Hong Kong SAR (en) | 香港特別行政區', shop: true },
    { name: 'India', shop: true },
    { name: 'Indonesia', shop: true },
    { name: 'Japan | 日本', shop: true },
    { name: 'Kazakhstan | Казахстан', shop: false },
    { name: 'Macao SAR (en) | 澳門特別行政區', shop: true },
    { name: 'Malaysia', shop: true },
    { name: 'Philippines', shop: true },
    { name: 'Singapore', shop: true },
    { name: 'South Korea | 대한민국', shop: true },
    { name: 'Taiwan Region (en) | 台灣地區', shop: true },
    { name: 'Thailand | ประเทศไทย', shop: true },
    { name: 'Vietnam | Việt Nam', shop: true }
  ]},
  { name: 'EUROPE', countries: [
    { name: 'Austria | Österreich', shop: true },
    { name: 'Belgium (fr) | Belgique', shop: true },
    { name: 'Belgium (nl) | België', shop: true },
    { name: 'Bosnia and Herzegovina', shop: false },
    { name: 'Bulgaria | България', shop: true },
    { name: 'Croatia | Hrvatska', shop: true },
    { name: 'Cyprus', shop: true },
    { name: 'Czech Republic | Česká republika', shop: true },
    { name: 'Denmark | Danmark', shop: true },
    { name: 'Estonia | Eesti', shop: true },
    { name: 'Finland | Suomi', shop: true },
    { name: 'France', shop: true },
    { name: 'Georgia', shop: false },
    { name: 'Germany | Deutschland', shop: true },
    { name: 'Greece | Ελλάδα', shop: true },
    { name: 'Hungary | Magyarország', shop: true },
    { name: 'Iceland | Ísland', shop: false },
    { name: 'Ireland', shop: true },
    { name: 'Italy | Italia', shop: true },
    { name: 'Kosovo', shop: false },
    { name: 'Latvia | Latvija', shop: true },
    { name: 'Lithuania | Lietuva', shop: true },
    { name: 'Luxembourg (fr)', shop: true },
    { name: 'Netherlands | Nederland', shop: true },
    { name: 'North Macedonia', shop: false },
    { name: 'Norway | Norge', shop: true },
    { name: 'Poland | Polska', shop: true },
    { name: 'Portugal', shop: true },
    { name: 'Romania | România', shop: true },
    { name: 'Serbia | Srbija', shop: false },
    { name: 'Slovakia | Slovensko', shop: true },
    { name: 'Slovenia | Slovenija', shop: true },
    { name: 'Spain | España', shop: true },
    { name: 'Sweden | Sverige', shop: true },
    { name: 'Switzerland (de) | Schweiz', shop: true },
    { name: 'Türkiye (TL)', shop: true },
    { name: 'Ukraine | Україна', shop: true },
    { name: 'United Kingdom', shop: true }
  ]},
  { name: 'MİDDLE EAST', countries: [
    { name: 'Bahrain', shop: true },
    { name: 'Israel', shop: false },
    { name: 'Jordan', shop: true },
    { name: 'Kuwait', shop: true },
    { name: 'Lebanon', shop: false },
    { name: 'Oman', shop: true },
    { name: 'Qatar', shop: true },
    { name: 'Saudi Arabia', shop: true },
    { name: 'United Arab Emirates', shop: true }
  ]},
  { name: 'NORTH AND SOUTH AMERİCA', countries: [
    { name: 'Brazil | Brasil', shop: false },
    { name: 'Canada (en)', shop: true },
    { name: 'Canada (fr)', shop: true },
    { name: 'Chile', shop: true },
    { name: 'Colombia', shop: true },
    { name: 'Costa Rica', shop: false },
    { name: 'Dominican Republic', shop: false },
    { name: 'Ecuador', shop: false },
    { name: 'Guatemala', shop: false },
    { name: 'México', shop: true },
    { name: 'Panama', shop: false },
    { name: 'Perú', shop: true },
    { name: 'Puerto Rico', shop: true },
    { name: 'United States (en)', shop: true },
    { name: 'United States (es)', shop: true },
    { name: 'Uruguay', shop: false }
  ]},
  { name: 'OCEANİA', countries: [
    { name: 'Australia', shop: true },
    { name: 'New Zealand', shop: true }
  ]}
]

function openRegionModal() {
  openRegion.value = ''
  regionOpen.value = true
}

function pickCountry(name) {
  emit('update:region',  name)
  regionOpen.value = false
}
</script>
<template>
  <footer>
    <div class="cols">
      <div v-for="c in cols" :key="c[0]">
        <b>{{ c[0] }}</b>
        <template v-for="l in c[1]" :key="l.t">
          <a v-if="l.href" :href="l.href" target="_blank" rel="noopener noreferrer">{{ l.t }}</a>
          <a v-else @click="l.action && l.action()">{{ l.t }}</a>
        </template>
      </div>
      <div class="mem">
        <b>H&amp;M Member ol ve %10 indirim kazan</b>
        <a class="mem-act" @click="emit('openLogin')">H&amp;M MEMBER OL</a>
        <a class="lnk mem-more" href="https://www2.hm.com/tr_tr/customer-service/h-m-club/h-m-club-terms-conditions.html" target="_blank" rel="noopener noreferrer">DAHA FAZLA BİLGİ</a>
      </div>
    </div>

    <div class="brand"><BaseLogo variant="footer" /></div>
    <p class="reg"><b>{{ props.region }}</b> <a class="lnk reg-chg" @click="openRegionModal">BÖLGEYİ DEĞİŞTİR</a></p>

    <div class="mid-row">
      <p class="cr">Bu sayfa, H&amp;M web sitesinin arayüzünü örnek alan bir öğrenci projesidir; gerçek H&amp;M sitesi değildir.</p>
      <div class="soc">
        <a :href="socials.instagram" target="_blank" rel="noopener noreferrer" title="Instagram" aria-label="Instagram"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".9" fill="currentColor" stroke="none" /></svg></a>
        <a :href="socials.tiktok" target="_blank" rel="noopener noreferrer" title="TikTok" aria-label="TikTok"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3v11a4 4 0 1 1-3-3.9" /><path d="M14 3c1.2 2.5 3.1 4 5.5 4.2" /></svg></a>
        <a :href="socials.spotify" target="_blank" rel="noopener noreferrer" title="Spotify" aria-label="Spotify"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9" /><path d="M8 10c2.7-.8 5.8-.5 8 .8" /><path d="M8.8 13c2.1-.6 4.6-.4 6.4.6" /><path d="M9.6 15.8c1.5-.4 3.4-.3 4.8.4" /></svg></a>
        <a :href="socials.youtube" target="_blank" rel="noopener noreferrer" title="YouTube" aria-label="YouTube"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="5.5" width="19" height="13" rx="3.5" /><path d="m10 9.5 5 2.5-5 2.5v-5z" fill="currentColor" stroke="none" /></svg></a>
        <a :href="socials.pinterest" target="_blank" rel="noopener noreferrer" title="Pinterest" aria-label="Pinterest"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9" /><path d="M10 19l1.5-6.5" /><path d="M9.5 13.5c-1-1.2-.8-3.8 1.2-4.8 2.2-1 4.8.2 4.8 2.6 0 2-1.4 3.5-3 3.5-.9 0-1.5-.6-1.3-1.4" /></svg></a>
        <a :href="socials.facebook" target="_blank" rel="noopener noreferrer" title="Facebook" aria-label="Facebook"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h3V1h-3a4 4 0 0 0-4 4v3H7v3h3v9h3v-9h3l1-3h-4V5a1 1 0 0 1 1-1z" /></svg></a>
      </div>
    </div>

    <b class="pay">Ödemeler</b>
    <div class="pays">
      <span class="pay-logo gift" title="H&amp;M Gift Card">
        <svg width="18" height="14" viewBox="0 0 24 18" fill="none" stroke="#111" stroke-width="1.6"><rect x="1.5" y="2.5" width="21" height="13" rx="1.8" /><path d="M1.5 7.5h21M8.5 2.5v13" /><path d="M8.5 7.5c-1.5-2.5-3.5-2.5-3.5-1s2 1 3.5 1zm0 0c1.5-2.5 3.5-2.5 3.5-1s-2 1-3.5 1z" /></svg>
        <span class="gift-txt">GIFT<br>CARD</span>
      </span>
      <span class="pay-logo" title="Visa">
        <svg width="38" height="14" viewBox="0 0 60 20" fill="none"><text x="2" y="16" font-family="Arial,sans-serif" font-weight="900" font-style="italic" font-size="18" fill="#1A1F71" letter-spacing="-0.5">VISA</text></svg>
      </span>
      <span class="pay-logo" title="Mastercard">
        <svg width="30" height="18" viewBox="0 0 36 22" fill="none"><circle cx="13" cy="11" r="8.5" fill="#EB001B" /><circle cx="23" cy="11" r="8.5" fill="#F79E1B" fill-opacity="0.9" /></svg>
      </span>
      <span class="pay-logo" title="Troy">
        <svg width="38" height="16" viewBox="0 0 58 22" fill="none"><text x="2" y="16" font-family="Arial,sans-serif" font-weight="800" font-size="16" fill="#002F5F" letter-spacing="-0.3">troy</text><path d="M40 8l7-2.5-3 7" stroke="#00A9CE" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /></svg>
      </span>
      <a class="lnk pay-all" @click="infoModal = 'pay'">View all payment options</a>
    </div>

    <!-- Bölge / Ülke Seçim Modalı (Sayfanın tam ortasında açılır) -->
    <div v-if="regionOpen" class="reg-bg" @click.self="regionOpen = false">
      <div class="reg-box" role="dialog" aria-modal="true" aria-label="Gönderi Yeri">
        <div class="reg-hd"><span>GÖNDERİ YERİ</span><button class="reg-x" @click="regionOpen = false" aria-label="Kapat">✕</button></div>
        <p class="reg-sub"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 7h12l-1 13H7L6 7z" /><path d="M9 7V5a3 3 0 0 1 6 0v2" /></svg> Online alışveriş yapılabilir</p>
        <div class="reg-list">
          <div v-for="r in REGIONS" :key="r.name" class="reg-grp">
            <button class="reg-btn" :class="{ open: openRegion === r.name }" @click="openRegion = openRegion === r.name ? '' : r.name">
              <span>{{ r.name }}</span><span>{{ openRegion === r.name ? '−' : '+' }}</span>
            </button>
            <div v-if="openRegion === r.name" class="reg-countries">
              <button v-for="c in r.countries" :key="c.name" class="reg-c" :class="{ active: c.name === props.region }" @click="pickCountry(c.name)">
                <span class="reg-cname">
                  <svg v-if="c.shop" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 7h12l-1 13H7L6 7z" /><path d="M9 7V5a3 3 0 0 1 6 0v2" /></svg>
                  <span v-else class="reg-sp"></span>
                  {{ c.name }}
                </span>
                <span>→</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Ödeme Seçenekleri / Çerez Ayarları Modalı -->
    <div v-if="infoModal" class="reg-bg" @click.self="infoModal = ''">
      <div class="info-box" role="dialog" aria-modal="true">
        <div class="reg-hd">
          <span>{{ infoModal === 'pay' ? 'ÖDEME SEÇENEKLERİ' : 'ÇEREZ AYARLARI' }}</span>
          <button class="reg-x" @click="infoModal = ''" aria-label="Kapat">✕</button>
        </div>
        <div v-if="infoModal === 'pay'" class="info-body">
          <p><b>Kredi ve Banka Kartları:</b> Visa, Mastercard ve Troy logolu tüm kartlar ile tek çekim veya 3/6 taksit imkânı.</p>
          <p><b>Havale / EFT (IBAN):</b> Sepet ödeme adımında kendi IBAN bilginizi girerek veya H&amp;M TR hesabına havale/EFT ile ödeme yapabilirsiniz.</p>
          <p><b>H&amp;M Hediye Kartı:</b> Mağazada ve online alışverişlerde geçerli hediye kartınızı ödeme adımında tanımlayabilirsiniz.</p>
          <p><b>Kapıda Ödeme:</b> Nakit veya kapıda kredi kartı seçeneğiyle teslimat anında ödeme.</p>
        </div>
        <div v-else class="info-body">
          <p><b>Zorunlu Çerezler:</b> Sepet, oturum ve güvenlik işlevleri için her zaman etkindir.</p>
          <label class="ck-row"><input type="checkbox" v-model="cookieAnalytics" /><span>Performans ve Analiz Çerezleri</span></label>
          <label class="ck-row"><input type="checkbox" v-model="cookieAds" /><span>Kişiselleştirilmiş Reklam Çerezleri</span></label>
          <button class="ck-save" @click="infoModal = ''">Tercihleri Kaydet</button>
        </div>
      </div>
    </div>
  </footer>
</template>
<style scoped>
footer{margin-top:64px;padding:48px 24px 36px;border-top:1px solid var(--line);background:var(--bg)}
.cols{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:32px}.cols b{display:block;margin-bottom:14px;font-size:12px;font-weight:700;line-height:1.4;letter-spacing:.3px}
.cols a{display:block;margin:8px 0;font-size:12px;line-height:1.45;cursor:pointer;text-decoration:none;color:var(--fg)}.cols a:hover{text-decoration:underline}
.mem-act{display:block;margin:12px 0;font-size:12px;letter-spacing:.3px;cursor:pointer}
.mem-more{display:inline-block;font-size:12px;margin-top:4px}
.brand{margin:48px 0 18px}
.reg{margin:0 0 26px;font-size:13px}.reg a{cursor:pointer}.reg-chg{margin-left:12px;font-size:12px;letter-spacing:.3px}
.mid-row{display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;margin-bottom:26px}
.cr{font-size:11px;color:var(--mut);margin:0}
.soc{display:flex;gap:16px;align-items:center}
.soc a{width:24px;height:24px;display:inline-flex;align-items:center;justify-content:center;color:var(--fg);text-decoration:none;cursor:pointer;transition:opacity .15s}.soc a:hover{opacity:.65}
.pay{display:block;font-size:12px;margin-bottom:12px}
.pays{display:flex;gap:16px;flex-wrap:wrap;align-items:center}
.pay-logo{display:inline-flex;align-items:center;gap:4px}
.gift-txt{font-size:8px;font-weight:700;line-height:1.05;letter-spacing:.2px;color:#111}
.pay-all{font-size:12px;margin-left:4px}
.reg-bg{position:fixed;inset:0;background:rgba(0,0,0,.45);display:grid;place-items:center;z-index:200;padding:20px}
.reg-box{background:var(--bg);color:var(--fg);width:min(400px,100%);max-height:86vh;display:flex;flex-direction:column;padding:26px 26px 22px;box-shadow:0 12px 40px rgba(0,0,0,.22)}
.reg-hd{display:flex;justify-content:space-between;align-items:center;font-size:13px;font-weight:400;letter-spacing:.5px;margin-bottom:18px}
.reg-x{background:none;border:none;font-size:15px;cursor:pointer;padding:4px;color:var(--fg)}
.reg-sub{display:flex;align-items:center;justify-content:center;gap:8px;font-size:12px;margin:0 0 20px}
.reg-list{overflow-y:auto;padding-right:8px}
.reg-btn{width:100%;display:flex;justify-content:space-between;align-items:center;padding:13px 0;background:none;border:none;font-size:12px;font-weight:400;text-align:left;cursor:pointer}
.reg-btn.open{font-weight:700}
.reg-countries{padding:2px 0 12px 2px}
.reg-c{width:100%;display:flex;justify-content:space-between;align-items:center;padding:8px 0;background:none;border:none;font-size:12px;cursor:pointer;text-align:left}
.reg-c.active{font-weight:700}
.reg-c:hover{opacity:.65}.reg-cname{display:flex;align-items:center;gap:10px}.reg-sp{width:13px;display:inline-block}
.info-box{background:var(--bg);color:var(--fg);width:min(440px,100%);max-height:84vh;overflow:auto;padding:24px;box-shadow:0 12px 40px rgba(0,0,0,.22)}
.info-body{font-size:13px;line-height:1.55}.info-body p{margin:0 0 12px}
.ck-row{display:flex;align-items:center;gap:8px;margin:10px 0;cursor:pointer}
.ck-save{margin-top:14px;height:38px;padding:0 18px;background:var(--fg);color:var(--bg);font-size:12px;text-transform:uppercase}
</style>
