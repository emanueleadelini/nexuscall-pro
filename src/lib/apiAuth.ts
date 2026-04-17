import crypto from 'crypto'
import { NextRequest } from 'next/server'
import { FirestoreClientRepository } from '@/infrastructure/firebase/firestoreClientRepository'
import { Client } from '@/domain/Client'

const clientRepo = new FirestoreClientRepository()

export async function verifyApiKey(req: NextRequest): Promise<Client | null> {
  const key = req.headers.get('X-NexusCall-Key')
  if (!key) return null
  const hash = crypto.createHash('sha256').update(key).digest('hex')
  return clientRepo.findByApiKeyHash(hash)
}
