import { Client } from '@/domain/Client'
import { DocumentSnapshot, Timestamp } from 'firebase-admin/firestore'

export const clientMapper = {
  toDomain(doc: DocumentSnapshot): Client {
    const d = doc.data()!
    return {
      id: doc.id,
      nome: d.nome,
      nomeLocale: d.nomeLocale,
      email: d.email,
      apiKeyHash: d.apiKeyHash,
      webhookUrl: d.webhookUrl,
      webhookSecret: d.webhookSecret,
      piano: d.piano,
      settore: d.settore,
      numeriAssegnati: d.numeriAssegnati || [],
      promptPersonalizzato: d.promptPersonalizzato,
      voiceId: d.voiceId,
      orariApertura: d.orariApertura,
      attivo: d.attivo,
      createdAt: (d.createdAt as Timestamp).toDate(),
      updatedAt: (d.updatedAt as Timestamp).toDate(),
    }
  },
  toPersistence(client: Client) {
    return {
      ...client,
      createdAt: Timestamp.fromDate(client.createdAt),
      updatedAt: Timestamp.fromDate(client.updatedAt),
    }
  },
}
