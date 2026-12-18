<script setup lang="ts">
import { computed, watch } from 'vue'
import ListingTemplate from '~/components/templates/ListingTemplate.vue'
import PromoBanners from '~/components/organisms/PromoBanners.vue'
import PagedProductGrid from '~/components/organisms/PagedProductGrid.vue'
import CategoryTabs from '~/components/molecules/CategoryTabs.vue'
import FeaturedGrid from '~/components/organisms/FeaturedGrid.vue'
import { useCatalogStore } from '~/stores/useCatalogStore'
import { useUiStore } from '~/stores/useUiStore'
import { useFavorites } from '~/composables/useFavorites'
import { useProductFilters } from '~/composables/useProductFilters'
import type { BrowsePayload, DeptKey, Product } from '~/types'
import { MENUS, DEPTS } from '~/utils/catalogHelpers'
import { childCategoryTabs } from '~/utils/menuData'

interface DeptTabItem {
  t: string
  f: string
  x?: Record<string, string>
}

const props = defineProps<{
  forcedDept?: DeptKey
}>()

const route = useRoute()
const catalogStore = useCatalogStore()

const VALID_DEPTS: DeptKey[] = ['kadin', 'erkek', 'cocuk', 'home']
if (!props.forcedDept && route.params.dept !== undefined && !VALID_DEPTS.includes(String(route.params.dept) as DeptKey)) {
  throw createError({ statusCode: 404, statusMessage: 'Sayfa bulunamadı', fatal: true })
}

useSeoMeta({
  title: () => {
    const d = props.forcedDept || String(route.params.dept || 'kadin')
    const meta = DEPTS.find((x) => x.k === d)
    return meta ? `${meta.t} Koleksiyonu | H&M TR` : 'H&M Online Alışveriş | H&M TR'
  },
  description: 'H&M Türkiye sezon koleksiyonları, yeni gelenler ve fırsatlar.',
  ogTitle: () => {
    const d = props.forcedDept || String(route.params.dept || 'kadin')
    const meta = DEPTS.find((x) => x.k === d)
    return meta ? `${meta.t} | H&M TR` : 'H&M Türkiye'
  },
  ogDescription: 'H&M Türkiye online mağazası - Kadın, Erkek, Çocuk ve Home.'
})
const uiStore = useUiStore()
const { favoriteIds, toggleFavorite } = useFavorites()
const {
  filters,
  baseList,
  filteredProducts,
  visibleProducts,
  currentPage,
  totalPages,
  resetFilters,
  loadNext,
  goPage
} = useProductFilters()

const deptParam = computed<DeptKey>(() => {
  const raw = props.forcedDept || (route.params.dept as string) || 'kadin'
  return (['kadin', 'erkek', 'cocuk', 'home'].includes(raw) ? raw : 'kadin') as DeptKey
})

// Sayfa düzeyinde useFetch ile ürün verisi doğrulaması (SSR & SSG uyumlu)
const { data: deptProducts } = await useFetch<Product[]>(() => `/api/products?dept=${deptParam.value}`, {
  key: `dept-${deptParam.value}`
})

watch(
  [deptParam, () => route.query.cat, () => route.query.sub],
  ([d, qCat, qSub]) => {
    if (catalogStore.dept !== d) {
      catalogStore.setDept(d)
    }
    if (typeof qCat === 'string' && qCat) {
      catalogStore.cat = qCat
    } else if (!qCat) {
      catalogStore.cat = ''
      catalogStore.catLabel = ''
    }
    if (typeof qSub === 'string') {
      catalogStore.sub = qSub
    }
  },
  { immediate: true }
)

const cfg = computed(() => MENUS[catalogStore.dept])
const dname = computed(() => DEPTS.find((d) => d.k === catalogStore.dept)?.t || 'KADIN')
const up = (s: string) => s.toLocaleUpperCase('tr')

useHead({
  title: computed(() =>
    catalogStore.catLabel
      ? `${dname.value} ${catalogStore.catLabel} | H&M TR`
      : 'H&M Online Alışveriş - Moda, Ev & Giyim Markası | H&M TR'
  )
})

const featured = computed(() => {
  const seen = new Set<string>()
  const out: Product[] = []
  const source = deptProducts.value?.length ? deptProducts.value : catalogStore.products
  for (const p of source) {
    if (p.d !== catalogStore.dept || seen.has(p.type)) continue
    seen.add(p.type)
    out.push(p)
    if (out.length === 10) break
  }
  return out
})

const title = computed(() =>
  catalogStore.cat === 'yeni'
    ? dname.value + ' Yeni ürünler'
    : catalogStore.cat === 'sale'
      ? dname.value + ' Fırsatlar'
      : catalogStore.catLabel
        ? dname.value + ' ' + catalogStore.catLabel
        : dname.value
)

const tabs = computed(() =>
  ((catalogStore.tabs && catalogStore.tabs.length ? catalogStore.tabs : cfg.value.tabs) as DeptTabItem[]).map((t) => ({
    ...t,
    t: up(t.t)
  }))
)

const active = computed(() => {
  const cat = catalogStore.cat || '*'
  const t =
    tabs.value.find((t) => t.f === cat && JSON.stringify(t.x || {}) === JSON.stringify(catalogStore.x)) ||
    tabs.value.find((t) => t.f === cat)
  return t ? t.t : ''
})

function pick(label: string) {
  const t = tabs.value.find((x) => x.t === label)
  if (!t) return
  catalogStore.cat = t.f
  catalogStore.catLabel = t.t.toLocaleLowerCase('tr')
  catalogStore.x = t.x || {}
  const selectedNode = catalogStore.dept === 'home'
    ? cfg.value.root.find(
        (node: any) =>
          node.kids &&
          node.all === t.f &&
          node.t.toLocaleLowerCase('tr') === t.t.toLocaleLowerCase('tr')
      )
    : null
  if (selectedNode) {
    catalogStore.tabs = childCategoryTabs(selectedNode)
  } else if (catalogStore.tabs === null) {
    catalogStore.tabs = cfg.value.tabs
  }
  catalogStore.resetFilters()
}

function handleBrowse(payload: BrowsePayload) {
  catalogStore.browse(payload)
}

function openProduct(id: number, ci = 0) {
  catalogStore.colorIdx = ci
  navigateTo('/urun/' + id)
}

function openCampaign(slug: string, ageKey = '') {
  catalogStore.campAge = ageKey
  navigateTo('/kampanya/' + slug)
}

const DEPT_COPY: Record<DeptKey, { h: string; p: string }> = {
  kadin: {
    h: 'KADIN GİYİM',
    p: 'Günlük stilinizi yenilemek için kadın giyim seçkimizdeki en yeni parçaları keşfedin. Üstler, etekler ve trikoların yanı sıra rahat ev kıyafetleri ve temel basic modelleri bir arada bulabilirsiniz. Özel davetler için mini, midi ve uzun elbiseler; her kombine uyum sağlayan jean ve pantolonlarla gardırobunuzu tamamlayın.'
  },
  erkek: {
    h: 'ERKEK GİYİM',
    p: 'Gardırobunuzun ihtiyaç duyduğu modern parçaları erkek giyim koleksiyonumuzda bulabilirsiniz. Günlük tişört ve sweatshirt modellerinin yanı sıra şık gömlekler, triko kazaklar ve rahat ev giyim takımları her ortam için pratik seçenekler sunar.'
  },
  cocuk: {
    h: 'ÇOCUK GİYİM',
    p: 'Yenidoğandan 14 yaşa kadar kız ve erkek çocuk giyim seçkimizle her mevsim konforlu ve eğlenceli kombinler hazırlayın. Yumuşak pamuklu tişörtler, sweatshirt ve triko modellerinin yanı sıra dayanıklı pantolonlar, elbiseler ve dış giyim ürünleri sunuluyor.'
  },
  home: {
    h: 'EV DEKORASYON & TEKSTİL ÜRÜNLERİ',
    p: 'Yaşam alanlarınıza taze bir atmosfer katmak için ev dekorasyonu ve tekstil seçkimizi keşfedin. Nevresim takımları, dekoratif kırlent kılıfları, dokulu battaniyeler, kokulu mumlar ve seramik vazolarla evinizin her köşesinde kendi tarzınızı yansıtabilirsiniz.'
  }
}

const catHeading = computed(() => up(catalogStore.catLabel ? `${dname.value} ${catalogStore.catLabel}` : DEPT_COPY[catalogStore.dept].h))
const catParagraph = computed(() => {
  if (!catalogStore.cat) return DEPT_COPY[catalogStore.dept].p
  const catName = (catalogStore.catLabel || dname.value).toLocaleLowerCase('tr')
  const deptLower = dname.value.toLocaleLowerCase('tr')
  return `${deptLower.charAt(0).toUpperCase() + deptLower.slice(1)} ${catName} koleksiyonumuzla her mevsime ve tarza uygun seçenekleri keşfedin.`
})

const catTags = computed(() => {
  const catText = up(catalogStore.catLabel || dname.value)
  const deptText = up(dname.value)
  const seen = new Set<string>()
  const out: Array<{ label: string; type: 'color' | 'sub'; value: string }> = []
  for (const p of baseList.value) {
    for (const c of p.colors || []) {
      const colName = c.n.split('/')[0].trim()
      if (!seen.has(colName)) {
        seen.add(colName)
        out.push({ label: `${up(colName)} ${deptText} ${catText}`, type: 'color', value: c.n })
      }
      if (out.length >= 6) break
    }
    if (out.length >= 6) break
  }
  for (const p of baseList.value) {
    if (p.sub && !seen.has('sub:' + p.sub)) {
      seen.add('sub:' + p.sub)
      out.push({ label: up(p.sub), type: 'sub', value: p.sub })
    }
    if (out.length >= 8) break
  }
  return out
})

function applyTag(tag: { label: string; type: 'color' | 'sub'; value: string }) {
  if (tag.type === 'color') {
    filters.value.colors = filters.value.colors.includes(tag.value) ? [] : [tag.value]
  } else if (tag.type === 'sub') {
    catalogStore.sub = catalogStore.sub === tag.value ? '' : tag.value
  }
  if (import.meta.client) window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<template>
  <ListingTemplate :title="catalogStore.cat ? title : ''">
    <template v-if="!catalogStore.cat" #promo>
      <PromoBanners
        :dept="catalogStore.dept"
        :main="cfg.promos?.[0]"
        :hero="cfg.hero"
        :cols="cfg.cols"
        :products="catalogStore.products"
        :campaigns="catalogStore.campaigns"
        @open-product="(id: number) => openProduct(id, 0)"
        @browse="handleBrowse"
        @open-campaign="openCampaign"
      >
        <FeaturedGrid
          :products="featured"
          @more="handleBrowse({ f: 'yeni', t: 'Yeni ürünler', dept: catalogStore.dept })"
          @open-product="(id: number) => openProduct(id, 0)"
        />
      </PromoBanners>
    </template>

    <template #tabs>
      <CategoryTabs :tabs="tabs.map((t) => ({ t: t.t, f: t.t }))" :model-value="active" @update:model-value="pick" />
    </template>

    <template #bar>
      <span>{{ filteredProducts.length }} ürün</span>
      <button @click="uiStore.filter = true">FİLTRE ⚟</button>
    </template>

    <template #grid>
      <PagedProductGrid
        :products="visibleProducts"
        :favs="favoriteIds"
        :page="currentPage"
        :total-pages="totalPages"
        @load-next="loadNext()"
        @go-page="(n: number) => goPage(n)"
        @open-product="openProduct"
        @toggle-fav="toggleFavorite"
      />
      <p v-if="!filteredProducts.length" style="margin: 20px">
        Ürün bulunamadı. <a class="lnk" @click="resetFilters()">Filtreleri temizle</a>
      </p>
      <section class="seo-sec">
        <h2>{{ catHeading }}</h2>
        <p>{{ catParagraph }}</p>
        <div v-if="catTags.length" class="tag-row">
          <button
            v-for="t in catTags"
            :key="t.label"
            class="tag-btn"
            :class="{
              on:
                (t.type === 'color' && filters.colors.includes(t.value)) ||
                (t.type === 'sub' && catalogStore.sub === t.value)
            }"
            @click="applyTag(t)"
          >
            {{ t.label }}
          </button>
        </div>
        <div class="seo-bc">
          <NuxtLink class="lnk" to="/kadin">BAŞLANGIÇ SAYFASI</NuxtLink>
          <span> / </span>
          <NuxtLink v-if="catalogStore.cat" class="lnk" :to="'/' + catalogStore.dept">{{ up(dname) }}</NuxtLink>
          <b v-else>{{ up(dname) }}</b>
          <template v-if="catalogStore.cat">
            <span> / </span><b>{{ up(catalogStore.catLabel || title) }}</b>
          </template>
        </div>
      </section>
    </template>
  </ListingTemplate>
</template>

<style scoped>
.seo-sec { padding: 42px 24px 16px; max-width: 1280px; }
.seo-sec h2 { font-size: 12px; font-weight: 700; letter-spacing: 0.3px; margin: 0 0 14px; text-transform: uppercase; }
.seo-sec p { font-size: 12px; line-height: 1.65; color: var(--fg); margin: 0 0 22px; }
.tag-row { display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 32px; }
.tag-btn { border: 1px solid var(--fg); padding: 8px 14px; font-size: 11px; font-weight: 500; letter-spacing: 0.2px; text-transform: uppercase; background: var(--bg); color: var(--fg); }
.tag-btn:hover, .tag-btn.on { background: var(--fg); color: var(--bg); }
.seo-bc { font-size: 11px; letter-spacing: 0.3px; color: var(--mut); text-transform: uppercase; }
.seo-bc a { text-decoration: none; color: var(--mut); }
.seo-bc a:hover { text-decoration: underline; }
.seo-bc b { color: var(--fg); font-weight: 700; }
</style>
