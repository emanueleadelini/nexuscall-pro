import { SectorProfile } from '@/domain/SectorProfile'

export const formazioneProfile: SectorProfile = {
  settore: 'formazione',
  nome: 'Centro Formazione',
  tono: 'cordiale',
  voiceIdDefault: process.env.ELEVENLABS_VOICE_IT_WARM || '',
  promptSistema: `Sei l'assistente di {nome_locale}.
Tono: cordiale, informativo.
Obiettivo: fornire info su corsi o raccogliere iscrizioni.`,
  campiDaRaccogliere: [
    { id: 'corso', etichetta: 'Corso', tipo: 'string', obbligatorio: true, domanda: 'A quale corso è interessato?' },
    { id: 'email', etichetta: 'Email', tipo: 'string', obbligatorio: true, domanda: 'Mi lascia la sua email?' },
  ],
  messaggiDefault: {
    benvenuto: 'Buongiorno, {nome_locale}. In cosa posso aiutarla?',
    attesa: 'Un attimo...',
    conferma: 'Le ho inviato le info per {corso} alla mail {email}.',
    chiusura: 'Buona studio!',
    erroreTecnico: 'Errore, riprovi.',
    fuoriOrario: 'Uffici chiusi, riapriamo {orari}.',
  },
  webhookSchema: { azione: 'string', corso: 'string', email: 'string' },
  azioniSupportate: ['info_corso', 'iscrizione'],
  paroleTrigger: { prenotazione: ['iscrivermi', 'partecipare'], cancellazione: ['rinunciare'], info: ['costo', 'durata'] },
}
