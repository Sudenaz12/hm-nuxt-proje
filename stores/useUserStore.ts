import { defineStore } from 'pinia'
import { ref, watch } from 'vue'
import type { Product, UserAccount } from '~/types'

const loadLS = <T>(k: string, d: T): T => {
  if (!import.meta.client) return d
  try {
    const v = localStorage.getItem('hm_' + k)
    return v ? (JSON.parse(v) as T) : d
  } catch {
    return d
  }
}

const saveLS = (k: string, v: unknown) => {
  if (!import.meta.client) return
  try {
    localStorage.setItem('hm_' + k, JSON.stringify(v))
  } catch {}
}

export const useUserStore = defineStore('user', () => {
  const user = ref<string>('')
  const users = ref<UserAccount[]>([])
  const favs = ref<number[]>([])
  const region = ref<string>('Türkiye (TL)')
  const newsletter = ref<string>('')
  const hydrated = ref(false)

  function hydrate() {
    if (!import.meta.client || hydrated.value) return
    user.value = loadLS('user', '')
    users.value = loadLS('users', [])
    favs.value = loadLS('favs', [])
    region.value = loadLS('region', 'Türkiye (TL)')
    newsletter.value = loadLS('newsletter', '')
    hydrated.value = true
  }

  watch(user, (v) => { if (hydrated.value) saveLS('user', v) })
  watch(users, (v) => { if (hydrated.value) saveLS('users', v) }, { deep: true })
  watch(favs, (v) => { if (hydrated.value) saveLS('favs', v) }, { deep: true })
  watch(region, (v) => { if (hydrated.value) saveLS('region', v) })
  watch(newsletter, (v) => { if (hydrated.value) saveLS('newsletter', v) })

  function isFavorite(id: number): boolean {
    return favs.value.includes(id)
  }

  function toggleFav(id: number) {
    const i = favs.value.indexOf(id)
    if (i < 0) favs.value.push(id)
    else favs.value.splice(i, 1)
  }

  function favListFor(products: Product[]): Product[] {
    return products.filter((p) => favs.value.includes(p.id))
  }

  function setUser(nameOrEmail: string) {
    user.value = nameOrEmail
  }

  function registerUser(account: UserAccount) {
    if (!users.value.some((u) => u.email === account.email)) {
      users.value.push(account)
    }
    user.value = account.name || account.email
  }

  function logout() {
    user.value = ''
  }

  function setRegion(r: string) {
    region.value = r
  }

  function setNewsletter(email: string) {
    newsletter.value = email
  }

  return {
    user,
    users,
    favs,
    region,
    newsletter,
    hydrate,
    isFavorite,
    toggleFav,
    favListFor,
    setUser,
    registerUser,
    logout,
    setRegion,
    setNewsletter
  }
})
