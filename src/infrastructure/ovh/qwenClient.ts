import { logger } from '@/lib/logger'

export async function chatWithQwen(
  system: string,
  messages: Array<{ role: string; content: string }>,
  temperatura = 0.3
): Promise<string> {
  const res = await fetch(`${process.env.OVH_SERVICE_URL}/chat`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Internal-Secret': process.env.OVH_SERVICE_SECRET || '',
    },
    body: JSON.stringify({ system, messages, temperatura, max_tokens: 500 }),
    signal: AbortSignal.timeout(30000),
  })
  if (!res.ok) throw new Error(`OVH Qwen error: ${res.status}`)
  const data = await res.json()
  logger.call('ovh_qwen', 'success', { chars: data.testo?.length })
  return data.testo
}
