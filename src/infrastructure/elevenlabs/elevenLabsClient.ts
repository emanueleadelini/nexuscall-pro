import { logger } from '@/lib/logger'

export async function synthesizeVoice(
  testo: string,
  voiceId: string
): Promise<Buffer> {
  const res = await fetch(
    `https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`,
    {
      method: 'POST',
      headers: {
        'xi-api-key': process.env.ELEVENLABS_API_KEY || '',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        text: testo,
        model_id: 'eleven_multilingual_v2',
        voice_settings: { stability: 0.5, similarity_boost: 0.75 },
      }),
      signal: AbortSignal.timeout(20000),
    }
  )
  if (!res.ok) throw new Error(`ElevenLabs error: ${res.status}`)
  const arrayBuf = await res.arrayBuffer()
  logger.call('elevenlabs', 'success', { bytes: arrayBuf.byteLength })
  return Buffer.from(arrayBuf)
}
