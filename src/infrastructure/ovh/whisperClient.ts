import { logger } from '@/lib/logger'

export async function transcribeWithOVH(
  audioUrl: string,
  twilioSid: string,
  twilioToken: string,
  lingua = 'it'
): Promise<string> {
  const res = await fetch(`${process.env.OVH_SERVICE_URL}/transcribe`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Internal-Secret': process.env.OVH_SERVICE_SECRET || '',
    },
    body: JSON.stringify({ audio_url: audioUrl, lingua, twilio_sid: twilioSid, twilio_token: twilioToken }),
    signal: AbortSignal.timeout(30000),
  })
  if (!res.ok) throw new Error(`OVH Whisper error: ${res.status}`)
  const data = await res.json()
  logger.call('ovh_transcribe', 'success', { chars: data.testo?.length })
  return data.testo
}
