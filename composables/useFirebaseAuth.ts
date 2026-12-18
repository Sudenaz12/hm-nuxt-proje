import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  type Auth,
  type User
} from 'firebase/auth'
import { computed, ref } from 'vue'

export function useFirebaseAuth() {
  const nuxtApp = useNuxtApp()
  const auth = (nuxtApp.$firebaseAuth as Auth | null | undefined) ?? null

  const currentUser = ref<User | null>(auth?.currentUser ?? null)
  const isAvailable = computed(() => Boolean(auth))

  if (import.meta.client && auth) {
    onAuthStateChanged(auth, (user) => {
      currentUser.value = user
    })
  }

  async function signIn(email: string, password: string): Promise<User | null> {
    if (!auth) return null
    const cred = await signInWithEmailAndPassword(auth, email, password)
    currentUser.value = cred.user
    return cred.user
  }

  async function signUp(email: string, password: string): Promise<User | null> {
    if (!auth) return null
    const cred = await createUserWithEmailAndPassword(auth, email, password)
    currentUser.value = cred.user
    return cred.user
  }

  async function resetPassword(email: string): Promise<boolean> {
    if (!auth) return false
    await sendPasswordResetEmail(auth, email)
    return true
  }

  async function logout(): Promise<void> {
    if (!auth) return
    await signOut(auth)
    currentUser.value = null
  }

  return {
    currentUser,
    isAvailable,
    signIn,
    signUp,
    resetPassword,
    logout
  }
}
