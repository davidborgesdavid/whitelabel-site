<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { vMaska } from 'maska/vue'
import {
  CalendarCheck,
  ArrowRight,
  User,
  Mail,
  Phone,
  Building2,
  TrendingUp,
  MessageCircle,
  CheckCircle2,
  AlertCircle,
  RotateCcw,
} from 'lucide-vue-next'

type Intent = 'demo' | 'trial' | 'plus' | 'enterprise'

const props = withDefaults(
  defineProps<{
    id?: string
    headline?: string
    subheadline?: string
    whatsappNumber?: string
  }>(),
  {
    id: 'demo-form',
    headline: '',
    subheadline: '',
    whatsappNumber: '',
  }
)

const { brand } = useAppConfig()

const intent = ref<Intent>('demo')

const intentCopy: Record<Intent, { headline: string; subheadline: string }> = {
  demo: {
    headline: 'Agende sua demonstração',
    subheadline: 'Mostramos a plataforma na prática e tiramos suas dúvidas. Sem compromisso.',
  },
  trial: {
    headline: 'Comece seu teste grátis',
    subheadline: 'Preencha seus dados e nosso time provisiona sua conta de teste em até 24 horas úteis.',
  },
  plus: {
    headline: 'Falar com especialista',
    subheadline: 'A partir de R$ 237 por mês com 3 usuários inclusos. Preencha seus dados que entramos em contato pra ativar.',
  },
  enterprise: {
    headline: 'Falar com vendas',
    subheadline: 'Operação maior, volume customizado ou múltiplas unidades? Nosso time monta uma proposta sob medida.',
  },
}

const displayHeadline = computed(() => props.headline || intentCopy[intent.value].headline)
const displaySubheadline = computed(() => props.subheadline || intentCopy[intent.value].subheadline)

function applyIntentFromHash() {
  if (typeof window === 'undefined') return
  const i = new URLSearchParams(window.location.search).get('intent') as Intent | null
  if (i && i in intentCopy) intent.value = i
}

function onIntentEvent(e: Event) {
  const detail = (e as CustomEvent).detail
  if (detail?.intent && detail.intent in intentCopy) {
    intent.value = detail.intent as Intent
  }
}

const { target: sectionRef, isVisible } = useScrollReveal()
const { trackFormStart, trackFormSubmit, trackFormError } = useTracking()

type UiState = 'form' | 'success' | 'error'

const uiState = ref<UiState>('form')
const formStarted = ref(false)
const pendingRequest = ref(false)

const form = ref({
  nome: '',
  email: '',
  whatsapp: '',
  clientesAtivos: 20,
  novosClientesMes: 5,
})

const utm = ref({
  campaign: '',
  medium: '',
  source: '',
  term: '',
})

onMounted(() => {
  const params = new URLSearchParams(window.location.search)
  utm.value.campaign = params.get('utm_campaign') || ''
  utm.value.medium = params.get('utm_medium') || ''
  utm.value.source = params.get('utm_source') || ''
  utm.value.term = params.get('utm_term') || ''

  applyIntentFromHash()
  window.addEventListener('beforeunload', handleBeforeUnload)
  const el = document.getElementById(props.id)
  el?.addEventListener('demo:intent', onIntentEvent)
})

onBeforeUnmount(() => {
  window.removeEventListener('beforeunload', handleBeforeUnload)
  const el = document.getElementById(props.id)
  el?.removeEventListener('demo:intent', onIntentEvent)
})

function buildPayload() {
  return {
    nome: form.value.nome,
    email: form.value.email,
    whatsapp: form.value.whatsapp,
    intent: intent.value,
    clientesAtivos: form.value.clientesAtivos,
    novosClientesMes: form.value.novosClientesMes,
    utmCampaign: utm.value.campaign,
    utmMedium: utm.value.medium,
    utmSource: utm.value.source,
    utmTerm: utm.value.term,
  }
}

function handleBeforeUnload() {
  if (!pendingRequest.value) return
  const blob = new Blob([JSON.stringify(buildPayload())], { type: 'application/json' })
  navigator.sendBeacon('/api/lead', blob)
}

const isValid = computed(() => {
  return (
    form.value.nome.trim() !== ''
    && form.value.email.trim() !== ''
    && form.value.whatsapp.replace(/\D/g, '').length >= 10
    && form.value.clientesAtivos > 0
    && form.value.novosClientesMes > 0
  )
})

function onFormFocus() {
  if (formStarted.value) return
  formStarted.value = true
  trackFormStart()
}

async function sendWithRetry(attempt = 1, maxAttempts = 3): Promise<void> {
  try {
    const forceError = new URLSearchParams(window.location.search).get('forceError') === '1'
    if (forceError) {
      throw new Error('Simulated error via ?forceError=1')
    }
    await $fetch('/api/lead', { method: 'POST', body: buildPayload() })
    pendingRequest.value = false
  }
  catch (error) {
    if (attempt < maxAttempts) {
      const backoffMs = attempt * 1500
      await new Promise((resolve) => setTimeout(resolve, backoffMs))
      return sendWithRetry(attempt + 1, maxAttempts)
    }

    pendingRequest.value = false
    trackFormError(error instanceof Error ? error.message : 'lead_submit_failed')
    uiState.value = 'error'
  }
}

function handleSubmit() {
  if (!isValid.value || pendingRequest.value) return

  trackFormSubmit({
    activeClients: form.value.clientesAtivos,
    newClientsMonthly: form.value.novosClientesMes,
    utmCampaign: utm.value.campaign,
    utmMedium: utm.value.medium,
    utmSource: utm.value.source,
    utmTerm: utm.value.term,
  })

  pendingRequest.value = true
  uiState.value = 'success'
  sendWithRetry()
}

function handleRetry() {
  uiState.value = 'form'
}

const whatsappFallbackUrl = computed(() => {
  const lines = [
    'Olá! Tentei enviar meus dados pelo site mas deu um problema.',
    '',
    'Segue o que preenchi:',
    `• Nome: ${form.value.nome || '-'}`,
    `• Email: ${form.value.email || '-'}`,
    `• WhatsApp: ${form.value.whatsapp || '-'}`,
    `• Clientes ativos: ${form.value.clientesAtivos}`,
    `• Novos clientes/mês: ${form.value.novosClientesMes}`,
  ]

  const hasUtm = utm.value.campaign || utm.value.source || utm.value.medium || utm.value.term
  if (hasUtm) {
    lines.push('', 'Origem:')
    if (utm.value.campaign) lines.push(`• Campanha: ${utm.value.campaign}`)
    if (utm.value.source) lines.push(`• Source: ${utm.value.source}`)
    if (utm.value.medium) lines.push(`• Medium: ${utm.value.medium}`)
    if (utm.value.term) lines.push(`• Termo: ${utm.value.term}`)
  }

  const message = encodeURIComponent(lines.join('\n'))
  const base = props.whatsappNumber ? `https://wa.me/${props.whatsappNumber}` : brand.whatsappLink
  return `${base}?text=${message}`
})
</script>

<template>
  <section :id="props.id" ref="sectionRef" class="relative py-20 sm:py-28">
    <div
      class="relative mx-auto max-w-2xl transition-all duration-700"
      :class="isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'"
    >
      <!-- Glow effect -->
      <div class="absolute -inset-4 -z-10 rounded-2xl bg-primary/5 blur-2xl" />

      <div class="relative rounded-2xl border border-primary/20 bg-card p-6 shadow-xl sm:p-8">
        <Transition name="state-swap" mode="out-in">
          <!-- Success state -->
          <div
            v-if="uiState === 'success'"
            key="success"
            role="status"
            aria-live="polite"
            class="flex flex-col items-center gap-6 py-8 text-center"
          >
            <div class="relative flex h-16 w-16 items-center justify-center">
              <div class="absolute inset-0 animate-ping rounded-full bg-primary/20 motion-reduce:hidden" />
              <div class="relative flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <CheckCircle2 :size="32" class="text-primary-ink" />
              </div>
            </div>
            <div>
              <h2 class="text-2xl font-black tracking-tight sm:text-3xl">
                Recebemos seus dados!
              </h2>
              <p class="mt-3 text-lg text-muted-foreground">
                Fique atento ao seu WhatsApp — nosso time vai entrar em contato em instantes.
              </p>
            </div>
            <div class="flex items-center gap-3 rounded-xl border border-primary/30 bg-primary/10 px-6 py-4">
              <MessageCircle :size="24" class="shrink-0 text-primary-ink" />
              <p class="text-sm text-muted-foreground">
                Vamos conversar pelo WhatsApp e, durante a demonstração,
                <strong class="text-foreground">já configuramos sua plataforma ao vivo.</strong>
              </p>
            </div>
          </div>

          <!-- Error state -->
          <div
            v-else-if="uiState === 'error'"
            key="error"
            role="alert"
            aria-live="assertive"
            class="flex flex-col items-center gap-6 py-8 text-center"
          >
            <div class="flex h-16 w-16 items-center justify-center rounded-full bg-destructive/10">
              <AlertCircle :size="32" class="text-destructive" />
            </div>
            <div>
              <h2 class="text-2xl font-black tracking-tight sm:text-3xl">
                Algo não saiu como o esperado
              </h2>
              <p class="mt-3 text-lg text-muted-foreground">
                Seus dados foram preservados. Pode tentar enviar novamente agora.
              </p>
            </div>

            <div class="flex w-full flex-col gap-3 sm:flex-row sm:justify-center">
              <button
                type="button"
                class="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-primary px-6 text-base font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                @click="handleRetry"
              >
                <RotateCcw :size="18" />
                Tentar novamente
              </button>

              <a
                :href="whatsappFallbackUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-primary/40 bg-primary/10 px-6 text-base font-medium text-primary-ink transition-colors hover:bg-primary/20"
              >
                <MessageCircle :size="18" />
                Falar pelo WhatsApp
              </a>
            </div>
          </div>

          <!-- Form state -->
          <div v-else key="form">
            <!-- Header -->
            <div class="mb-8 text-center">
              <div class="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary-ink">
                <CalendarCheck :size="24" />
              </div>
              <h2 class="text-2xl font-black tracking-tight sm:text-3xl">
                {{ displayHeadline }}
              </h2>
              <p class="mt-2 text-muted-foreground">
                {{ displaySubheadline }}
              </p>
            </div>

            <form class="flex flex-col gap-5" @submit.prevent="handleSubmit">
              <!-- Dados pessoais -->
              <div class="grid gap-4 sm:grid-cols-2">
                <div class="flex flex-col gap-1.5">
                  <label for="demo-nome" class="text-sm font-medium">Nome</label>
                  <div
                    class="group flex h-11 items-center gap-2 rounded-md border border-input bg-background px-3 focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2 focus-within:ring-offset-background"
                  >
                    <User :size="16" class="shrink-0 text-muted-foreground" />
                    <input
                      id="demo-nome"
                      v-model="form.nome"
                      type="text"
                      required
                      autocomplete="name"
                      placeholder="Seu nome"
                      class="h-full w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                      @focus="onFormFocus"
                    >
                  </div>
                </div>

                <div class="flex flex-col gap-1.5">
                  <label for="demo-email" class="text-sm font-medium">Email</label>
                  <div
                    class="group flex h-11 items-center gap-2 rounded-md border border-input bg-background px-3 focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2 focus-within:ring-offset-background"
                  >
                    <Mail :size="16" class="shrink-0 text-muted-foreground" />
                    <input
                      id="demo-email"
                      v-model="form.email"
                      type="email"
                      required
                      autocomplete="email"
                      inputmode="email"
                      placeholder="seu@email.com"
                      class="h-full w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                    >
                  </div>
                </div>
              </div>

              <!-- WhatsApp -->
              <div class="flex flex-col gap-1.5">
                <label for="demo-whatsapp" class="text-sm font-medium">WhatsApp</label>
                <div
                  class="group flex h-11 items-center gap-2 rounded-md border border-input bg-background px-3 focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2 focus-within:ring-offset-background"
                >
                  <Phone :size="16" class="shrink-0 text-muted-foreground" />
                  <input
                    id="demo-whatsapp"
                    v-model="form.whatsapp"
                    v-maska="{ mask: ['(##) ####-####', '(##) #####-####'] }"
                    type="tel"
                    required
                    autocomplete="tel"
                    inputmode="tel"
                    placeholder="(11) 99999-9999"
                    class="h-full w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                  >
                </div>
              </div>

              <!-- Separator -->
              <div class="relative">
                <div class="absolute inset-0 flex items-center">
                  <div class="w-full border-t border-border" />
                </div>
                <div class="relative flex justify-center text-xs">
                  <span class="bg-card px-3 text-muted-foreground">Sobre a sua empresa</span>
                </div>
              </div>

              <!-- Dados da empresa -->
              <div class="grid gap-4 sm:grid-cols-2">
                <div class="flex flex-col gap-1.5">
                  <label for="demo-clientes" class="text-sm font-medium">Clientes ativos hoje</label>
                  <div
                    class="group flex h-11 items-center gap-2 rounded-md border border-input bg-background px-3 focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2 focus-within:ring-offset-background"
                  >
                    <Building2 :size="16" class="shrink-0 text-muted-foreground" />
                    <input
                      id="demo-clientes"
                      v-model.number="form.clientesAtivos"
                      type="number"
                      required
                      min="1"
                      inputmode="numeric"
                      aria-describedby="demo-clientes-help"
                      class="h-full w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground [&::-webkit-inner-spin-button]:appearance-none"
                    >
                  </div>
                  <span id="demo-clientes-help" class="text-xs text-muted-foreground">Quantos clientes/leads ativos sua empresa atende hoje?</span>
                </div>

                <div class="flex flex-col gap-1.5">
                  <label for="demo-novos" class="text-sm font-medium">Novos clientes por mês</label>
                  <div
                    class="group flex h-11 items-center gap-2 rounded-md border border-input bg-background px-3 focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2 focus-within:ring-offset-background"
                  >
                    <TrendingUp :size="16" class="shrink-0 text-muted-foreground" />
                    <input
                      id="demo-novos"
                      v-model.number="form.novosClientesMes"
                      type="number"
                      required
                      min="1"
                      inputmode="numeric"
                      aria-describedby="demo-novos-help"
                      class="h-full w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground [&::-webkit-inner-spin-button]:appearance-none"
                    >
                  </div>
                  <span id="demo-novos-help" class="text-xs text-muted-foreground">Em média, quantos novos clientes sua empresa fecha por mês?</span>
                </div>
              </div>

              <!-- Submit -->
              <button
                type="submit"
                :disabled="!isValid"
                class="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-primary px-6 text-base font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-50"
              >
                Enviar e aguardar contato
                <ArrowRight :size="18" />
              </button>
            </form>
          </div>
        </Transition>
      </div>
    </div>
  </section>
</template>

<style scoped>
.state-swap-enter-active,
.state-swap-leave-active {
  transition: opacity 0.35s ease, transform 0.35s ease;
}

.state-swap-enter-from {
  opacity: 0;
  transform: translateY(12px);
}

.state-swap-leave-to {
  opacity: 0;
  transform: translateY(-12px);
}
</style>
