import { Client } from '@/domain/Client'
import { WebhookEvent } from '@/domain/WebhookEvent'
import { signWebhook } from '@/lib/webhookSigner'
import { withRetry } from '@/lib/retry'
import { logger } from '@/lib/logger'

export async function notifyClient(
  client: Client,
  event: WebhookEvent
): Promise<boolean> {
  if (!client.webhookUrl) return false

  const payload = JSON.stringify(event)
  const signature = client.webhookSecret
    ? signWebhook(payload, client.webhookSecret)
    : ''

  try {
    await withRetry(async () => {
      const res = await fetch(client.webhookUrl!, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-NexusCall-Signature': signature,
          'X-NexusCall-Version': '1.0',
        },
        body: payload,
        signal: AbortSignal.timeout(10000),
      })
      if (!res.ok) throw new Error(`Webhook HTTP ${res.status}`)
      logger.info('webhook_delivered', { clientId: client.id, status: res.status })
    }, 3)
    return true
  } catch (err) {
    logger.error('webhook_failed_all_retries', { clientId: client.id, error: String(err) })
    return false
  }
}
