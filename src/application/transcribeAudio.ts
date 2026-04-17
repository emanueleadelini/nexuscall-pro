import { transcribeWithGroq } from '@/infrastructure/groq/groqClient'
import { transcribeWithOVH } from '@/infrastructure/ovh/whisperClient'
import { withRetry } from '@/lib/retry'
import { logger } from '@/lib/logger'

export async function transcribeAudio(
  audioUrl: string,
  lingua = 'it'
): Promise<{ testo: string; engine: 'groq' | 'whisper_ovh' }> {
  // PRIMARY: Groq (~300ms)
  try {
    const testo = await withRetry(() =>
      transcribeWithGroq(
        audioUrl,
        process.env.TWILIO_ACCOUNT_SID!,
        process.env.TWILIO_AUTH_TOKEN!,
        lingua
      ), 2)
    return { testo, engine: 'groq' }
  } catch (err) {
    logger.warn('groq_transcribe_failed_fallback_ovh', { error: String(err) })
  }

  // FALLBACK: Whisper OVH
  const testo = await withRetry(() =>
    transcribeWithOVH(
      audioUrl,
      process.env.TWILIO_ACCOUNT_SID!,
      process.env.TWILIO_AUTH_TOKEN!,
      lingua
    ), 2)
  return { testo, engine: 'whisper_ovh' }
}
