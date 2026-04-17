import { initializeApp, getApps, cert } from 'firebase-admin/app'
import { getFirestore } from 'firebase-admin/firestore'

let db: any

export const getDb = () => {
  if (db) return db
  
  if (!getApps().length && process.env.FIREBASE_PRIVATE_KEY) {
    initializeApp({
      credential: cert({
        projectId: process.env.FIREBASE_PROJECT_ID,
        clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
        privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
      }),
    })
  }
  
  db = getFirestore()
  return db
}

export const COLLECTIONS = {
  CALLS: 'calls',
  CLIENTS: 'clients',
  CONVERSATIONS: 'conversations',
  PHONE_NUMBERS: 'phoneNumbers',
} as const
