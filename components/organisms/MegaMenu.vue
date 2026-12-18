<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import BaseImage from '../atoms/BaseImage.vue'
import type { BrowsePayload, DeptKey, MenuNode, MenuTabItem, Product } from '~/types'
import { MENUS, MENU_EXTRA, productImages } from '~/utils/catalogHelpers'

const props = defineProps<{
  open: boolean
  dept: DeptKey
  products: Product[]
}>()

const emit = defineEmits<{
  (e: 'close'): void
  (e: 'browse', payload: BrowsePayload): void
  (e: 'openProduct', id: number): void
  (e: 'openStoreLocator'): void
}>()

const cfg = computed(() => MENUS[props.dept])
const path = ref<MenuNode[]>([])
const cur = computed<MenuNode | undefined>(() => path.value[path.value.length - 1])
const items = computed<MenuNode[]>(() => (cur.value?.kids ? cur.value.kids : cfg.value.root))
const firstKidsIdx = computed(() => (!cur.value ? items.value.findIndex((n: MenuNode) => !n.heading && Boolean(n.kids)) : -1))

watch(
  () => [props.open, props.dept],
  () => {
    path.value = []
  }
)

const tab = (n: MenuNode): MenuTabItem => ({ t: n.t, f: n.kids ? n.all : n.f, x: n.x })

function promoImg(id: number): string {
  const p = props.products.find((x) => x.id === id)
  return p ? productImages(p, 0)[0] : ''
}

function leaf(n: MenuNode) {
  const par = cur.value
  const sib: MenuTabItem[] = par?.kids
    ? par.kids
        .filter((k: MenuNode) => !k.heading && !k.kids && !k.isAll && k.f !== undefined && (k.plain || (k.x && k.x.sub) || k.f === 'sort'))
        .map(tab)
    : []
  if (n.isAll && par) {
    emit('browse', {
      f: par.all,
      t: par.t,
      dept: par.dept,
      x: par.x,
      tabs: [{ t: 'Hepsi', f: par.all, x: par.x }, ...sib]
    })
    return
  }
  const top = !par && props.dept === 'home' ? cfg.value.root.filter((k: MenuNode) => !k.heading).map(tab) : null
  emit('browse', {
    f: n.f === '*' ? '*' : n.f,
    t: n.t,
    dept: n.dept,
    x: n.x,
    tabs: top || (sib.length ? sib : null)
  })
}

const pick = (n: MenuNode) => (n.kids ? path.value.push(n) : leaf(n))
</script>

<template>
  <div v-if="open" class="mega-bg" @click.self="emit('close')">
    <div class="mega">
      <div class="mega-col">
        <div v-if="cur" class="dh">
          <button aria-label="Geri" @click="path.pop()">←</button>
          <span>{{ cur.t }}</span>
          <i />
        </div>
        <div class="mega-links">
          <template v-for="(n, i) in items" :key="i">
            <div v-if="!cur && i === firstKidsIdx && i > 0" class="gap" />
            <h4 v-if="n.heading">{{ n.heading }}</h4>
            <a v-else :class="{ all: n.isAll }" @click="pick(n)">
              {{ n.t }}<sup v-if="n.isNew"> New</sup><span v-if="n.kids"> ›</span>
            </a>
          </template>
        </div>
        <div class="mega-extra">
          <template v-for="e in MENU_EXTRA" :key="e.t">
            <a
              v-if="e.t === 'MAĞAZA BUL'"
              class="ex"
              @click.prevent="emit('openStoreLocator')"
            >{{ e.t }}</a>
            <a
              v-else
              :href="e.href"
              target="_blank"
              rel="noopener noreferrer"
              class="ex"
            >{{ e.t }}</a>
          </template>
        </div>
      </div>
      <div v-if="!cur" class="mega-promos">
        <div v-for="m in cfg.promos" :key="m.id" class="pm" @click="emit('openProduct', m.id)">
          <div class="im"><BaseImage :src="promoImg(m.id)" /></div>
          <p>{{ m.t }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.mega-bg { position: fixed; left: 0; right: 0; bottom: 0; top: var(--hdr); z-index: 15; background: rgba(0, 0, 0, 0.36); display: flex; }
.mega { width: min(760px, 100%); height: calc(100vh - var(--hdr)); background: var(--bg); overflow: hidden; display: grid; grid-template-columns: 1fr 200px; gap: 32px; padding: 20px 36px; box-shadow: 4px 0 28px rgba(0, 0, 0, 0.14); }
.mega-col { display: flex; flex-direction: column; justify-content: space-between; height: 100%; min-height: 0; }
.mega-links { flex: 1; overflow-y: auto; scrollbar-width: none; -ms-overflow-style: none; padding-right: 8px; }
.mega-links::-webkit-scrollbar { display: none; }
.mega-links a { display: block; padding: 4px 0; font-size: 13px; line-height: 1.35; letter-spacing: 0.2px; text-transform: uppercase; cursor: pointer; text-decoration: none; color: var(--fg); }
.mega-links a:hover { text-decoration: underline; }
.mega-extra { flex-shrink: 0; padding-top: 14px; border-top: 1px solid var(--line); background: var(--bg); }
.mega-promos { overflow-y: auto; scrollbar-width: none; }
.mega-promos::-webkit-scrollbar { display: none; }
.ex { display: block; padding: 3.5px 0; font-size: 12px; line-height: 1.35; color: var(--fg); text-decoration: none; text-transform: uppercase; letter-spacing: 0.2px; cursor: pointer; }
.ex:hover { text-decoration: underline; }
.all { color: var(--mut) !important; }
.gap { height: 18px; }
h4 { margin: 18px 0 6px; text-transform: none; font-size: 13px; font-weight: 700; }
sup { font-size: 9px; font-weight: 700; color: var(--red); text-transform: none; margin-left: 3px; }
.dh { display: grid; grid-template-columns: 30px 1fr 30px; margin-bottom: 20px; font-size: 13px; font-weight: 700; text-transform: uppercase; text-align: center; }
.dh button { font-size: 18px; text-align: left; }
.pm { cursor: pointer; margin-bottom: 16px; }
.im { aspect-ratio: 4 / 5; background: var(--card); }
.pm p { margin: 6px 0 0; font-size: 11px; text-transform: uppercase; }
@media (max-width: 760px) {
  .mega { width: 100%; grid-template-columns: 1fr; padding: 20px; }
  .mega-promos { display: none; }
}
</style>
