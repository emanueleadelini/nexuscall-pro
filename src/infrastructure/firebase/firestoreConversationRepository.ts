import { getDb, COLLECTIONS } from './config'
import { ConversationState } from '@/domain/ConversationState'
import { IConversationRepository } from '@/repositories/IConversationRepository'
import { Timestamp } from 'firebase-admin/firestore'

export class FirestoreConversationRepository implements IConversationRepository {
  private get col() {
    return getDb().collection(COLLECTIONS.CONVERSATIONS)
  }

  async findByCallSid(callSid: string): Promise<ConversationState | null> {
    const snap = await this.col.where('callSid', '==', callSid).limit(1).get()
    if (snap.empty) return null
    const doc = snap.docs[0]
    const d = doc.data()
    return {
      id: doc.id,
      clientId: d.clientId,
      callSid: d.callSid,
      turno: d.turno,
      fase: d.fase,
      campiRaccolti: d.campiRaccolti,
      prossimoCampo: d.prossimoCampo,
      storia: d.storia.map((m: { ruolo: 'utente' | 'assistente'; testo: string; timestamp: Timestamp }) => ({
        ruolo: m.ruolo,
        testo: m.testo,
        timestamp: m.timestamp.toDate(),
      })),
      createdAt: (d.createdAt as Timestamp).toDate(),
      updatedAt: (d.updatedAt as Timestamp).toDate(),
    }
  }

  async save(state: ConversationState): Promise<void> {
    await this.col.doc(state.id).set({
      ...state,
      storia: state.storia.map(m => ({
        ...m,
        timestamp: Timestamp.fromDate(m.timestamp),
      })),
      createdAt: Timestamp.fromDate(state.createdAt),
      updatedAt: Timestamp.fromDate(state.updatedAt),
    })
  }

  async delete(callSid: string): Promise<void> {
    const snap = await this.col.where('callSid', '==', callSid).get()
    const batch = getDb().batch()
    snap.docs.forEach((doc: any) => batch.delete(doc.ref))
    await batch.commit()
  }
}
