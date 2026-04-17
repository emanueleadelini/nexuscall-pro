export interface WebhookEvent {
  evento: 'chiamata_completata' | 'chiamata_persa' | 'chiamata_errore'
  callId: string
  clientId: string
  from: string
  esito: string
  azione?: string
  dati?: Record<string, unknown>
  trascrizione?: string
  durata?: number
  timestamp: string
}
