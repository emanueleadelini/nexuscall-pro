export type Settore =
  | 'ristorante'
  | 'medico'
  | 'immobiliare'
  | 'estetica'
  | 'legale'
  | 'officina'
  | 'veterinario'
  | 'formazione'

export type TipoCampo = 'string' | 'date' | 'time' | 'number' | 'boolean' | 'enum'
export type Tono = 'formale' | 'cordiale' | 'professionale' | 'empatico'

export interface CampoRaccolta {
  id: string
  etichetta: string
  tipo: TipoCampo
  valori?: string[]
  obbligatorio: boolean
  domanda: string
}

export interface MessaggiDefault {
  benvenuto: string
  attesa: string
  conferma: string
  chiusura: string
  erroreTecnico: string
  fuoriOrario: string
  urgenza?: string
}

export interface SectorProfile {
  settore: Settore
  nome: string
  promptSistema: string
  campiDaRaccogliere: CampoRaccolta[]
  tono: Tono
  voiceIdDefault: string
  messaggiDefault: MessaggiDefault
  webhookSchema: Record<string, string>
  azioniSupportate: string[]
  paroleTrigger: {
    prenotazione: string[]
    cancellazione: string[]
    info: string[]
    urgenza?: string[]
  }
}
