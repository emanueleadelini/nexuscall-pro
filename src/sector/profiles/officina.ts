import { SectorProfile } from '@/domain/SectorProfile'

export const officinaProfile: SectorProfile = {
  settore: 'officina',
  nome: 'Officina Meccanica',
  tono: 'professionale',
  voiceIdDefault: process.env.ELEVENLABS_VOICE_IT_PROF || '',
  promptSistema: `Sei l'assistente di {nome_locale}.
Tono: professionale, pratico.
Obiettivo: prenotare riparazioni o tagliandi.`,
  campiDaRaccogliere: [
    { id: 'targa', etichetta: 'Targa', tipo: 'string', obbligatorio: true, domanda: 'Mi può dire la targa del veicolo?' },
    { id: 'problema', etichetta: 'Problema', tipo: 'string', obbligatorio: true, domanda: 'Che problema riscontra?' },
  ],
  messaggiDefault: {
    benvenuto: 'Officina {nome_locale}, buongiorno. Mi dica pure.',
    attesa: 'Un momento...',
    conferma: 'Ricevuto. La richiamiamo per la vettura {targa}.',
    chiusura: 'Arrivederci.',
    erroreTecnico: 'Errore sistema, richiami.',
    fuoriOrario: 'Chiuso, aperti {orari}.',
  },
  webhookSchema: { azione: 'string', targa: 'string', problema: 'string' },
  azioniSupportate: ['riparazione', 'tagliando'],
  paroleTrigger: { prenotazione: ['tagliando', 'freni', 'rumore'], cancellazione: ['spostare'], info: ['costo'] },
}
