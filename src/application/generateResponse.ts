import { chatWithQwen } from '@/infrastructure/ovh/qwenClient'
import { withRetry } from '@/lib/retry'
import { logger } from '@/lib/logger'

export async function generateResponse(
  system: string,
  storia: Array<{ ruolo: string; testo: string }>
): Promise<{ risposta: string; engine: 'qwen_ovh' | 'groq_llama' }> {
  const messages = storia.map(m => ({
    role: m.ruolo === 'utente' ? 'user' : 'assistant',
    content: m.testo,
  }))

  // PRIMARY: Qwen OVH
  try {
    const risposta = await withRetry(() => chatWithQwen(system, messages), 2)
    return { risposta, engine: 'qwen_ovh' }
  } catch (err) {
    logger.warn('qwen_failed', { error: String(err) })
    // FALLBACK: risposta di default controllata
    return {
      risposta: 'Mi scusi, ho avuto un piccolo problema. Può ripetere?',
      engine: 'groq_llama',
    }
  }
}
