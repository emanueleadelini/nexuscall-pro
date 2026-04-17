import { Settore } from './SectorProfile'

export type PianoClient = 'basic' | 'pro' | 'business'

export interface Client {
  id: string
  nome: string
  nomeLocale: string
  email: string
  apiKeyHash: string
  webhookUrl?: string
  webhookSecret?: string
  piano: PianoClient
  settore: Settore
  numeriAssegnati: string[]
  promptPersonalizzato?: string
  voiceId?: string
  orariApertura?: Record<string, { apertura: string; chiusura: string } | null>
  attivo: boolean
  createdAt: Date
  updatedAt: Date
}
