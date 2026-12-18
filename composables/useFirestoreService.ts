import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  query,
  setDoc,
  where,
  type Firestore
} from 'firebase/firestore'
import { computed } from 'vue'
import type { Address, CartItem, FavoriteItem, Order } from '~/types'

export type FirestoreCollectionName = 'users' | 'carts' | 'favorites' | 'addresses' | 'orders' | 'reviews'

export interface FirestoreUserProfile {
  email: string
  name: string
  region?: string
  updatedAt: string
}

export interface FirestoreReview {
  id?: string
  userId: string
  productId: number
  rating: number
  comment: string
  createdAt: string
}

export function useFirestoreService() {
  const nuxtApp = useNuxtApp()
  const db = (nuxtApp.$firestore as Firestore | null | undefined) ?? null

  const isAvailable = computed(() => Boolean(db))

  async function getUserProfile(userId: string): Promise<FirestoreUserProfile | null> {
    if (!db) return null
    const snap = await getDoc(doc(db, 'users', userId))
    return snap.exists() ? (snap.data() as FirestoreUserProfile) : null
  }

  async function saveUserProfile(userId: string, profile: FirestoreUserProfile): Promise<boolean> {
    if (!db) return false
    await setDoc(doc(db, 'users', userId), profile, { merge: true })
    return true
  }

  async function getUserCart(userId: string): Promise<CartItem[]> {
    if (!db) return []
    const snap = await getDoc(doc(db, 'carts', userId))
    if (!snap.exists()) return []
    const data = snap.data() as { items?: CartItem[] }
    return data.items || []
  }

  async function saveUserCart(userId: string, items: CartItem[]): Promise<boolean> {
    if (!db) return false
    await setDoc(doc(db, 'carts', userId), { items, updatedAt: new Date().toISOString() }, { merge: true })
    return true
  }

  async function getUserFavorites(userId: string): Promise<FavoriteItem[]> {
    if (!db) return []
    const snap = await getDoc(doc(db, 'favorites', userId))
    if (!snap.exists()) return []
    const data = snap.data() as { items?: FavoriteItem[] }
    return data.items || []
  }

  async function saveUserFavorites(userId: string, items: FavoriteItem[]): Promise<boolean> {
    if (!db) return false
    await setDoc(doc(db, 'favorites', userId), { items, updatedAt: new Date().toISOString() }, { merge: true })
    return true
  }

  async function listAddresses(userId: string): Promise<Array<Address & { docId: string }>> {
    if (!db) return []
    const q = query(collection(db, 'addresses'), where('userId', '==', userId))
    const snaps = await getDocs(q)
    return snaps.docs.map((d) => ({ ...(d.data() as Address), docId: d.id }))
  }

  async function createAddress(userId: string, addr: Address): Promise<string | null> {
    if (!db) return null
    const ref = await addDoc(collection(db, 'addresses'), { ...addr, userId })
    return ref.id
  }

  async function deleteAddress(docId: string): Promise<boolean> {
    if (!db) return false
    await deleteDoc(doc(db, 'addresses', docId))
    return true
  }

  async function listOrders(userId: string): Promise<Order[]> {
    if (!db) return []
    const q = query(collection(db, 'orders'), where('userId', '==', userId))
    const snaps = await getDocs(q)
    return snaps.docs.map((d) => d.data() as Order)
  }

  async function createOrder(userId: string, order: Order): Promise<string | null> {
    if (!db) return null
    const ref = await addDoc(collection(db, 'orders'), { ...order, userId })
    return ref.id
  }

  async function listProductReviews(productId: number): Promise<FirestoreReview[]> {
    if (!db) return []
    const q = query(collection(db, 'reviews'), where('productId', '==', productId))
    const snaps = await getDocs(q)
    return snaps.docs.map((d) => ({ ...(d.data() as FirestoreReview), id: d.id }))
  }

  async function createReview(review: Omit<FirestoreReview, 'id'>): Promise<string | null> {
    if (!db) return null
    const ref = await addDoc(collection(db, 'reviews'), review)
    return ref.id
  }

  return {
    isAvailable,
    getUserProfile,
    saveUserProfile,
    getUserCart,
    saveUserCart,
    getUserFavorites,
    saveUserFavorites,
    listAddresses,
    createAddress,
    deleteAddress,
    listOrders,
    createOrder,
    listProductReviews,
    createReview
  }
}
