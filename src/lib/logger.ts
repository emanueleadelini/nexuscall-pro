type LogContext = Record<string, unknown>

export const logger = {
  info: (event: string, ctx?: LogContext) =>
    console.log(JSON.stringify({ level: 'info', event, ...ctx, ts: new Date().toISOString() })),

  warn: (event: string, ctx?: LogContext) =>
    console.warn(JSON.stringify({ level: 'warn', event, ...ctx, ts: new Date().toISOString() })),

  error: (event: string, ctx?: LogContext) => {
    console.error(JSON.stringify({ level: 'error', event, ...ctx, ts: new Date().toISOString() }))
  },

  call: (step: string, status: string, data?: LogContext) =>
    console.log(JSON.stringify({ level: 'info', event: 'call_step', step, status, ...data, ts: new Date().toISOString() })),
}
