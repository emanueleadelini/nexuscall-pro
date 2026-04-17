import { ConversationState } from '@/domain/ConversationState'

export interface IConversationRepository {
  findByCallSid(callSid: string): Promise<ConversationState | null>
  save(state: ConversationState): Promise<void>
  delete(callSid: string): Promise<void>
}
