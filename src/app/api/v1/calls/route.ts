import { NextRequest, NextResponse } from 'next/server'
import { verifyApiKey } from '@/lib/apiAuth'
import { FirestoreCallRepository } from '@/infrastructure/firebase/firestoreCallRepository'

export async function GET(req: NextRequest) {
  const client = await verifyApiKey(req)
  if (!client) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const callRepo = new FirestoreCallRepository()
  const calls = await callRepo.findByClientId(client.id, 100)
  return NextResponse.json({ calls, total: calls.length })
}
