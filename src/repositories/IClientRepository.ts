import { Client } from '@/domain/Client'

export interface IClientRepository {
  findById(id: string): Promise<Client | null>
  findByApiKeyHash(hash: string): Promise<Client | null>
  findByNumero(numero: string): Promise<Client | null>
  save(client: Client): Promise<void>
  update(id: string, partial: Partial<Client>): Promise<void>
  list(): Promise<Client[]>
}
