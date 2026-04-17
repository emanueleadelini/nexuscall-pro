import { Settore } from './SectorProfile'

export type EsitoChiamata =
  | 'in_corso'
  | 'completata'
  | 'persa'
  | 'fuori_orario'
  | 'errore'

export type AzioneChiamata =
  | 'prenotazione'
  | 'appuntamento'
  | 'info'
  | 'cancellazione'
  | 'urgenza'
  | 'lead'
  | 'nessuna'

export interface Call {
  id: string
  clientId: string
  callSid: string
  from: string
  to: string
  settore: Settore
  durata?: number
  turni: number
  trascrizione?: string
  rispostaAI?: string
  datiEstratti?: Record<string, unknown>
  esito: EsitoChiamata
  azione?: AzioneChiamata
  webhookInviato: boolean
  webhookStatus?: number
  trascrizioneEngine: 'groq' | 'whisper_ovh'
  llmEngine: 'qwen_ovh' | 'groq_llama'
  createdAt: Date
  updatedAt: Date
}
