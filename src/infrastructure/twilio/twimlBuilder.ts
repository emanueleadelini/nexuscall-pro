export function buildGatherTwiml(actionUrl: string, lingua = 'it'): string {
  return `<?xml version="1.0" encoding="UTF-8"?>
<Response>
  <Gather input="speech" action="${actionUrl}" method="POST" 
          language="${lingua === 'it' ? 'it-IT' : 'en-US'}" 
          speechTimeout="auto" speechModel="phone_call">
    <Say language="${lingua === 'it' ? 'it-IT' : 'en-US'}">.</Say>
  </Gather>
</Response>`
}

export function buildSayTwiml(audioUrl: string, nextActionUrl: string): string {
  return `<?xml version="1.0" encoding="UTF-8"?>
<Response>
  <Play>${audioUrl}</Play>
  <Gather input="speech" action="${nextActionUrl}" method="POST"
          language="it-IT" speechTimeout="auto" speechModel="phone_call">
    <Say language="it-IT">.</Say>
  </Gather>
</Response>`
}

export function buildFinalTwiml(messaggio: string): string {
  return `<?xml version="1.0" encoding="UTF-8"?>
<Response>
  <Say language="it-IT">${messaggio}</Say>
  <Hangup/>
</Response>`
}

export function buildErrorTwiml(): string {
  return `<?xml version="1.0" encoding="UTF-8"?>
<Response>
  <Say language="it-IT">Mi scusi, si è verificato un problema tecnico. La prego di richiamare tra qualche minuto.</Say>
  <Hangup/>
</Response>`
}
