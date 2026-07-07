<script setup lang="ts">
import { reactive, computed } from 'vue'
import { Megaphone, BellRing, ShieldCheck, Headset, Info, DollarSign, BrainCircuit } from 'lucide-vue-next'
import { META_TEMPLATE_RATES } from '~/composables/useCostCalculator'

const ICONS = {
  marketing: Megaphone,
  utilidade: BellRing,
  autenticacao: ShieldCheck,
  servico: Headset,
} as const

// Estado próprio deste simulador — desvinculado da calculadora de custos acima.
const qty = reactive<Record<string, number>>({
  marketing: 1000,
  utilidade: 1000,
  autenticacao: 0,
  servico: 0,
})

function subtotal(key: string, price: number): number {
  return Math.max(0, qty[key] ?? 0) * price
}

const totalUsd = computed(() =>
  META_TEMPLATE_RATES.reduce((sum, r) => sum + subtotal(r.key, r.pricePerMessage), 0),
)

function formatRate(value: number): string {
  return `US$ ${value.toFixed(4)}`
}

function formatUsd(value: number): string {
  return `US$ ${value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
}
</script>

<template>
  <section aria-labelledby="external-costs-heading">
    <div class="mb-6">
      <h2 id="external-costs-heading" class="text-xl sm:text-2xl font-black">
        Custos cobrados por fora <span class="text-muted-foreground font-bold">(direto do fornecedor)</span>
      </h2>
      <p class="mt-2 text-muted-foreground max-w-3xl">
        Além do plano da plataforma, dois custos são cobrados <strong class="text-foreground">direto pelo fornecedor</strong>,
        na moeda dele, e <strong class="text-foreground">não entram no total acima</strong>: os templates do WhatsApp
        (Meta) e o modelo de IA (LLM) que dá voz aos seus Agentes.
      </p>
    </div>

    <!-- META — simulador em dólar -->
    <div class="mb-4">
      <h3 class="text-base font-bold mb-1">Templates da Meta (WhatsApp oficial)</h3>
      <p class="text-sm text-muted-foreground max-w-3xl mb-4">
        Para enviar mensagens iniciadas pela sua empresa, a Meta cobra por mensagem conforme a
        <strong class="text-foreground">categoria do template</strong> — e cobra <strong class="text-foreground">em dólar (US$)</strong>.
        Simule a quantidade por categoria para estimar o custo mensal.
      </p>
    </div>

    <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <article
        v-for="rate in META_TEMPLATE_RATES"
        :key="rate.key"
        class="border border-border/60 bg-card rounded-xl p-5 flex flex-col"
      >
        <div class="flex items-center gap-2 mb-3">
          <span class="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary-ink">
            <component :is="ICONS[rate.key]" :size="18" />
          </span>
          <h4 class="text-base font-bold">{{ rate.label }}</h4>
        </div>

        <div class="mb-3">
          <template v-if="rate.free">
            <span class="text-xl font-black text-primary-ink">Grátis</span>
            <span class="text-xs text-muted-foreground ml-1">/ mensagem</span>
          </template>
          <template v-else>
            <span class="text-xl font-black text-primary-ink tabular-nums">{{ formatRate(rate.pricePerMessage) }}</span>
            <span class="text-xs text-muted-foreground ml-1">/ mensagem</span>
          </template>
        </div>

        <p class="text-sm text-muted-foreground leading-snug flex-1">
          {{ rate.description }}
        </p>
        <p class="text-xs text-muted-foreground/80 mt-3 pt-3 border-t border-border/30">
          Ex.: {{ rate.examples }}
        </p>

        <!-- Quantidade de mensagens -->
        <label class="mt-4 block">
          <span class="text-xs font-medium text-muted-foreground">Mensagens/mês</span>
          <input
            v-model.number="qty[rate.key]"
            type="number"
            inputmode="numeric"
            min="0"
            step="100"
            class="mt-1 w-full h-10 rounded-lg border border-border bg-background px-3 text-sm tabular-nums outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition"
          >
        </label>

        <!-- Subtotal da categoria -->
        <div class="mt-3 flex items-center justify-between">
          <span class="text-xs text-muted-foreground">Subtotal</span>
          <span
            class="text-sm font-bold tabular-nums"
            :class="rate.free || subtotal(rate.key, rate.pricePerMessage) === 0 ? 'text-muted-foreground' : 'text-primary-ink'"
          >
            {{ rate.free ? 'US$ 0,00' : formatUsd(subtotal(rate.key, rate.pricePerMessage)) }}
          </span>
        </div>
      </article>
    </div>

    <!-- Total em dólar (Meta) -->
    <div class="mt-5 border-2 border-primary/40 bg-primary/5 rounded-xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div class="flex items-start gap-2">
        <DollarSign :size="20" class="text-primary-ink mt-0.5 shrink-0" />
        <div>
          <p class="text-sm font-bold">Total estimado de envios de template (Meta)</p>
          <p class="text-xs text-muted-foreground">
            Cobrado em dólar pela Meta, sem conversão. Separado do total da plataforma.
          </p>
        </div>
      </div>
      <span class="text-2xl sm:text-3xl font-black tabular-nums text-primary-ink whitespace-nowrap">
        {{ formatUsd(totalUsd) }}<span class="text-sm font-medium text-muted-foreground">/mês</span>
      </span>
    </div>

    <!-- LLM — card informativo -->
    <div class="mt-8">
      <h3 class="text-base font-bold mb-3">Modelo de IA (LLM) — que dá voz aos Agentes</h3>
      <div class="border border-border/60 bg-card rounded-xl p-5 sm:p-6 flex flex-col sm:flex-row gap-4 sm:items-start">
        <span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary-ink">
          <BrainCircuit :size="22" />
        </span>
        <div class="space-y-2">
          <p class="text-sm leading-relaxed">
            As <strong class="text-foreground">execuções do agente</strong> usam um modelo de IA (LLM) para gerar
            as respostas. Esse modelo você conecta (OpenAI e outros) e os <strong class="text-foreground">tokens
            são cobrados direto pelo fornecedor</strong> — repasse pela tabela vigente, <strong class="text-foreground">sem markup</strong>
            da plataforma.
          </p>
          <p class="text-sm text-muted-foreground leading-relaxed">
            Ou seja: a plataforma e as execuções do agente estão no plano; o consumo do modelo de IA é à parte,
            conforme o seu volume de uso. Não há IA embutida no preço fixo.
          </p>
        </div>
      </div>
    </div>

    <p class="flex items-start gap-2 text-xs text-muted-foreground mt-5 max-w-3xl">
      <Info :size="14" class="mt-0.5 shrink-0" />
      <span>
        Valores da Meta são de referência em dólar para o Brasil — a Meta atualiza a tabela periodicamente.
        Mensagens de <strong class="text-foreground">Serviço</strong> (respostas dentro de 24h após o cliente
        iniciar a conversa) são gratuitas.
      </span>
    </p>
  </section>
</template>
