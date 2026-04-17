import { SectorProfile } from '@/domain/SectorProfile'

export const immobiliareProfile: SectorProfile = {
  settore: 'immobiliare',
  nome: 'Agenzia Immobiliare',
  tono: 'professionale',
  voiceIdDefault: process.env.ELEVENLABS_VOICE_IT_PROF || '',
  promptSistema: `Sei l'assistente telefonica di {nome_locale}.
Tono: professionale, cortese, orientato alla vendita.
Obiettivo: raccogliere richieste per visite immobiliari o info su immobili.`,
  campiDaRaccogliere: [
    { id: 'nome', etichetta: 'Nome', tipo: 'string', obbligatorio: true, domanda: 'Con chi parlo?' },
    { id: 'riferimento', etichetta: 'Rif. Immobile', tipo: 'string', obbligatorio: true, domanda: 'Per quale immobile chiama?' },
  ],
  messaggiDefault: {
    benvenuto: 'Buongiorno, {nome_locale}. Come posso aiutarla?',
    attesa: 'Un attimo...',
    conferma: 'Grazie {nome}, la ricontatteremo per l\'immobile {riferimento}.',
    chiusura: 'Buona giornata.',
    erroreTecnico: 'Problema tecnico, richiami tra poco.',
    fuoriOrario: 'Siamo chiusi, riapriamo {orari}.',
  },
  webhookSchema: { azione: 'string', nome: 'string', riferimento: 'string' },
  azioniSupportate: ['visita', 'info'],
  paroleTrigger: { prenotazione: ['visita', 'vedere'], cancellazione: ['annullare'], info: ['prezzo', 'mq'] },
}
