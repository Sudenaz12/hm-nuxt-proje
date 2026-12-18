import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import type { BrowsePayload, Campaign, DeptKey, FilterState, Product } from '~/types'
import { sizesOf, stockOf } from '~/utils/catalogHelpers'
import { slug } from '~/utils/menuData'

export const PAGE_SIZE = 24

export const useCatalogStore = defineStore('catalog', () => {
  const products = ref<Product[]>([])
  const campaigns = ref<Record<string, Campaign>>({})
  const dept = ref<DeptKey>('kadin')
  const cat = ref<string>('')
  const x = ref<Record<string, string>>({})
  const tabs = ref<BrowsePayload['tabs']>(null)
  const top = ref<string>('')
  const catLabel = ref<string>('')
  const group = ref<string>('')
  const sub = ref<string>('')
  const campAge = ref<string>('')
  const colorIdx = ref<number>(0)
  const from = ref<number>(1)
  const to = ref<number>(1)

  const fl = ref<FilterState>({
    min: 0,
    max: 50000,
    sort: 'rec',
    colors: [],
    sizes: [],
    types: []
  })

  function setProducts(list: Product[]) {
    products.value = Array.isArray(list) ? list : []
    resetFilters()
  }

  function setCampaigns(data: Record<string, Campaign>) {
    campaigns.value = data || {}
  }

  const byId = (id: number): Product | undefined => products.value.find((p) => p.id === id)

  const bounds = computed(() => {
    const prices = products.value.filter((p) => p.d === dept.value).map((p) => p.price)
    if (!prices.length) return { lo: 0, hi: 10000 }
    return {
      lo: Math.floor(Math.min(...prices)),
      hi: Math.ceil(Math.max(...prices))
    }
  })

  function resetFilters() {
    const b = bounds.value
    fl.value = {
      min: b.lo,
      max: b.hi,
      sort: 'rec',
      colors: [],
      sizes: [],
      types: []
    }
    from.value = 1
    to.value = 1
  }

  function setDept(d: DeptKey) {
    dept.value = d
    cat.value = ''
    x.value = {}
    tabs.value = null
    top.value = ''
    catLabel.value = ''
    group.value = ''
    sub.value = ''
    resetFilters()
  }

  function browse(o: BrowsePayload) {
    if (o.dept) dept.value = o.dept
    cat.value = o.f || ''
    catLabel.value = o.t || ''
    x.value = o.x || {}
    tabs.value = o.tabs || null
    sub.value = o.sub || ''
    resetFilters()
  }

  const avail = (p: Product, s: string) => stockOf(p, s) > 0

  const catOk = (p: Product) => {
    const c = cat.value
    if (!c || c === '*' || c === 'yeni') return true
    if (c === 'sale') return Boolean(p.old)
    if (c === 'premium') return Boolean(p.premium)
    return c.split(',').includes(p.type) || slug(p.sub || '') === c
  }

  const baseList = computed(() =>
    products.value.filter(
      (p) =>
        p.d === dept.value &&
        catOk(p) &&
        (!sub.value || p.sub === sub.value) &&
        Object.entries(x.value).every(([k, v]) => !v || (p as unknown as Record<string, unknown>)[k] === v)
    )
  )

  const listing = computed(() => {
    const f = fl.value
    const a = baseList.value.filter(
      (p) =>
        p.price >= f.min &&
        p.price <= f.max &&
        (!f.types.length || f.types.includes(p.type)) &&
        (!f.colors.length || p.colors.some((c) => f.colors.includes(c.n))) &&
        (!f.sizes.length || f.sizes.some((s) => avail(p, s) && sizesOf(p).includes(s)))
    )
    if (f.sort === 'new' || (cat.value === 'yeni' && f.sort === 'rec')) a.sort((a1, a2) => a2.id - a1.id)
    if (f.sort === 'low') a.sort((a1, a2) => a1.price - a2.price)
    if (f.sort === 'high') a.sort((a1, a2) => a2.price - a1.price)
    return a
  })

  const totalPages = computed(() => Math.max(1, Math.ceil(listing.value.length / PAGE_SIZE)))

  const visible = computed(() =>
    listing.value.slice((from.value - 1) * PAGE_SIZE, to.value * PAGE_SIZE)
  )

  function loadNext() {
    if (to.value < totalPages.value) to.value++
  }

  function goPage(n: number) {
    const clamped = Math.max(1, Math.min(totalPages.value, n))
    from.value = clamped
    to.value = clamped
    if (import.meta.client) window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return {
    products,
    campaigns,
    dept,
    cat,
    x,
    tabs,
    top,
    catLabel,
    group,
    sub,
    campAge,
    colorIdx,
    from,
    to,
    fl,
    setProducts,
    setCampaigns,
    byId,
    bounds,
    resetFilters,
    setDept,
    browse,
    baseList,
    listing,
    totalPages,
    visible,
    loadNext,
    goPage
  }
})
