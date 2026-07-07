<script setup lang="ts">
import { Check, Crown, ArrowRight } from 'lucide-vue-next'

const { brand } = useAppConfig()
const { target, isVisible } = useScrollReveal()
const { trackCtaClick } = useTracking()
const smoothTo = useSmoothScroll()

const planFeatures = [
  'Chat ao vivo no seu site (widget embarcável, visitas ilimitadas)',
  'Disparo em massa via WhatsApp oficial',
  'Automação comercial (13 gatilhos)',
  'CRM Kanban com pipeline customizável',
  'Agentes conversacionais (atende, qualifica, agenda)',
  'Chatbot visual sem código',
  'WhatsApp Web integrado (Conecta)',
  'Construtor de Landing Pages com domínio próprio',
  'Meta CAPI server-side',
  'Relatórios e dashboards em tempo real',
  'Central de Ajuda',
  'Formulários embarcáveis',
  'Integrações nativas (Google Calendar, RD Station, API REST, webhooks)',
]

function goToDemo(intent: string, label: string) {
  trackCtaClick(label, 'pricing', intent)
  const el = document.querySelector('#demo-form')
  if (!el) return
  // Salva intent num atributo do form pra DemoFormSection ler
  el.setAttribute('data-intent', intent)
  el.dispatchEvent(new CustomEvent('demo:intent', { detail: { intent }, bubbles: true }))
  smoothTo('#demo-form')
}
</script>

<template>
  <section
    id="pricing"
    ref="target"
    class="py-20 sm:py-28"
    aria-labelledby="pricing-heading"
  >
    <div
      class="text-center transition-all duration-700"
      :class="isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'"
    >
      <span class="text-sm font-medium text-primary-ink">Planos</span>
      <h2 id="pricing-heading" class="mt-2 text-3xl font-black tracking-tight sm:text-4xl">
        Um plano completo, sem surpresa no boleto
      </h2>
      <p class="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
        Sem fidelidade, sem letra miúda. Pague mensal e cancele quando quiser.
      </p>
    </div>

    <div class="mx-auto mt-12 max-w-xl">
      <!-- Card único -->
      <article
        class="group relative flex flex-col rounded-2xl border-2 border-primary bg-card p-8 shadow-xl shadow-primary/10 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/20"
        :class="isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'"
        :style="{ transitionDelay: '150ms' }"
      >
        <!-- Glow ambient -->
        <div class="pointer-events-none absolute -inset-px -z-10 rounded-2xl bg-gradient-to-br from-primary/30 via-transparent to-primary/10 opacity-60 blur-xl" />

        <!-- Badge -->
        <div class="absolute -top-3 left-1/2 -translate-x-1/2">
          <span class="inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-primary-foreground shadow-md">
            <Crown :size="12" />
            Plataforma completa
          </span>
        </div>

        <div>
          <h3 class="text-xl font-bold">{{ brand.name }}</h3>
          <p class="mt-1 text-sm text-muted-foreground">
            Chat ao vivo, disparos em massa, automações avançadas e CRM — tudo incluso.
          </p>
        </div>

        <div class="mt-6">
          <div class="flex items-baseline gap-2">
            <span class="text-sm text-muted-foreground">a partir de</span>
            <span class="text-4xl font-black tracking-tight text-primary-ink sm:text-5xl">R$ 237</span>
            <span class="text-sm text-muted-foreground">/mês</span>
          </div>
          <p class="mt-1 text-xs text-muted-foreground">
            <strong class="text-foreground">3 usuários inclusos</strong> · cobrança mensal, sem fidelidade
          </p>
        </div>

        <ul class="mt-8 flex flex-col gap-3 text-sm">
          <li
            v-for="feat in planFeatures"
            :key="feat"
            class="flex items-start gap-2.5"
          >
            <span class="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <Check :size="12" :stroke-width="3" />
            </span>
            <span class="leading-snug">{{ feat }}</span>
          </li>
        </ul>

        <button
          type="button"
          class="mt-8 inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-primary px-6 text-base font-semibold text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          @click="goToDemo('plus', 'Falar com especialista')"
        >
          Falar com especialista
          <ArrowRight :size="18" />
        </button>
      </article>
    </div>

    <!-- Linha de rodapé -->
    <div class="mx-auto mt-10 max-w-3xl text-center text-sm text-muted-foreground">
      <p>Sem fidelidade · Sem letra miúda · Cancele quando quiser.</p>
      <p class="mt-2">
        Precisa de mais usuários ou volume?
        <button
          type="button"
          class="font-semibold text-primary-ink hover:underline"
          @click="goToDemo('enterprise', 'Falar com vendas')"
        >
          Fale com vendas →
        </button>
      </p>
    </div>
  </section>
</template>
