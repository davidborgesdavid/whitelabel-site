export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig(event)
  const body = await readBody(event)

  if (!body.nome?.trim() || !body.whatsapp?.trim()) {
    throw createError({ statusCode: 400, statusMessage: 'Nome e WhatsApp são obrigatórios.' })
  }

  const customfields = [
    { customfieldId: config.cuboCrm.cfOrigem, value: 'Landing Page' },
    { customfieldId: config.cuboCrm.cfClientes, value: String(body.clientesAtivos || 0) },
    { customfieldId: config.cuboCrm.cfNovosClientes, value: String(body.novosClientesMes || 0) },
  ]

  if (body.utmCampaign) customfields.push({ customfieldId: config.cuboCrm.cfUtmCampaign, value: body.utmCampaign })
  if (body.utmMedium) customfields.push({ customfieldId: config.cuboCrm.cfUtmMedium, value: body.utmMedium })
  if (body.utmSource) customfields.push({ customfieldId: config.cuboCrm.cfUtmSource, value: body.utmSource })
  if (body.utmTerm) customfields.push({ customfieldId: config.cuboCrm.cfUtmTerm, value: body.utmTerm })

  const payload = {
    title: `Lead Landing - ${body.nome}`,
    pipeId: config.cuboCrm.pipeId,
    stageId: config.cuboCrm.stageId,
    peopleName: body.nome,
    peopleEmail: body.email || undefined,
    peoplePhone: body.whatsapp,
    customfields,
  }

  // URL da API do CRM — configurável via env NUXT_CUBO_CRM_API_URL (fallback: endpoint padrão)
  const apiUrl = config.cuboCrm.apiUrl || 'https://next.cubosuite.com.br/api/deals'

  try {
    const response = await $fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${config.cuboCrm.apiKey}`,
        'Content-Type': 'application/json',
      },
      body: payload,
    })

    return { success: true, data: response }
  }
  catch (error: unknown) {
    const err = error as { status?: number; statusCode?: number; data?: unknown; message?: string }

    throw createError({
      statusCode: err.status || err.statusCode || 500,
      statusMessage: `Erro CRM: ${err.message || 'desconhecido'}`,
      data: {
        crmStatus: err.status || err.statusCode,
        crmResponse: err.data,
        sentPayload: payload,
      },
    })
  }
})
