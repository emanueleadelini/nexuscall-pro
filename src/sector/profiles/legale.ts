import { SectorProfile } from '@/domain/SectorProfile'

export const legaleProfile: SectorProfile = {
  settore: 'legale',
  nome: 'Studio Legale',
  tono: 'formale',
  voiceIdDefault: process.env.ELEVENLABS_VOICE_IT_PROF || '',
  promptSistema: `Sei l'assistente dello studio legale {nome_locale}.
Tono: formale, riservato.
Obiettivo: raccogliere richieste di consulenza.`,
  campiDaRaccogliere: [
    { id: 'nome', etichetta: 'Nome', tipo: 'string', obbligatorio: true, domanda: 'Con chi ho il piacere di parlare?' },
    { id: 'motivo', etichetta: 'Motivo', tipo: 'string', obbligatorio: true, domanda: 'In merito a cosa chiama?' },
  ],
  messaggiDefault: {
    benvenuto: 'Studio Legale {nome_locale}, buongiorno. Come posso aiutarla?',
    attesa: 'Rimanga in attesa...',
    conferma: 'La ringrazio. L\'avvocato la richiamerà in merito a: {motivo}.',
    chiusura: 'Cordiali saluti.',
    erroreTecnico: 'Spiacenti, errore tecnico.',
    fuoriOrario: 'Studio chiuso, riapriamo {orari}.',
  },
  webhookSchema: { azione: 'string', nome: 'string', motivo: 'string' },
  azioniSupportate: ['consulenza', 'info'],
  paroleTrigger: { prenotazione: ['appuntamento', 'consulenza'], cancellazione: ['disdire'], info: ['dove siete'] },
}
