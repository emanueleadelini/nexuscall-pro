import { getDb, COLLECTIONS } from './config'
import { callMapper } from './mappers/call.mapper'
import { Call } from '@/domain/Call'
import { ICallRepository } from '@/repositories/ICallRepository'
import { Timestamp } from 'firebase-admin/firestore'

export class FirestoreCallRepository implements ICallRepository {
  private get col() {
    return getDb().collection(COLLECTIONS.CALLS)
  }

  async findById(id: string): Promise<Call | null> {
    const doc = await this.col.doc(id).get()
    if (!doc.exists) return null
    return callMapper.toDomain(doc)
  }

  async findByCallSid(callSid: string): Promise<Call | null> {
    const snap = await this.col.where('callSid', '==', callSid).limit(1).get()
    if (snap.empty) return null
    return callMapper.toDomain(snap.docs[0])
  }

  async findByClientId(clientId: string, limit = 50): Promise<Call[]> {
    const snap = await this.col
      .where('clientId', '==', clientId)
      .orderBy('createdAt', 'desc')
      .limit(limit)
      .get()
    return snap.docs.map(callMapper.toDomain)
  }

  async save(call: Call): Promise<void> {
    await this.col.doc(call.id).set(callMapper.toPersistence(call))
  }

  async update(id: string, partial: Partial<Call>): Promise<void> {
    await this.col.doc(id).update({
      ...partial,
      updatedAt: Timestamp.fromDate(new Date()),
    })
  }
}
