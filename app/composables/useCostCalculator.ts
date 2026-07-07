import { computed, type Ref } from 'vue'

/**
 * Calculadora de custos do cliente final da plataforma.
 * Modelo de preço atual (espelha o "NEW" da calculadora original):
 * licenças + chatbot/IA (execuções) + canais. Sem comparação com modelo antigo.
 */

// URL de criação de conta (constante única — aponte para o signup da sua plataforma).
export const SIGNUP_URL = '/#demo-form'

/** Constantes de preço do plano atual (R$). */
export const PRICING = {
  perUser: 79, // R$/licença Suite (tudo incluído)
  chatbotTrigger: 3, // chatbot + IA ativam a partir de 3 licenças

  // Armazenamento
  includedStorageGb: 10, // GB inclusos
  storageExtraPerGb: 10, // R$ por GB adicional

  // Landing pages (landings ilimitadas; cobra por domínio conectado)
  includedDomains: 1, // domínio incluso
  domainExtra: 100, // R$ por domínio conectado adicional

  // Disparos em massa
  includedDisparos: 10_000, // disparos/mês inclusos
  disparoExtraPack: 100, // R$ por pacote extra
  disparoPackSize: 10_000, // tamanho de cada pacote extra

  // Conversacional — IA
  includedIaExecutions: 10_000, // execuções de IA/mês inclusas
  extraIaPack: 100, // R$ por pacote extra de IA
  extraIaPackSize: 10_000, // tamanho de cada pacote extra

  // Conversacional — canais
  includedCanais: 2, // canais inclusos
  canalExtra: 100, // R$ por canal extra acima dos inclusos
} as const

/**
 * Tarifas da Meta por categoria de template — em DÓLAR (USD), exatamente como a
 * Meta cobra (sem conversão para BRL). Valores de referência (Brasil); confira
 * sempre a tabela vigente da Meta e ajuste apenas estes números quando mudar.
 */
export interface MetaTemplateRate {
  key: 'marketing' | 'utilidade' | 'autenticacao' | 'servico'
  label: string
  pricePerMessage: number // US$ por mensagem enviada (0 = gratuito)
  free: boolean
  description: string
  examples: string
}

export const META_TEMPLATE_RATES: MetaTemplateRate[] = [
  {
    key: 'marketing',
    label: 'Marketing',
    pricePerMessage: 0.0625,
    free: false,
    description: 'Promoções, ofertas, novidades e reengajamento de quem não fala com você há um tempo.',
    examples: 'Campanhas, cupons, lançamentos',
  },
  {
    key: 'utilidade',
    label: 'Utilidade',
    pricePerMessage: 0.0080,
    free: false,
    description: 'Atualizações de uma transação em andamento que o cliente já espera receber.',
    examples: 'Confirmação de pedido, status de entrega, lembrete de consulta',
  },
  {
    key: 'autenticacao',
    label: 'Autenticação',
    pricePerMessage: 0.0315,
    free: false,
    description: 'Códigos de verificação e login em duas etapas (OTP).',
    examples: 'Código de acesso, confirmação de identidade',
  },
  {
    key: 'servico',
    label: 'Serviço / Atendimento',
    pricePerMessage: 0,
    free: true,
    description: 'Respostas dentro da janela de 24h após o cliente iniciar a conversa.',
    examples: 'Suporte, dúvidas, atendimento humano',
  },
]

export interface CostInputs {
  // Básico
  usuarios: number // licenças
  armazenamentoGb: number // GB usados
  dominios: number // domínios de landing conectados
  disparos: number // disparos em massa por mês
  // Conversacional (facultativo)
  canais: number // WhatsApp, Instagram…
  conversas: number // conversas por mês
  respostas: number // respostas do agente por conversa
}

export interface CostResults {
  licenses: number
  storageExtraGb: number
  storageCost: number
  domainsExtra: number
  domainsCost: number
  disparoBlocks: number
  disparoCost: number
  iaExecs: number
  hasChatbot: boolean
  extraIaBlocks: number
  extraIa: number
  canaisExtras: number
  canaisCost: number
  total: number
}

export const defaultCostInputs: CostInputs = {
  usuarios: 3,
  armazenamentoGb: 10,
  dominios: 1,
  disparos: 0,
  canais: 1,
  conversas: 500,
  respostas: 0,
}

export function calcCost(inputs: CostInputs): CostResults {
  // Recursos conversacionais (disparos, execuções do agente, canais) só ativam com 3+ licenças.
  const hasChatbot = inputs.usuarios >= PRICING.chatbotTrigger

  // Básico
  const licenses = inputs.usuarios * PRICING.perUser

  const storageExtraGb = Math.max(0, inputs.armazenamentoGb - PRICING.includedStorageGb)
  const storageCost = storageExtraGb * PRICING.storageExtraPerGb

  const domainsExtra = Math.max(0, inputs.dominios - PRICING.includedDomains)
  const domainsCost = domainsExtra * PRICING.domainExtra

  const disparoBlocks = hasChatbot && inputs.disparos > PRICING.includedDisparos
    ? Math.ceil((inputs.disparos - PRICING.includedDisparos) / PRICING.disparoPackSize)
    : 0
  const disparoCost = disparoBlocks * PRICING.disparoExtraPack

  // Conversacional
  const iaExecs = Math.max(0, inputs.conversas) * Math.max(0, inputs.respostas)
  const extraIaBlocks = hasChatbot && iaExecs > PRICING.includedIaExecutions
    ? Math.ceil((iaExecs - PRICING.includedIaExecutions) / PRICING.extraIaPackSize)
    : 0
  const extraIa = extraIaBlocks * PRICING.extraIaPack

  const canaisExtras = hasChatbot ? Math.max(0, inputs.canais - PRICING.includedCanais) : 0
  const canaisCost = canaisExtras * PRICING.canalExtra

  const total = licenses + storageCost + domainsCost + disparoCost + extraIa + canaisCost

  return {
    licenses,
    storageExtraGb,
    storageCost,
    domainsExtra,
    domainsCost,
    disparoBlocks,
    disparoCost,
    iaExecs,
    hasChatbot,
    extraIaBlocks,
    extraIa,
    canaisExtras,
    canaisCost,
    total,
  }
}

export function useCostCalculator(inputs: Ref<CostInputs>) {
  return computed<CostResults>(() => calcCost(inputs.value))
}
