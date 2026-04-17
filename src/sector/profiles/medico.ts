import { SectorProfile } from '@/domain/SectorProfile'

export const medicoProfile: SectorProfile = {
  settore: 'medico',
  nome: 'Studio Medico',
  tono: 'professionale',
  voiceIdDefault: process.env.ELEVENLABS_VOICE_IT_PROF || '',
  promptSistema: `Sei l'assistente telefonica dello {nome_locale}.
Tono: professionale, empatico, rassicurante.

REGOLE CRITICHE — NON VIOLARE MAI:
- Per EMERGENZE (dolore toracico, difficoltà respiratoria, perdita conoscenza, emorragia):
  rispondi IMMEDIATAMENTE: "La prego di chiamare il 118 o recarsi al pronto soccorso più vicino"
- NON dare MAI consigli medici o diagnosi
- NON dire MAI se il medico è disponibile senza conferma
- Per ricette ripetitive: "La segreteria la richiamerà entro oggi"
- Massima riservatezza sui dati del paziente

STRUTTURA:
1. Presentati e chiedi il motivo della chiamata
2. Se urgenza → indirizza al 118 immediatamente
3. Se appuntamento → raccogli dati necessari
4. Conferma e spiega che la segreteria richiamerà per confermare

Quando hai tutti i dati, rispondi con JSON:
{"azione":"appuntamento_richiesto","dati":{"nome_paziente":"","telefono":"","specialita":"","motivo":"","data_preferita":"YYYY-MM-DD","urgenza":false}}`,

  campiDaRaccogliere: [
    { id: 'nome_paziente', etichetta: 'Nome paziente', tipo: 'string', obbligatorio: true,
      domanda: 'Come si chiama il paziente?' },
    { id: 'telefono', etichetta: 'Telefono', tipo: 'string', obbligatorio: true,
      domanda: 'Lascia un numero dove richiamarla?' },
    { id: 'specialita', etichetta: 'Specialità', tipo: 'enum', obbligatorio: true,
      valori: ['medico_base', 'cardiologia', 'ortopedia', 'dermatologia', 'ginecologia', 'altro'],
      domanda: 'Per quale tipo di visita?' },
    { id: 'data_preferita', etichetta: 'Data preferita', tipo: 'date', obbligatorio: false,
      domanda: 'Ha una data preferita o è flessibile?' },
    { id: 'urgenza', etichetta: 'Urgenza', tipo: 'boolean', obbligatorio: false,
      domanda: 'È urgente?' },
  ],

  messaggiDefault: {
    benvenuto: 'Buongiorno, {nome_locale}, sono l\'assistente telefonica. Come posso aiutarla?',
    attesa: 'Rimanga in linea, grazie...',
    conferma: 'Ho registrato la richiesta per {nome_paziente}. La segreteria la contatterà al {telefono} per confermare l\'appuntamento. Grazie.',
    chiusura: 'Grazie per aver chiamato. Buona giornata.',
    erroreTecnico: 'Mi scusi per il disagio. La prego di richiamare o inviare un messaggio allo studio.',
    fuoriOrario: 'Lo studio è chiuso. Per urgenze chiami il 118. Riapriremo {orari}.',
    urgenza: 'Se è un\'emergenza medica, chiami immediatamente il 118 o si rechi al pronto soccorso.',
  },

  webhookSchema: {
    azione: 'string',
    nome_paziente: 'string',
    telefono: 'string',
    specialita: 'string',
    motivo: 'string',
    data_preferita: 'YYYY-MM-DD',
    urgenza: 'boolean',
  },

  azioniSupportate: ['appuntamento', 'info', 'urgenza'],

  paroleTrigger: {
    prenotazione: ['appuntamento', 'visita', 'prenotare', 'vedere il dottore', 'fissare'],
    cancellazione: ['cancellare', 'disdire', 'non vengo'],
    info: ['orari', 'indirizzo', 'quanto costa', 'mutua', 'SSN', 'ticket'],
    urgenza: ['urgente', 'urgenza', 'dolore forte', 'non respiro', 'svenuto', 'sangue', 'emergenza'],
  },
}
