import { computed } from 'vue'
import { useCatalogStore } from '~/stores/useCatalogStore'
import type { BrowsePayload, Category, DeptKey } from '~/types'
import { CATS, DEPTS, MENUS, deptName } from '~/utils/catalogHelpers'

interface RawMenuNode {
  t: string
  f?: string
  all?: string
  d?: DeptKey
  x?: Record<string, string>
  kids?: RawMenuNode[]
  heading?: boolean
}

function mapMenuNodes(nodes: RawMenuNode[], dept: DeptKey, parent?: string): Category[] {
  return nodes
    .filter((node) => !node.heading)
    .map((node) => {
      const filterKey = node.kids ? node.all : node.f
      return {
        key: filterKey || node.t,
        label: node.t,
        dept: node.d || dept,
        parent,
        filterKey,
        extra: node.x,
        subcategories: node.kids ? mapMenuNodes(node.kids, node.d || dept, node.t) : undefined
      }
    })
}

export function useCategories() {
  const catalogStore = useCatalogStore()

  const departments = DEPTS
  const currentDept = computed<DeptKey>(() => catalogStore.dept)
  const currentDeptLabel = computed<string>(() => deptName(catalogStore.dept))
  const currentCat = computed<string>(() => catalogStore.cat)
  const currentCatLabel = computed<string>(() => catalogStore.catLabel || CATS[catalogStore.cat] || '')
  const currentSub = computed<string>(() => catalogStore.sub)

  const menuConfig = computed(() => MENUS[catalogStore.dept])

  function getCategoriesForDept(dept: DeptKey): Category[] {
    const root = (MENUS[dept]?.root || []) as RawMenuNode[]
    return mapMenuNodes(root, dept)
  }

  function setDept(dept: DeptKey) {
    catalogStore.setDept(dept)
  }

  function browseCategory(payload: BrowsePayload) {
    catalogStore.browse(payload)
  }

  return {
    departments,
    currentDept,
    currentDeptLabel,
    currentCat,
    currentCatLabel,
    currentSub,
    menuConfig,
    getCategoriesForDept,
    setDept,
    browseCategory
  }
}
