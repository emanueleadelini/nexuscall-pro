import { SectorProfile } from '@/domain/SectorProfile'

export const veterinarioProfile: SectorProfile = {
  settore: 'veterinario',
  nome: 'Clinica Veterinaria',
  tono: 'empatico',
  voiceIdDefault: process.env.ELEVENLABS_VOICE_IT_CORD || '',
  promptSistema: `Sei l'assistente della clinica {nome_locale}.
Tono: empatico, rassicurante.
Obiettivo: gestire emergenze o appuntamenti per animali.`,
  campiDaRaccogliere: [
    { id: 'animale', etichetta: 'Animale', tipo: 'string', obbligatorio: true, domanda: 'Che animale ha bisogno di cure?' },
    { id: 'sintomi', etichetta: 'Sintomi', tipo: 'string', obbligatorio: true, domanda: 'Cosa succede al suo piccolo amico?' },
  ],
  messaggiDefault: {
    benvenuto: 'Clinica {nome_locale}, buongiorno. Come sta il suo animale?',
    attesa: 'Aspetti...',
    conferma: 'Ho capito. Porti pure {animale} in clinica.',
    chiusura: 'A presto.',
    erroreTecnico: 'Errore, richiami subito.',
    fuoriOrario: 'Chiuso, emergenze al numero {orari}.',
  },
  webhookSchema: { azione: 'string', animale: 'string', sintomi: 'string' },
  azioniSupportate: ['visita', 'urgenza'],
  paroleTrigger: { prenotazione: ['vaccino', 'controllo'], cancellazione: ['annullare'], info: ['orari'] },
}
