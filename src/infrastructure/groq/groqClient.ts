import Groq from 'groq-sdk'
import { logger } from '@/lib/logger'

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY })

export async function transcribeWithGroq(
  audioUrl: string,
  twilioSid: string,
  twilioToken: string,
  lingua = 'it'
): Promise<string> {
  const start = Date.now()
  const response = await fetch(audioUrl, {
    headers: {
      Authorization: `Basic ${Buffer.from(`${twilioSid}:${twilioToken}`).toString('base64')}`,
    },
  })
  if (!response.ok) throw new Error(`Audio download failed: ${response.status}`)

  const buffer = await response.arrayBuffer()
  const file = new File([buffer], 'audio.mp3', { type: 'audio/mpeg' })

  const result = await groq.audio.transcriptions.create({
    file,
    model: 'whisper-large-v3-turbo',
    language: lingua,
    response_format: 'text',
  }) as unknown as string

  logger.call('groq_transcribe', 'success', { ms: Date.now() - start, chars: result.length })
  return result
}
