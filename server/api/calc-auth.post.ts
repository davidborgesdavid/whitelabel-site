import { timingSafeEqual } from 'node:crypto'

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig(event)
  const expected = String(config.calculadoraPassword || '')

  if (!expected) {
    throw createError({ statusCode: 503, statusMessage: 'Calculadora indisponível.' })
  }

  const body = await readBody<{ password?: string }>(event)
  const provided = String(body?.password || '')

  const a = Buffer.from(provided)
  const b = Buffer.from(expected)

  const ok = a.length === b.length && timingSafeEqual(a, b)

  if (!ok) {
    await new Promise(resolve => setTimeout(resolve, 400))
    throw createError({ statusCode: 401, statusMessage: 'Senha incorreta.' })
  }

  return { ok: true }
})
