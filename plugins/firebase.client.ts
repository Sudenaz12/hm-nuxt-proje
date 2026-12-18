import { initializeApp, getApps, type FirebaseApp } from 'firebase/app'
import { getAuth, type Auth } from 'firebase/auth'
import { getFirestore, type Firestore } from 'firebase/firestore'

export interface FirebaseProvided {
  firebaseApp: FirebaseApp | null
  firebaseAuth: Auth | null
  firestore: Firestore | null
}

function isPlaceholder(val: string): boolean {
  return !val || val.includes('your_') || val === '000000000000'
}

export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig().public

  const apiKey = String(config.firebaseApiKey || '')
  const authDomain = String(config.firebaseAuthDomain || '')
  const projectId = String(config.firebaseProjectId || '')

  if (isPlaceholder(apiKey) || isPlaceholder(authDomain) || isPlaceholder(projectId)) {
    console.info('[firebase] Yapılandırma anahtarları eksik veya örnek değerde; güvenli yerel fallback aktif.')
    return {
      provide: {
        firebaseApp: null as FirebaseApp | null,
        firebaseAuth: null as Auth | null,
        firestore: null as Firestore | null
      }
    }
  }

  try {
    const app = getApps().length
      ? getApps()[0]
      : initializeApp({
          apiKey,
          authDomain,
          projectId,
          storageBucket: String(config.firebaseStorageBucket || ''),
          messagingSenderId: String(config.firebaseMessagingSenderId || ''),
          appId: String(config.firebaseAppId || '')
        })

    const auth = getAuth(app)
    const db = getFirestore(app)

    return {
      provide: {
        firebaseApp: app,
        firebaseAuth: auth,
        firestore: db
      }
    }
  } catch (err) {
    console.warn('[firebase] Başlatılamadı, güvenli fallback aktif:', err)
    return {
      provide: {
        firebaseApp: null as FirebaseApp | null,
        firebaseAuth: null as Auth | null,
        firestore: null as Firestore | null
      }
    }
  }
})
