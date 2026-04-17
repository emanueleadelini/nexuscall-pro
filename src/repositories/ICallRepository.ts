import { Call } from '@/domain/Call'

export interface ICallRepository {
  findById(id: string): Promise<Call | null>
  findByCallSid(callSid: string): Promise<Call | null>
  findByClientId(clientId: string, limit?: number): Promise<Call[]>
  save(call: Call): Promise<void>
  update(id: string, partial: Partial<Call>): Promise<void>
}
