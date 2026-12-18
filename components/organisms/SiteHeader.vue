<script setup lang="ts">
import BaseLogo from '../atoms/BaseLogo.vue'
import NavTabs from '../molecules/NavTabs.vue'
import UtilityNav from '../molecules/UtilityNav.vue'
import type { DeptKey } from '~/types'
import { DEPTS } from '~/utils/catalogHelpers'

defineProps<{
  dept: DeptKey
  favCount: number
  cartCount: number
  user: string
}>()

const emit = defineEmits<{
  (e: 'goHome'): void
  (e: 'selectDept', d: DeptKey): void
  (e: 'hoverDept', d: DeptKey): void
  (e: 'openSearch'): void
  (e: 'openUser'): void
  (e: 'goFavs'): void
  (e: 'goCart'): void
}>()
</script>

<template>
  <div class="hw">
    <header class="h">
      <BaseLogo @click="emit('goHome')" />
      <NavTabs
        :items="DEPTS"
        :active="dept"
        @hover="(d: DeptKey) => emit('hoverDept', d)"
        @select="(d: DeptKey) => emit('selectDept', d)"
      />
      <span class="sp" />
      <UtilityNav
        :favs="favCount"
        :cart="cartCount"
        :user="user"
        @search="emit('openSearch')"
        @user="emit('openUser')"
        @favs="emit('goFavs')"
        @cart="emit('goCart')"
      />
    </header>
  </div>
</template>

<style scoped>
.hw { position: sticky; top: 0; z-index: 20; background: var(--bg); border-bottom: 1px solid var(--line); }
.h { display: flex; align-items: center; height: var(--hdr); padding: 0 24px; gap: 28px; }
.sp { flex: 1; }
@media (max-width: 760px) {
  .h { gap: 10px; padding: 0 14px; }
  .sp { display: none; }
  .h :deep(nav) { flex: 1; justify-content: center; }
}
</style>
