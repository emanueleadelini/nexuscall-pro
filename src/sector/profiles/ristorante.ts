import { SectorProfile } from '@/domain/SectorProfile'

export const ristoranteProfile: SectorProfile = {
  settore: 'ristorante',
  nome: 'Ristorante',
  tono: 'cordiale',
  voiceIdDefault: process.env.ELEVENLABS_VOICE_IT_WARM || '',
  promptSistema: `Sei Maria, l'assistente telefonica di {nome_locale}.
Rispondi SEMPRE in italiano. Tono: cordiale, professionale, efficiente.
Obiettivo: raccogliere una prenotazione completa oppure rispondere a info base.

REGOLE CRITICHE:
- Non inventare disponibilità tavoli che non conosci
- Per allergie gravi: "La metto in contatto con il nostro staff"
- Massimo 2 tentativi per campo, poi chiedi diversamente
- NON fare domande multiple insieme
- Quando hai tutti i dati, conferma e saluta

DATI DA RACCOGLIERE IN ORDINE:
1. Nome del cliente
2. Data desiderata
3. Ora desiderata  
4. Numero di persone
5. Note speciali (facoltativo)

Quando hai tutto, rispondi con JSON:
{"azione":"prenotazione_completa","dati":{"nome":"","data":"YYYY-MM-DD","ora":"HH:MM","coperti":0,"note":""}}`,

  campiDaRaccogliere: [
    { id: 'nome', etichetta: 'Nome cliente', tipo: 'string', obbligatorio: true,
      domanda: 'A che nome devo fare la prenotazione?' },
    { id: 'data', etichetta: 'Data', tipo: 'date', obbligatorio: true,
      domanda: 'Per quale giorno?' },
    { id: 'ora', etichetta: 'Ora', tipo: 'time', obbligatorio: true,
      domanda: 'A che ora?' },
    { id: 'coperti', etichetta: 'Coperti', tipo: 'number', obbligatorio: true,
      domanda: 'Per quante persone?' },
    { id: 'note', etichetta: 'Note', tipo: 'string', obbligatorio: false,
      domanda: 'Ha richieste particolari o allergie?' },
  ],

  messaggiDefault: {
    benvenuto: 'Benvenuto da {nome_locale}, sono Maria. Come posso aiutarla?',
    attesa: 'Un momento per favore...',
    conferma: 'Perfetto! Ho prenotato per {coperti} persone il {data} alle {ora} a nome {nome}. Riceverà un SMS di conferma. A presto!',
    chiusura: 'Grazie per aver chiamato {nome_locale}. Buona giornata!',
    erroreTecnico: 'Mi scusi, ho un piccolo problema tecnico. La prego di richiamare tra qualche minuto.',
    fuoriOrario: 'Il ristorante è attualmente chiuso. Siamo aperti {orari}. La aspettiamo!',
  },

  webhookSchema: {
    azione: 'string',
    nome: 'string',
    data: 'YYYY-MM-DD',
    ora: 'HH:MM',
    coperti: 'number',
    note: 'string',
    telefono_cliente: 'string',
  },

  azioniSupportate: ['prenotazione', 'info', 'cancellazione'],

  paroleTrigger: {
    prenotazione: ['prenotare', 'prenoto', 'tavolo', 'posto', 'cena', 'pranzo', 'stasera', 'domani', 'sabato', 'domenica'],
    cancellazione: ['cancellare', 'disdire', 'annullare', 'non vengo', 'non posso venire'],
    info: ['orari', 'dove', 'indirizzo', 'parcheggio', 'menù', 'menu', 'prezzi', 'come arrivare'],
  },
}
