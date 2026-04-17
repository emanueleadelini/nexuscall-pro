import { Call } from '@/domain/Call'
import { DocumentSnapshot, Timestamp } from 'firebase-admin/firestore'

export const callMapper = {
  toDomain(doc: DocumentSnapshot): Call {
    const d = doc.data()!
    return {
      id: doc.id,
      clientId: d.clientId,
      callSid: d.callSid,
      from: d.from,
      to: d.to,
      settore: d.settore,
      durata: d.durata,
      turni: d.turni || 0,
      trascrizione: d.trascrizione,
      rispostaAI: d.rispostaAI,
      datiEstratti: d.datiEstratti,
      esito: d.esito,
      azione: d.azione,
      webhookInviato: d.webhookInviato || false,
      webhookStatus: d.webhookStatus,
      trascrizioneEngine: d.trascrizioneEngine || 'groq',
      llmEngine: d.llmEngine || 'qwen_ovh',
      createdAt: (d.createdAt as Timestamp).toDate(),
      updatedAt: (d.updatedAt as Timestamp).toDate(),
    }
  },
  toPersistence(call: Call) {
    return {
      ...call,
      createdAt: Timestamp.fromDate(call.createdAt),
      updatedAt: Timestamp.fromDate(call.updatedAt),
    }
  },
}
