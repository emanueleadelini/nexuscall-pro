import { SectorProfile } from '@/domain/SectorProfile'

export const esteticaProfile: SectorProfile = {
  settore: 'estetica',
  nome: 'Centro Estetico',
  tono: 'cordiale',
  voiceIdDefault: process.env.ELEVENLABS_VOICE_IT_WARM || '',
  promptSistema: `Sei l'assistente di {nome_locale}.
Tono: cordiale, accogliente.
Obiettivo: fissare appuntamenti per trattamenti estetici.`,
  campiDaRaccogliere: [
    { id: 'nome', etichetta: 'Nome', tipo: 'string', obbligatorio: true, domanda: 'A che nome segno?' },
    { id: 'trattamento', etichetta: 'Trattamento', tipo: 'string', obbligatorio: true, domanda: 'Che trattamento desidera?' },
  ],
  messaggiDefault: {
    benvenuto: 'Benvenuta da {nome_locale}. Come posso aiutarti?',
    attesa: 'Arrivo subito...',
    conferma: 'Appuntameto segnato per {trattamento}. A presto!',
    chiusura: 'Ciao!',
    erroreTecnico: 'Errore, riprova più tardi.',
    fuoriOrario: 'Chiuso, riapriamo {orari}.',
  },
  webhookSchema: { azione: 'string', nome: 'string', trattamento: 'string' },
  azioniSupportate: ['appuntamento', 'info'],
  paroleTrigger: { prenotazione: ['appuntamento', 'unghie', 'massaggio'], cancellazione: ['disdire'], info: ['prezzi'] },
}
