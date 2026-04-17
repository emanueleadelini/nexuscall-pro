export type FaseConversazione =
  | 'benvenuto'
  | 'raccolta_dati'
  | 'conferma'
  | 'completata'
  | 'errore'

export interface MessaggioStoria {
  ruolo: 'utente' | 'assistente'
  testo: string
  timestamp: Date
}

export interface ConversationState {
  id: string
  clientId: string
  callSid: string
  turno: number
  fase: FaseConversazione
  campiRaccolti: Record<string, unknown>
  prossimoCampo?: string
  storia: MessaggioStoria[]
  createdAt: Date
  updatedAt: Date
}
