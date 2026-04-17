import { getDb, COLLECTIONS } from './config'
import { clientMapper } from './mappers/client.mapper'
import { Client } from '@/domain/Client'
import { IClientRepository } from '@/repositories/IClientRepository'
import { Timestamp } from 'firebase-admin/firestore'

export class FirestoreClientRepository implements IClientRepository {
  private get col() {
    return getDb().collection(COLLECTIONS.CLIENTS)
  }

  async findById(id: string): Promise<Client | null> {
    const doc = await this.col.doc(id).get()
    if (!doc.exists) return null
    return clientMapper.toDomain(doc)
  }

  async findByApiKeyHash(hash: string): Promise<Client | null> {
    const snap = await this.col.where('apiKeyHash', '==', hash).limit(1).get()
    if (snap.empty) return null
    return clientMapper.toDomain(snap.docs[0])
  }

  async findByNumero(numero: string): Promise<Client | null> {
    const snap = await this.col.where('numeriAssegnati', 'array-contains', numero).limit(1).get()
    if (snap.empty) return null
    return clientMapper.toDomain(snap.docs[0])
  }

  async save(client: Client): Promise<void> {
    await this.col.doc(client.id).set(clientMapper.toPersistence(client))
  }

  async update(id: string, partial: Partial<Client>): Promise<void> {
    await this.col.doc(id).update({
      ...partial,
      updatedAt: Timestamp.fromDate(new Date()),
    })
  }

  async list(): Promise<Client[]> {
    const snap = await this.col.get()
    return snap.docs.map(clientMapper.toDomain)
  }
}
