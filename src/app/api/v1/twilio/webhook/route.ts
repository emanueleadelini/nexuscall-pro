import { NextRequest, NextResponse } from 'next/server'
import { v4 as uuid } from 'uuid'
import { verifyTwilioSignature } from '@/lib/twilioAuth'
import { FirestoreClientRepository } from '@/infrastructure/firebase/firestoreClientRepository'
import { FirestoreCallRepository } from '@/infrastructure/firebase/firestoreCallRepository'
import { FirestoreConversationRepository } from '@/infrastructure/firebase/firestoreConversationRepository'
import { getSectorProfile, buildPrompt, getNextField } from '@/sector/SectorEngine'
import { transcribeAudio } from '@/application/transcribeAudio'
import { generateResponse } from '@/application/generateResponse'
// import { synthesizeVoice } from '@/infrastructure/elevenlabs/elevenLabsClient'
import { notifyClient } from '@/application/notifyClient'
import { buildGatherTwiml, buildFinalTwiml, buildErrorTwiml } from '@/infrastructure/twilio/twimlBuilder'
import { logger } from '@/lib/logger'
import { Call } from '@/domain/Call'
import { ConversationState } from '@/domain/ConversationState'

export async function POST(req: NextRequest) {
  const clientRepo = new FirestoreClientRepository()
  const callRepo = new FirestoreCallRepository()
  const convRepo = new FirestoreConversationRepository()

  try {
    const body = await req.text()
    const params = Object.fromEntries(new URLSearchParams(body))
    const signature = req.headers.get('X-Twilio-Signature') || ''
    const url = `${process.env.NEXT_PUBLIC_APP_URL}/api/v1/twilio/webhook`

    // Verifica firma Twilio
    if (!verifyTwilioSignature(signature, url, params)) {
      logger.warn('twilio_invalid_signature')
      return new NextResponse(buildErrorTwiml(), {
        headers: { 'Content-Type': 'text/xml' },
      })
    }

    const { CallSid, From, To, SpeechResult, RecordingUrl } = params
    logger.call(CallSid, 'webhook_received', { From, To, hasSpeech: !!SpeechResult })

    // Trova il client dal numero chiamato
    const client = await clientRepo.findByNumero(To)
    if (!client || !client.attivo) {
      logger.warn('client_not_found_or_inactive', { to: To })
      return new NextResponse(buildErrorTwiml(), {
        headers: { 'Content-Type': 'text/xml' },
      })
    }

    const profile = getSectorProfile(client.settore)
    const actionUrl = `${process.env.NEXT_PUBLIC_APP_URL}/api/v1/twilio/webhook`

    // PRIMA CHIAMATA — benvenuto
    if (!SpeechResult && !RecordingUrl) {
      const callId = uuid()
      // Crea record chiamata
      const call: Call = {
        id: callId, clientId: client.id, callSid: CallSid,
        from: From, to: To, settore: client.settore,
        turni: 0, esito: 'in_corso', webhookInviato: false,
        trascrizioneEngine: 'groq', llmEngine: 'qwen_ovh',
        createdAt: new Date(), updatedAt: new Date(),
      }
      await callRepo.save(call)

      // Crea stato conversazione
      const conv: ConversationState = {
        id: uuid(), clientId: client.id, callSid: CallSid,
        turno: 0, fase: 'benvenuto', campiRaccolti: {}, storia: [],
        createdAt: new Date(), updatedAt: new Date(),
      }
      await convRepo.save(conv)

      // Benvenuto con Twilio TTS (per ora, ElevenLabs richiede hosting audio)
      const benvenuto = profile.messaggiDefault.benvenuto
        .replace(/{nome_locale}/g, client.nomeLocale)
      
      return new NextResponse(`<?xml version="1.0" encoding="UTF-8"?>
<Response>
  <Say language="it-IT">${benvenuto}</Say>
  <Gather input="speech" action="${actionUrl}" method="POST" 
          language="it-IT" speechTimeout="auto" speechModel="phone_call">
    <Say language="it-IT">.</Say>
  </Gather>
</Response>`, {
        headers: { 'Content-Type': 'text/xml' },
      })
    }

    // TURNO CONVERSAZIONALE
    const conv = await convRepo.findByCallSid(CallSid)
    if (!conv) {
      return new NextResponse(buildErrorTwiml(), {
        headers: { 'Content-Type': 'text/xml' },
      })
    }

    const testoUtente = SpeechResult || ''

    // Trascrizione (se arriva RecordingUrl invece di SpeechResult)
    let testoFinale = testoUtente
    if (RecordingUrl && !SpeechResult) {
      const { testo } = await transcribeAudio(RecordingUrl)
      testoFinale = testo
    }

    // Aggiorna storia
    conv.storia.push({ ruolo: 'utente', testo: testoFinale, timestamp: new Date() })
    conv.turno++

    // Genera risposta AI
    const system = buildPrompt(profile, client.nomeLocale, conv.storia, conv.campiRaccolti)
    const { risposta } = await generateResponse(system, conv.storia)

    // Aggiorna stato
    conv.storia.push({ ruolo: 'assistente', testo: risposta, timestamp: new Date() })
    conv.prossimoCampo = getNextField(profile, conv.campiRaccolti)
    conv.updatedAt = new Date()
    await convRepo.save(conv)

    // Controlla se conversazione completata
    const isCompleta = risposta.includes('"azione"') && risposta.includes('_completa')

    if (isCompleta) {
      // Estrai dati e notifica client
      try {
        const jsonMatch = risposta.match(/\{[\s\S]*\}/)
        if (jsonMatch) {
          const datiEstratti = JSON.parse(jsonMatch[0])
          const call = await callRepo.findByCallSid(CallSid)
          if (call) {
            await callRepo.update(call.id, {
              esito: 'completata', datiEstratti, turni: conv.turno,
            })
            await notifyClient(client, {
              evento: 'chiamata_completata',
              callId: call.id, clientId: client.id,
              from: From, esito: 'completata',
              azione: datiEstratti.azione, dati: datiEstratti.dati,
              timestamp: new Date().toISOString(),
            })
          }
        }
      } catch (err) { 
        logger.error('json_extraction_failed', { error: String(err), risposta })
      }

      const chiusura = profile.messaggiDefault.conferma
        .replace(/{nome_locale}/g, client.nomeLocale)
      return new NextResponse(buildFinalTwiml(chiusura), {
        headers: { 'Content-Type': 'text/xml' },
      })
    }

    // Risposta standard (Say + Gather)
    return new NextResponse(`<?xml version="1.0" encoding="UTF-8"?>
<Response>
  <Say language="it-IT">${risposta.replace(/\{[\s\S]*\}/, '')}</Say>
  <Gather input="speech" action="${actionUrl}" method="POST" 
          language="it-IT" speechTimeout="auto" speechModel="phone_call">
    <Say language="it-IT">.</Say>
  </Gather>
</Response>`, {
      headers: { 'Content-Type': 'text/xml' },
    })

  } catch (err) {
    logger.error('twilio_webhook_unhandled', { error: String(err) })
    return new NextResponse(buildErrorTwiml(), {
      headers: { 'Content-Type': 'text/xml' },
    })
  }
}
