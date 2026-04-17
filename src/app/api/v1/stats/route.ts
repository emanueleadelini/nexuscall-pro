import { NextRequest, NextResponse } from 'next/server'
import { verifyApiKey } from '@/lib/apiAuth'
import { FirestoreCallRepository } from '@/infrastructure/firebase/firestoreCallRepository'

export async function GET(req: NextRequest) {
  const client = await verifyApiKey(req)
  if (!client) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const callRepo = new FirestoreCallRepository()
  const calls = await callRepo.findByClientId(client.id, 1000)
  const oggiStr = new Date().toDateString()
  const oggi = calls.filter(c =>
    c.createdAt.toDateString() === oggiStr
  )

  return NextResponse.json({
    totale: calls.length,
    oggi: oggi.length,
    completate: calls.filter(c => c.esito === 'completata').length,
    perse: calls.filter(c => c.esito === 'persa').length,
    tassoSuccesso: calls.length > 0
      ? Math.round((calls.filter(c => c.esito === 'completata').length / calls.length) * 100)
      : 0,
    durataMedia: calls.reduce((a, c) => a + (c.durata || 0), 0) / (calls.length || 1),
  })
}
