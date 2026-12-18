<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import BaseImage from '../atoms/BaseImage.vue'
import PriceTag from '../atoms/PriceTag.vue'
import type { Product } from '~/types'
import { productImages, sizesOf, stockOf } from '~/utils/catalogHelpers'

const props = defineProps<{
  open: boolean
  region: string
  product?: Product | null
  colorIdx?: number
  selectedSize?: string
}>()

const emit = defineEmits<{
  (e: 'close'): void
}>()

interface StoreLocation {
  id: string
  name: string
  city: string
  countryKey: string
  address: string
  hours: string
  lat: number
  lng: number
  stockBias: number
}

interface RegionMapConfig {
  label: string
  bbox: string
  centerLat: number
  centerLng: number
}

const REGION_MAPS: Record<string, RegionMapConfig> = {
  türkiye: { label: 'Türkiye', bbox: '25.8,35.8,44.8,42.2', centerLat: 39.0, centerLng: 35.2 },
  germany: { label: 'Almanya', bbox: '5.8,47.2,15.0,55.0', centerLat: 51.1, centerLng: 10.4 },
  'united kingdom': { label: 'Birleşik Krallık', bbox: '-7.5,49.9,1.8,58.6', centerLat: 53.5, centerLng: -2.0 },
  france: { label: 'Fransa', bbox: '-4.8,42.3,8.2,51.1', centerLat: 46.6, centerLng: 2.2 },
  italy: { label: 'İtalya', bbox: '6.6,36.6,18.5,47.1', centerLat: 42.5, centerLng: 12.5 },
  spain: { label: 'İspanya', bbox: '-9.3,36.0,3.3,43.8', centerLat: 40.4, centerLng: -3.7 },
  sweden: { label: 'İsveç', bbox: '11.0,55.3,24.2,69.0', centerLat: 60.1, centerLng: 18.6 },
  'united states': { label: 'Amerika Birleşik Devletleri', bbox: '-124.8,24.5,-66.9,49.4', centerLat: 39.8, centerLng: -98.5 },
  japan: { label: 'Japonya', bbox: '129.5,31.0,145.8,45.5', centerLat: 36.2, centerLng: 138.2 }
}

const STORES: StoreLocation[] = [
  { id: 'tr-ist-1', name: 'H&M İstinyePark', city: 'İstanbul', countryKey: 'türkiye', address: 'Pınar Mah. Katar Cad. No:11 Sarıyer, İstanbul', hours: '10:00 - 22:00', lat: 41.1105, lng: 29.0329, stockBias: 2 },
  { id: 'tr-ist-2', name: 'H&M Zorlu Center', city: 'İstanbul', countryKey: 'türkiye', address: 'Levazım Mah. Koru Sok. No:2 Beşiktaş, İstanbul', hours: '10:00 - 22:00', lat: 41.0669, lng: 29.0169, stockBias: 2 },
  { id: 'tr-ist-3', name: 'H&M Bağdat Caddesi', city: 'İstanbul', countryKey: 'türkiye', address: 'Caddebostan Mah. Bağdat Cad. No:312 Kadıköy, İstanbul', hours: '10:00 - 21:00', lat: 40.9647, lng: 29.0694, stockBias: 1 },
  { id: 'tr-ank-1', name: 'H&M Ankamall', city: 'Ankara', countryKey: 'türkiye', address: 'Gazi Mah. Mevlana Bulv. No:2 Yenimahalle, Ankara', hours: '10:00 - 22:00', lat: 39.9511, lng: 32.8315, stockBias: 2 },
  { id: 'tr-izm-1', name: 'H&M İstinyePark İzmir', city: 'İzmir', countryKey: 'türkiye', address: 'Bahçelerarası Mah. Mithatpaşa Cad. Balçova, İzmir', hours: '10:00 - 22:00', lat: 38.3935, lng: 27.0528, stockBias: 1 },
  { id: 'tr-bur-1', name: 'H&M Korupark', city: 'Bursa', countryKey: 'türkiye', address: 'Emek Adnan Menderes Mah. Mudanya Yolu, Bursa', hours: '10:00 - 22:00', lat: 40.2564, lng: 28.9478, stockBias: 2 },
  { id: 'tr-ant-1', name: 'H&M TerraCity', city: 'Antalya', countryKey: 'türkiye', address: 'Fener Mah. Tekelioğlu Cad. No:55 Muratpaşa, Antalya', hours: '10:00 - 22:00', lat: 36.8529, lng: 30.7575, stockBias: 1 },
  { id: 'de-ber-1', name: 'H&M Alexanderplatz', city: 'Berlin', countryKey: 'germany', address: 'Alexanderplatz 6, 10178 Berlin, Germany', hours: '10:00 - 20:00', lat: 52.5219, lng: 13.4132, stockBias: 2 },
  { id: 'de-mun-1', name: 'H&M Kaufingerstraße', city: 'München', countryKey: 'germany', address: 'Kaufingerstraße 18, 80331 München, Germany', hours: '10:00 - 20:00', lat: 48.1376, lng: 11.5734, stockBias: 1 },
  { id: 'uk-lon-1', name: 'H&M Regent Street', city: 'London', countryKey: 'united kingdom', address: '174-176 Regent St, London W1B 5TJ, UK', hours: '09:30 - 21:00', lat: 51.5117, lng: -0.1404, stockBias: 2 },
  { id: 'fr-par-1', name: 'H&M Haussmann', city: 'Paris', countryKey: 'france', address: '54 Boulevard Haussmann, 75009 Paris, France', hours: '10:00 - 20:30', lat: 48.8738, lng: 2.3292, stockBias: 2 },
  { id: 'it-mil-1', name: 'H&M Piazza Duomo', city: 'Milano', countryKey: 'italy', address: 'Piazza del Duomo 25, 20121 Milano, Italy', hours: '10:00 - 21:00', lat: 45.4642, lng: 9.1900, stockBias: 2 },
  { id: 'es-mad-1', name: 'H&M Gran Vía', city: 'Madrid', countryKey: 'spain', address: 'Calle Gran Vía 32, 28013 Madrid, Spain', hours: '10:00 - 22:00', lat: 40.4203, lng: -3.7042, stockBias: 2 },
  { id: 'se-sto-1', name: 'H&M Drottninggatan', city: 'Stockholm', countryKey: 'sweden', address: 'Drottninggatan 56, 111 21 Stockholm, Sweden', hours: '10:00 - 20:00', lat: 59.3338, lng: 18.0616, stockBias: 2 },
  { id: 'us-nyc-1', name: 'H&M Fifth Avenue', city: 'New York', countryKey: 'united states', address: '589 Fifth Ave, New York, NY 10017, USA', hours: '10:00 - 21:00', lat: 40.7570, lng: -73.9781, stockBias: 2 },
  { id: 'jp-tok-1', name: 'H&M Shibuya', city: 'Tokyo', countryKey: 'japan', address: '33-6 Udagawacho, Shibuya City, Tokyo, Japan', hours: '10:00 - 21:00', lat: 35.6615, lng: 139.6987, stockBias: 2 }
]

const searchQuery = ref('')
const activeStoreId = ref('')
const activeSize = ref('')

const activeCountryKey = computed(() => {
  const reg = (props.region || 'Türkiye (TL)').toLocaleLowerCase('tr')
  for (const key of Object.keys(REGION_MAPS)) {
    if (reg.includes(key)) return key
  }
  return 'türkiye'
})

const regionStores = computed(() => {
  const matched = STORES.filter((s) => s.countryKey === activeCountryKey.value)
  return matched.length ? matched : STORES.filter((s) => s.countryKey === 'türkiye')
})

const filteredStores = computed(() => {
  const q = searchQuery.value.trim().toLocaleLowerCase('tr')
  if (!q) return regionStores.value
  const inRegion = regionStores.value.filter(
    (s) =>
      s.name.toLocaleLowerCase('tr').includes(q) ||
      s.city.toLocaleLowerCase('tr').includes(q) ||
      s.address.toLocaleLowerCase('tr').includes(q)
  )
  if (inRegion.length) return inRegion
  return STORES.filter(
    (s) =>
      s.name.toLocaleLowerCase('tr').includes(q) ||
      s.city.toLocaleLowerCase('tr').includes(q) ||
      s.address.toLocaleLowerCase('tr').includes(q)
  )
})

const selectedStore = computed(() =>
  filteredStores.value.find((s) => s.id === activeStoreId.value) || filteredStores.value[0] || null
)

const mapEmbedUrl = computed(() => {
  const store = selectedStore.value
  const q = searchQuery.value.trim()
  if (store && (q || activeStoreId.value)) {
    const dLat = 0.08
    const dLng = 0.12
    const bbox = `${(store.lng - dLng).toFixed(4)},${(store.lat - dLat).toFixed(4)},${(store.lng + dLng).toFixed(4)},${(store.lat + dLat).toFixed(4)}`
    return `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${store.lat},${store.lng}`
  }
  const cfg = REGION_MAPS[activeCountryKey.value] || REGION_MAPS.türkiye
  const marker = store ? `&marker=${store.lat},${store.lng}` : ''
  return `https://www.openstreetmap.org/export/embed.html?bbox=${cfg.bbox}&layer=mapnik${marker}`
})

const productThumb = computed(() => {
  if (!props.product) return ''
  return productImages(props.product, props.colorIdx || 0)[0] || ''
})

const productSizes = computed(() => (props.product ? sizesOf(props.product) : []))

watch(
  () => [props.open, props.region, props.product?.id, props.selectedSize],
  () => {
    searchQuery.value = ''
    activeStoreId.value = ''
    if (props.product) {
      activeSize.value = props.selectedSize || productSizes.value[0] || ''
    } else {
      activeSize.value = ''
    }
  },
  { immediate: true }
)

function storeStockLabel(store: StoreLocation): { text: string; tone: 'ok' | 'low' | 'out' } {
  if (!props.product) return { text: 'Mağaza açık', tone: 'ok' }
  const sz = activeSize.value || productSizes.value[0] || ''
  const baseStock = stockOf(props.product, sz)
  if (baseStock === 0) return { text: `${sz} bedeni tükendi`, tone: 'out' }
  const combined = (baseStock + store.stockBias + store.id.length) % 3
  if (combined === 0) return { text: `${sz} — Birkaç parça kaldı`, tone: 'low' }
  return { text: `${sz} — Stokta var`, tone: 'ok' }
}
</script>

<template>
  <div v-if="open" class="sl-bg" @click.self="emit('close')">
    <div class="sl-modal" role="dialog" aria-modal="true" aria-label="Mağazada Bulun">
      <header class="sl-hd">
        <div>
          <h2>MAĞAZADA BULUN</h2>
          <small>{{ REGION_MAPS[activeCountryKey]?.label || region }} · {{ filteredStores.length }} mağaza</small>
        </div>
        <button type="button" class="sl-x" aria-label="Kapat" @click="emit('close')">✕</button>
      </header>

      <div class="sl-body">
        <div class="sl-map-pane">
          <iframe
            :src="mapEmbedUrl"
            title="H&M Mağaza Haritası"
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
          />
          <div class="pin-bar">
            <button
              v-for="s in filteredStores"
              :key="s.id"
              type="button"
              class="pin-chip"
              :class="{ on: selectedStore?.id === s.id }"
              @click="activeStoreId = s.id"
            >
              📍 {{ s.city }} — {{ s.name.replace('H&M ', '') }}
            </button>
          </div>
        </div>

        <div class="sl-side">
          <div class="sl-warn">
            Stokta yalnızca birkaç parça kaldı; stok seviyesi tahmin niteliğindedir. Mağaza stokları gün içinde değişiklik gösterebilir.
          </div>

          <div v-if="product" class="sl-prod">
            <div class="sl-thumb"><BaseImage :src="productThumb" :alt="product.name" eager /></div>
            <div class="sl-pinfo">
              <div class="sl-pname">{{ product.name }}</div>
              <PriceTag :value="product.price" :old="product.old" />
              <div class="sl-meta">
                <span>Ürün No: {{ product.id }}</span>
                <span>Renk: {{ product.colors?.[colorIdx || 0]?.n || product.colors?.[0]?.n }}</span>
              </div>
              <div v-if="productSizes.length" class="sl-sizes">
                <button
                  v-for="sz in productSizes"
                  :key="sz"
                  type="button"
                  :class="{ on: activeSize === sz }"
                  @click="activeSize = sz"
                >
                  {{ sz }}
                </button>
              </div>
            </div>
          </div>

          <div class="sl-search">
            <input
              v-model="searchQuery"
              type="search"
              placeholder="Şehir, adres veya posta koduna göre ara"
            />
          </div>

          <div class="sl-list">
            <div
              v-for="s in filteredStores"
              :key="s.id"
              class="sl-item"
              :class="{ on: selectedStore?.id === s.id }"
              @click="activeStoreId = s.id"
            >
              <div class="sl-item-top">
                <b>{{ s.name }}</b>
                <span class="st" :class="storeStockLabel(s).tone">{{ storeStockLabel(s).text }}</span>
              </div>
              <p>{{ s.address }}</p>
              <small>Çalışma saatleri: {{ s.hours }}</small>
            </div>
            <p v-if="!filteredStores.length" class="sl-empty">Aramanızla eşleşen mağaza bulunamadı.</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.sl-bg { position: fixed; inset: 0; z-index: 210; background: rgba(0, 0, 0, 0.5); display: grid; place-items: center; padding: 20px; }
.sl-modal { width: min(1040px, 100%); height: min(86vh, 720px); background: var(--bg); color: var(--fg); display: flex; flex-direction: column; box-shadow: 0 16px 48px rgba(0, 0, 0, 0.24); }
.sl-hd { display: flex; justify-content: space-between; align-items: center; padding: 16px 22px; border-bottom: 1px solid var(--line); }
.sl-hd h2 { margin: 0; font-size: 14px; font-weight: 700; letter-spacing: 0.4px; }
.sl-hd small { font-size: 11px; color: var(--mut); }
.sl-x { font-size: 18px; padding: 4px 8px; }
.sl-body { flex: 1; min-height: 0; display: grid; grid-template-columns: 1.15fr 1fr; }
.sl-map-pane { position: relative; display: flex; flex-direction: column; border-right: 1px solid var(--line); background: var(--card); min-height: 280px; }
.sl-map-pane iframe { flex: 1; width: 100%; border: 0; }
.pin-bar { display: flex; flex-wrap: wrap; gap: 6px; padding: 10px 12px; background: var(--bg); border-top: 1px solid var(--line); max-height: 92px; overflow-y: auto; }
.pin-chip { font-size: 11px; padding: 4px 8px; border: 1px solid var(--line); background: var(--bg); color: var(--fg); }
.pin-chip.on { border-color: var(--fg); background: var(--fg); color: var(--bg); }
.sl-side { display: flex; flex-direction: column; padding: 16px 20px; gap: 14px; overflow-y: auto; }
.sl-warn { background: var(--card); border-left: 3px solid var(--fg); padding: 10px 12px; font-size: 11px; line-height: 1.45; }
.sl-prod { display: flex; gap: 12px; padding-bottom: 12px; border-bottom: 1px solid var(--line); }
.sl-thumb { width: 64px; height: 84px; background: var(--art); flex-shrink: 0; }
.sl-pinfo { flex: 1; min-width: 0; }
.sl-pname { font-size: 12px; font-weight: 700; text-transform: uppercase; margin-bottom: 4px; }
.sl-meta { display: flex; flex-wrap: wrap; gap: 10px; font-size: 11px; color: var(--mut); margin-top: 4px; }
.sl-sizes { display: flex; flex-wrap: wrap; gap: 4px; margin-top: 8px; }
.sl-sizes button { padding: 4px 8px; border: 1px solid var(--line); font-size: 11px; }
.sl-sizes button.on { border-color: var(--fg); background: var(--fg); color: var(--bg); }
.sl-search input { width: 100%; height: 40px; border: 1px solid #999; padding: 0 12px; font-size: 12px; background: var(--bg); }
.sl-list { display: flex; flex-direction: column; gap: 8px; }
.sl-item { padding: 12px; border: 1px solid var(--line); cursor: pointer; transition: border-color 0.15s; }
.sl-item.on, .sl-item:hover { border-color: var(--fg); background: var(--card); }
.sl-item-top { display: flex; justify-content: space-between; align-items: center; gap: 8px; font-size: 12px; margin-bottom: 4px; }
.sl-item p { margin: 0 0 4px; font-size: 11px; color: var(--mut); }
.sl-item small { font-size: 11px; color: var(--mut); }
.st { font-size: 11px; font-weight: 700; white-space: nowrap; }
.st.ok { color: #1b6e35; }
.st.low { color: #b45309; }
.st.out { color: var(--red); }
.sl-empty { font-size: 12px; color: var(--mut); }
@media (max-width: 820px) {
  .sl-modal { height: 92vh; }
  .sl-body { grid-template-columns: 1fr; }
  .sl-map-pane { border-right: 0; border-bottom: 1px solid var(--line); min-height: 220px; }
}
</style>
