import { Settore, SectorProfile } from '@/domain/SectorProfile'
import { ristoranteProfile } from './profiles/ristorante'
import { medicoProfile } from './profiles/medico'
import { immobiliareProfile } from './profiles/immobiliare'
import { esteticaProfile } from './profiles/estetica'
import { legaleProfile } from './profiles/legale'
import { officinaProfile } from './profiles/officina'
import { veterinarioProfile } from './profiles/veterinario'
import { formazioneProfile } from './profiles/formazione'

const PROFILES: Record<Settore, SectorProfile> = {
  ristorante: ristoranteProfile,
  medico: medicoProfile,
  immobiliare: immobiliareProfile,
  estetica: esteticaProfile,
  legale: legaleProfile,
  officina: officinaProfile,
  veterinario: veterinarioProfile,
  formazione: formazioneProfile,
}

export function getSectorProfile(settore: Settore): SectorProfile {
  return PROFILES[settore]
}

export function buildPrompt(
  profile: SectorProfile,
  nomeLocale: string,
  storia: Array<{ ruolo: string; testo: string }>,
  campiRaccolti: Record<string, unknown>
): string {
  const system = profile.promptSistema.replace(/{nome_locale}/g, nomeLocale)
  const campiMancanti = profile.campiDaRaccogliere
    .filter(c => c.obbligatorio && !campiRaccolti[c.id])
    .map(c => `- ${c.etichetta}: ${c.domanda}`)
    .join('\n')

  return `${system}

DATI GIÀ RACCOLTI: ${JSON.stringify(campiRaccolti)}
CAMPI ANCORA MANCANTI:
${campiMancanti || 'Tutti i campi obbligatori sono stati raccolti.'}

STORIA CONVERSAZIONE:
${storia.map(m => `${m.ruolo === 'utente' ? 'Cliente' : 'Assistente'}: ${m.testo}`).join('\n')}`
}

export function getNextField(
  profile: SectorProfile,
  campiRaccolti: Record<string, unknown>
): string | undefined {
  return profile.campiDaRaccogliere
    .find(c => c.obbligatorio && !campiRaccolti[c.id])?.id
}
