<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import SideDrawer from '../molecules/SideDrawer.vue'
import type { DeptKey, Product } from '~/types'

const props = defineProps<{
  modelValue: boolean
  product?: Product | null
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', v: boolean): void
}>()

const howToOpen = ref(false)
const activeFit = ref(0)
const activeRange = ref(0)

const isShoe = computed(() => props.product?.shape === 'shoe')
const dept = computed<DeptKey>(() => props.product?.d || 'kadin')

const categoryLabel = computed(() => {
  if (isShoe.value) return 'AYAKKABI'
  if (dept.value === 'erkek') return 'ERKEK'
  if (dept.value === 'cocuk') return 'ÇOCUK'
  if (dept.value === 'home') return 'HOME'
  return 'KADIN'
})

const fitTabs = computed<string[]>(() => {
  if (isShoe.value) return ['KADIN', 'ERKEK', 'ÇOCUK']
  if (dept.value === 'erkek') return ['NORMAL', 'SLİM / DAR', 'OVERSIZE']
  if (dept.value === 'cocuk') return ['BEBEK (0-24 AY)', 'ÇOCUK (2-8 YAŞ)', 'GENÇ (9-14 YAŞ)']
  if (dept.value === 'home') return ['NEVRESİM', 'KIRLENT', 'HAVLU & BANYO']
  return ['NORMAL', 'HAMİLE', 'MİNYON']
})

const rangeTabs = computed<string[]>(() => {
  if (isShoe.value) return ['35 - 38', '39 - 42', '43 - 45']
  if (dept.value === 'cocuk') return ['50 - 86', '92 - 128', '134 - 170']
  if (dept.value === 'home') return ['STANDART']
  return ['XXS - S', 'M - XL', 'XXL - 4XL']
})

watch(
  () => [props.modelValue, props.product?.id],
  () => {
    howToOpen.value = false
    activeFit.value = 0
    activeRange.value = 0
  }
)

interface SizeRow {
  size: string
  eur: string
  chest: string
  waist: string
  hip: string
}

const tableRows = computed<SizeRow[]>(() => {
  if (isShoe.value) {
    if (activeRange.value === 1) {
      return [
        { size: '39', eur: '39', chest: '24.6 cm', waist: 'Normal', hip: '5.5 / 6' },
        { size: '40', eur: '40', chest: '25.3 cm', waist: 'Normal', hip: '6.5' },
        { size: '41', eur: '41', chest: '26.0 cm', waist: 'Normal', hip: '7.5' },
        { size: '42', eur: '42', chest: '26.6 cm', waist: 'Normal', hip: '8' }
      ]
    }
    if (activeRange.value === 2) {
      return [
        { size: '43', eur: '43', chest: '27.3 cm', waist: 'Normal', hip: '9' },
        { size: '44', eur: '44', chest: '28.0 cm', waist: 'Normal', hip: '9.5' },
        { size: '45', eur: '45', chest: '28.6 cm', waist: 'Normal', hip: '10.5' }
      ]
    }
    return [
      { size: '35', eur: '35', chest: '22.0 cm', waist: 'Normal', hip: '2.5' },
      { size: '36', eur: '36', chest: '22.6 cm', waist: 'Normal', hip: '3.5' },
      { size: '37', eur: '37', chest: '23.3 cm', waist: 'Normal', hip: '4' },
      { size: '38', eur: '38', chest: '24.0 cm', waist: 'Normal', hip: '5' }
    ]
  }

  if (dept.value === 'cocuk') {
    if (activeRange.value === 1) {
      return [
        { size: '92', eur: '1.5-2 Yaş', chest: '53 cm', waist: '50 cm', hip: '55 cm' },
        { size: '98/104', eur: '2-4 Yaş', chest: '55-57 cm', waist: '52-53 cm', hip: '58-61 cm' },
        { size: '110/116', eur: '4-6 Yaş', chest: '58-60 cm', waist: '54-55 cm', hip: '63-66 cm' },
        { size: '122/128', eur: '6-8 Yaş', chest: '62-65 cm', waist: '56-58 cm', hip: '68-71 cm' }
      ]
    }
    if (activeRange.value === 2) {
      return [
        { size: '134/140', eur: '8-10 Yaş', chest: '67-70 cm', waist: '59-61 cm', hip: '74-77 cm' },
        { size: '146/152', eur: '10-12 Yaş', chest: '73-77 cm', waist: '63-65 cm', hip: '80-84 cm' },
        { size: '158/164', eur: '12-14 Yaş', chest: '80-84 cm', waist: '67-69 cm', hip: '87-91 cm' },
        { size: '170', eur: '14+ Yaş', chest: '86 cm', waist: '71 cm', hip: '93 cm' }
      ]
    }
    return [
      { size: '50', eur: '0-1 Ay', chest: '40 cm', waist: '40 cm', hip: '41 cm' },
      { size: '56', eur: '1-2 Ay', chest: '42 cm', waist: '42 cm', hip: '43 cm' },
      { size: '62', eur: '2-4 Ay', chest: '44 cm', waist: '44 cm', hip: '45 cm' },
      { size: '68', eur: '4-6 Ay', chest: '46 cm', waist: '45 cm', hip: '47 cm' },
      { size: '74/80', eur: '6-12 Ay', chest: '48-50 cm', waist: '46-48 cm', hip: '49-51 cm' }
    ]
  }

  if (dept.value === 'home') {
    return [
      { size: 'Kırlent', eur: '40x40 / 50x50 cm', chest: 'Kare', waist: 'Fermuarlı', hip: 'İç yastık hariç' },
      { size: 'Tek Kişilik', eur: '150x200 cm', chest: '1 Yastık Kılıfı', waist: '50x70 cm', hip: 'Pamuk / Keten' },
      { size: 'Çift Kişilik', eur: '200x220 cm', chest: '2 Yastık Kılıfı', waist: '50x70 cm', hip: 'Pamuk / Keten' },
      { size: 'El Havlusu', eur: '50x70 cm', chest: '500 gsm', waist: 'Askı halkalı', hip: 'Organik pamuk' }
    ]
  }

  const offset = activeFit.value === 2 && dept.value === 'kadin' ? -2 : 0
  if (activeRange.value === 1) {
    return [
      { size: 'M', eur: '38-40', chest: `${88 + offset}-${96 + offset} cm`, waist: `${72 + offset}-${80 + offset} cm`, hip: `${96 + offset}-${104 + offset} cm` },
      { size: 'L', eur: '42-44', chest: `${96 + offset}-${104 + offset} cm`, waist: `${80 + offset}-${88 + offset} cm`, hip: `${104 + offset}-${112 + offset} cm` },
      { size: 'XL', eur: '46-48', chest: `${104 + offset}-${114 + offset} cm`, waist: `${88 + offset}-${98 + offset} cm`, hip: `${112 + offset}-${122 + offset} cm` }
    ]
  }
  if (activeRange.value === 2) {
    return [
      { size: 'XXL', eur: '50-52', chest: '114-124 cm', waist: '98-108 cm', hip: '122-130 cm' },
      { size: '3XL', eur: '54-56', chest: '124-134 cm', waist: '108-118 cm', hip: '130-138 cm' },
      { size: '4XL', eur: '58-60', chest: '134-144 cm', waist: '118-128 cm', hip: '138-146 cm' }
    ]
  }
  return [
    { size: 'XXS', eur: '30-32', chest: `${72 + offset}-${76 + offset} cm`, waist: `${56 + offset}-${60 + offset} cm`, hip: `${80 + offset}-${84 + offset} cm` },
    { size: 'XS', eur: '32-34', chest: `${76 + offset}-${80 + offset} cm`, waist: `${60 + offset}-${64 + offset} cm`, hip: `${84 + offset}-${88 + offset} cm` },
    { size: 'S', eur: '36', chest: `${80 + offset}-${88 + offset} cm`, waist: `${64 + offset}-${72 + offset} cm`, hip: `${88 + offset}-${96 + offset} cm` }
  ]
})

const colHeaders = computed(() => {
  if (isShoe.value) return ['BEDEN', 'EUR', 'AYAK UZUNLUĞU', 'KALIP', 'UK']
  if (dept.value === 'home') return ['ÜRÜN', 'ÖLÇÜ', 'İÇERİK', 'DETAY', 'MATERYAL']
  return ['BEDEN', 'EUR', 'GÖĞÜS', 'BEL', 'ALT KALÇA']
})
</script>

<template>
  <SideDrawer
    :model-value="modelValue"
    :title="`BEDEN KILAVUZU - ${categoryLabel}`"
    wide
    @update:model-value="(v: boolean) => emit('update:modelValue', v)"
  >
    <div class="sg">
      <div class="acc">
        <button type="button" class="acc-btn" @click="howToOpen = !howToOpen">
          <span>NASIL ÖLÇÜLÜR</span>
          <span>{{ howToOpen ? '−' : '+' }}</span>
        </button>
        <div v-if="howToOpen" class="acc-body">
          <div class="diagram">
            <svg viewBox="0 0 180 220" width="130" height="160" aria-hidden="true">
              <circle cx="90" cy="24" r="14" fill="none" stroke="#111" stroke-width="1.5" />
              <path d="M62 46 Q90 38 118 46 L132 108 L116 112 L108 70 L108 130 L114 206 L94 206 L90 142 L86 206 L66 206 L72 130 L72 70 L64 112 L48 108 Z" fill="none" stroke="#111" stroke-width="1.5" />
              <line x1="65" y1="78" x2="115" y2="78" stroke="#c00" stroke-width="1.4" stroke-dasharray="3 2" />
              <line x1="70" y1="104" x2="110" y2="104" stroke="#c00" stroke-width="1.4" stroke-dasharray="3 2" />
              <line x1="67" y1="126" x2="113" y2="126" stroke="#c00" stroke-width="1.4" stroke-dasharray="3 2" />
              <line x1="124" y1="52" x2="136" y2="106" stroke="#c00" stroke-width="1.4" />
            </svg>
            <ul class="measure-list">
              <li><b>1. Göğüs:</b> Mezuranızı koltuk altından geçirerek göğsünüzün en geniş noktasından ölçün.</li>
              <li><b>2. Bel:</b> Doğal bel hattınızın en ince bölgesinden, mezurayı sıkmadan ölçün.</li>
              <li><b>3. Alt Kalça:</b> Ayaklarınız bitişik dururken kalçanızın en geniş kısmından yatay ölçün.</li>
              <li><b>4. Kol Uzunluğu:</b> Omuz başından bilek kemiğine kadar kol hafif bükülüyken ölçün.</li>
            </ul>
          </div>
        </div>
      </div>

      <div class="fit-tabs" role="tablist">
        <button
          v-for="(tab, idx) in fitTabs"
          :key="tab"
          type="button"
          class="fit-tab"
          :class="{ on: activeFit === idx }"
          @click="activeFit = idx"
        >
          {{ tab }}
        </button>
      </div>

      <div class="range-tabs">
        <button
          v-for="(rng, idx) in rangeTabs"
          :key="rng"
          type="button"
          class="rng-btn"
          :class="{ on: activeRange === idx }"
          @click="activeRange = idx"
        >
          {{ rng }}
        </button>
      </div>

      <div class="tbl-wrap">
        <table class="sg-tbl">
          <thead>
            <tr>
              <th v-for="h in colHeaders" :key="h">{{ h }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in tableRows" :key="row.size">
              <td><b>{{ row.size }}</b></td>
              <td>{{ row.eur }}</td>
              <td>{{ row.chest }}</td>
              <td>{{ row.waist }}</td>
              <td>{{ row.hip }}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p class="sg-note">
        Ölçüler vücut ölçüleridir (giysi ölçüsü değildir). İki beden arasında kaldıysanız daha rahat bir duruş için büyük bedeni tercih edebilirsiniz.
      </p>
    </div>
  </SideDrawer>
</template>

<style scoped>
.sg { display: flex; flex-direction: column; gap: 18px; }
.acc { border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); }
.acc-btn { width: 100%; display: flex; justify-content: space-between; align-items: center; padding: 14px 0; font-size: 12px; font-weight: 700; letter-spacing: 0.4px; text-transform: uppercase; }
.acc-body { padding-bottom: 16px; }
.diagram { display: flex; gap: 18px; align-items: center; flex-wrap: wrap; background: var(--card); padding: 14px; }
.measure-list { list-style: none; padding: 0; margin: 0; flex: 1; min-width: 220px; display: flex; flex-direction: column; gap: 8px; font-size: 12px; line-height: 1.45; }
.fit-tabs { display: flex; gap: 20px; border-bottom: 1px solid var(--line); }
.fit-tab { padding: 10px 2px; font-size: 12px; font-weight: 600; color: var(--mut); border-bottom: 2px solid transparent; letter-spacing: 0.4px; }
.fit-tab.on { color: var(--fg); font-weight: 700; border-color: var(--fg); }
.range-tabs { display: flex; flex-wrap: wrap; gap: 8px; }
.rng-btn { padding: 8px 14px; border: 1px solid var(--line); font-size: 11px; font-weight: 700; letter-spacing: 0.3px; background: var(--bg); color: var(--fg); }
.rng-btn.on { border-color: var(--fg); background: var(--fg); color: var(--bg); }
.tbl-wrap { overflow-x: auto; }
.sg-tbl { width: 100%; border-collapse: collapse; font-size: 12px; text-align: left; }
.sg-tbl th, .sg-tbl td { padding: 11px 10px; border-bottom: 1px solid var(--line); }
.sg-tbl th { font-size: 11px; font-weight: 700; color: var(--mut); letter-spacing: 0.3px; background: var(--card); }
.sg-note { margin: 0; font-size: 11px; color: var(--mut); line-height: 1.5; }
</style>
