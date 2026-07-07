<script setup lang="ts">
import { reactive, computed, toRef } from 'vue'
import {
  Users,
  HardDrive,
  Globe,
  Send,
  Radio,
  MessagesSquare,
  Bot,
  Sparkles,
  ArrowRight,
  Check,
  Info,
} from 'lucide-vue-next'
import {
  useCostCalculator,
  defaultCostInputs,
  PRICING,
  SIGNUP_URL,
  type CostInputs,
} from '~/composables/useCostCalculator'

const { brand } = useAppConfig()
const inputs = reactive<CostInputs>({ ...defaultCostInputs })
const results = useCostCalculator(toRef(() => inputs))

function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

function formatInt(value: number): string {
  return value.toLocaleString('pt-BR')
}

const iaUsagePct = computed(() => {
  if (!results.value.hasChatbot) return 0
  return Math.min(100, Math.round((results.value.iaExecs / PRICING.includedIaExecutions) * 100))
})

const inclusosBase = [
  'Contatos ilimitados',
  'CRM completo + pipeline',
  'Automações e fluxos',
  'Landing pages ilimitadas',
  `${PRICING.includedStorageGb} GB de armazenamento`,
  `${PRICING.includedDomains} domínio de landing`,
]

const inclusosAgentes = [
  `${formatInt(PRICING.includedDisparos)} disparos em massa/mês`,
  `${formatInt(PRICING.includedIaExecutions)} execuções do agente/mês`,
  `${PRICING.includedCanais} canais WhatsApp`,
]
</script>

<template>
  <div class="grid lg:grid-cols-[380px_1fr] gap-6 lg:gap-8">
    <!-- LEFT: Inputs em acordeons -->
    <div>
      <Accordion
        type="multiple"
        :default-value="['basico']"
        class="w-full space-y-3"
      >
        <!-- BÁSICO -->
        <AccordionItem
          value="basico"
          class="border border-border/60 bg-card rounded-xl px-5 border-b"
        >
          <AccordionTrigger class="text-sm font-semibold uppercase tracking-wide hover:no-underline">
            Básico
          </AccordionTrigger>
          <AccordionContent class="space-y-6 pb-5">
            <!-- Usuários / Licenças -->
            <div>
              <div class="flex items-center justify-between mb-2">
                <label class="text-sm font-medium flex items-center gap-1.5">
                  <Users :size="14" class="text-primary-ink" />
                  Usuários (licenças)
                </label>
                <span class="text-sm font-medium tabular-nums text-primary-ink">{{ inputs.usuarios }}</span>
              </div>
              <Slider
                :model-value="[inputs.usuarios]"
                :min="1"
                :max="30"
                :step="1"
                aria-label="Número de usuários"
                @update:model-value="(v) => inputs.usuarios = v?.[0] ?? inputs.usuarios"
              />
              <div class="flex justify-between text-xs text-muted-foreground mt-1.5">
                <span>1</span>
                <span>30</span>
              </div>
              <p class="text-xs text-muted-foreground mt-2">
                R$ {{ PRICING.perUser }}/licença, tudo incluído. Os Agentes ativam a partir de {{ PRICING.chatbotTrigger }} licenças.
              </p>
            </div>

            <!-- Armazenamento -->
            <div>
              <div class="flex items-center justify-between mb-2">
                <label class="text-sm font-medium flex items-center gap-1.5">
                  <HardDrive :size="14" class="text-primary-ink" />
                  Armazenamento
                </label>
                <span class="text-sm font-medium tabular-nums text-primary-ink">{{ inputs.armazenamentoGb }} GB</span>
              </div>
              <Slider
                :model-value="[inputs.armazenamentoGb]"
                :min="10"
                :max="200"
                :step="5"
                aria-label="Armazenamento em GB"
                @update:model-value="(v) => inputs.armazenamentoGb = v?.[0] ?? inputs.armazenamentoGb"
              />
              <div class="flex justify-between text-xs text-muted-foreground mt-1.5">
                <span>10 GB</span>
                <span>200 GB</span>
              </div>
              <p class="text-xs text-muted-foreground mt-2">
                {{ PRICING.includedStorageGb }} GB inclusos · R$ {{ PRICING.storageExtraPerGb }} por GB adicional.
              </p>
            </div>

            <!-- Landing pages / domínios -->
            <div>
              <div class="flex items-center justify-between mb-2">
                <label class="text-sm font-medium flex items-center gap-1.5">
                  <Globe :size="14" class="text-primary-ink" />
                  Domínios de landing page
                </label>
                <span class="text-sm font-medium tabular-nums text-primary-ink">{{ inputs.dominios }}</span>
              </div>
              <Slider
                :model-value="[inputs.dominios]"
                :min="1"
                :max="10"
                :step="1"
                aria-label="Domínios de landing conectados"
                @update:model-value="(v) => inputs.dominios = v?.[0] ?? inputs.dominios"
              />
              <div class="flex justify-between text-xs text-muted-foreground mt-1.5">
                <span>1</span>
                <span>10</span>
              </div>
              <p class="text-xs text-muted-foreground mt-2">
                Landings ilimitadas. {{ PRICING.includedDomains }} domínio incluso · R$ {{ PRICING.domainExtra }} por domínio conectado.
              </p>
            </div>

            <!-- Disparos em massa -->
            <div>
              <div class="flex items-center justify-between mb-2">
                <label class="text-sm font-medium flex items-center gap-1.5">
                  <Send :size="14" class="text-primary-ink" />
                  Disparos em massa por mês
                </label>
                <span class="text-sm font-medium tabular-nums text-primary-ink">{{ formatInt(inputs.disparos) }}</span>
              </div>
              <Slider
                :model-value="[inputs.disparos]"
                :min="0"
                :max="100000"
                :step="1000"
                aria-label="Disparos em massa por mês"
                @update:model-value="(v) => inputs.disparos = v?.[0] ?? inputs.disparos"
              />
              <div class="flex justify-between text-xs text-muted-foreground mt-1.5">
                <span>0</span>
                <span>100.000</span>
              </div>
              <p class="text-xs text-muted-foreground mt-2">
                {{ formatInt(PRICING.includedDisparos) }} inclusos · R$ {{ PRICING.disparoExtraPack }} por pacote extra de {{ formatInt(PRICING.disparoPackSize) }}.
              </p>
            </div>
          </AccordionContent>
        </AccordionItem>

        <!-- CONVERSACIONAL -->
        <AccordionItem
          value="conversacional"
          class="border border-border/60 bg-card rounded-xl px-5 border-b"
        >
          <AccordionTrigger class="text-sm font-semibold uppercase tracking-wide hover:no-underline">
            <span class="flex items-center gap-2">
              Conversacional
              <span class="text-[10px] font-medium normal-case tracking-normal text-muted-foreground bg-muted px-1.5 py-0.5 rounded">opcional</span>
            </span>
          </AccordionTrigger>
          <AccordionContent class="space-y-6 pb-5">
            <!-- Canais -->
            <div>
              <div class="flex items-center justify-between mb-2">
                <label class="text-sm font-medium flex items-center gap-1.5">
                  <Radio :size="14" class="text-primary-ink" />
                  Canais (WhatsApp)
                </label>
                <span class="text-sm font-medium tabular-nums text-primary-ink">{{ inputs.canais }}</span>
              </div>
              <Slider
                :model-value="[inputs.canais]"
                :min="1"
                :max="5"
                :step="1"
                aria-label="Número de canais"
                @update:model-value="(v) => inputs.canais = v?.[0] ?? inputs.canais"
              />
              <div class="flex justify-between text-xs text-muted-foreground mt-1.5">
                <span>1</span>
                <span>5</span>
              </div>
              <p class="text-xs text-muted-foreground mt-2">
                {{ PRICING.includedCanais }} canais inclusos · R$ {{ PRICING.canalExtra }} por canal extra.
              </p>
            </div>

            <!-- Conversas -->
            <div>
              <div class="flex items-center justify-between mb-2">
                <label class="text-sm font-medium flex items-center gap-1.5">
                  <MessagesSquare :size="14" class="text-primary-ink" />
                  Conversas por mês
                </label>
                <span class="text-sm font-medium tabular-nums text-primary-ink">{{ formatInt(inputs.conversas) }}</span>
              </div>
              <Slider
                :model-value="[inputs.conversas]"
                :min="0"
                :max="20000"
                :step="100"
                aria-label="Conversas por mês"
                @update:model-value="(v) => inputs.conversas = v?.[0] ?? inputs.conversas"
              />
              <div class="flex justify-between text-xs text-muted-foreground mt-1.5">
                <span>0</span>
                <span>20.000</span>
              </div>
            </div>

            <!-- Respostas por conversa -->
            <div>
              <div class="flex items-center justify-between mb-2">
                <label class="text-sm font-medium flex items-center gap-1.5">
                  <Bot :size="14" class="text-primary-ink" />
                  Respostas do agente por conversa
                </label>
                <span class="text-sm font-medium tabular-nums text-primary-ink">{{ inputs.respostas }}</span>
              </div>
              <Slider
                :model-value="[inputs.respostas]"
                :min="0"
                :max="20"
                :step="1"
                aria-label="Respostas do agente por conversa"
                @update:model-value="(v) => inputs.respostas = v?.[0] ?? inputs.respostas"
              />
              <div class="flex justify-between text-xs text-muted-foreground mt-1.5">
                <span>0</span>
                <span>20</span>
              </div>
            </div>

            <!-- Execuções do agente calculadas -->
            <div class="rounded-lg bg-primary/5 border border-primary/15 px-3 py-3 space-y-2">
              <div class="flex items-center justify-between">
                <span class="text-xs font-medium text-muted-foreground flex items-center gap-1.5">
                  <Sparkles :size="13" class="text-primary-ink" />
                  Execuções do agente/mês
                </span>
                <span class="text-sm font-bold tabular-nums text-primary-ink">{{ formatInt(results.iaExecs) }}</span>
              </div>
              <div v-if="results.hasChatbot" class="h-1.5 w-full rounded-full bg-primary/15 overflow-hidden">
                <div
                  class="h-full rounded-full bg-primary transition-all duration-300"
                  :style="{ width: `${iaUsagePct}%` }"
                />
              </div>
              <p class="text-xs text-muted-foreground">
                <template v-if="!results.hasChatbot">
                  Os Agentes ativam a partir de {{ PRICING.chatbotTrigger }} licenças.
                </template>
                <template v-else>
                  Cada resposta processada pelo agente conta 1 execução. {{ formatInt(PRICING.includedIaExecutions) }} inclusas · R$ {{ PRICING.extraIaPack }} por pacote extra de {{ formatInt(PRICING.extraIaPackSize) }}.
                </template>
              </p>
              <p class="text-xs text-muted-foreground/80 border-t border-primary/10 pt-2">
                O modelo de IA (LLM) que gera as respostas é cobrado <strong class="text-foreground">por fora</strong> — veja "Custos cobrados por fora".
              </p>
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>

    <!-- RIGHT: Resultado -->
    <div class="space-y-4">
      <!-- Breakdown -->
      <div class="border border-border/60 bg-card rounded-xl p-5 sm:p-6 space-y-3">
        <h2 class="text-sm font-medium text-muted-foreground uppercase tracking-wide">
          Custo mensal {{ brand.name }}
        </h2>

        <!-- Licenças -->
        <div class="flex items-center justify-between py-1">
          <div>
            <span class="text-sm font-medium">Licenças Suite</span>
            <span class="text-xs text-muted-foreground ml-1.5">{{ inputs.usuarios }} × R$ {{ PRICING.perUser }}</span>
          </div>
          <span class="text-sm font-bold tabular-nums text-primary-ink">{{ formatBRL(results.licenses) }}</span>
        </div>
        <div class="border-t border-border/30" />

        <!-- Armazenamento -->
        <div class="flex items-center justify-between py-1">
          <div>
            <span class="text-sm font-medium">Armazenamento</span>
            <span class="text-xs text-muted-foreground ml-1.5">
              <template v-if="results.storageExtraGb === 0">{{ inputs.armazenamentoGb }} GB · incluso</template>
              <template v-else>+{{ results.storageExtraGb }} GB × R$ {{ PRICING.storageExtraPerGb }}</template>
            </span>
          </div>
          <span class="text-sm font-bold tabular-nums" :class="results.storageCost > 0 ? 'text-primary-ink' : 'text-muted-foreground'">
            <template v-if="results.storageCost === 0">Incluso</template>
            <template v-else>{{ formatBRL(results.storageCost) }}</template>
          </span>
        </div>
        <div class="border-t border-border/30" />

        <!-- Landing pages / domínios -->
        <div class="flex items-center justify-between py-1">
          <div>
            <span class="text-sm font-medium">Landing pages</span>
            <span class="text-xs text-muted-foreground ml-1.5">
              <template v-if="results.domainsExtra === 0">{{ inputs.dominios }} domínio · incluso</template>
              <template v-else>+{{ results.domainsExtra }} domínio{{ results.domainsExtra > 1 ? 's' : '' }} × R$ {{ PRICING.domainExtra }}</template>
            </span>
          </div>
          <span class="text-sm font-bold tabular-nums" :class="results.domainsCost > 0 ? 'text-primary-ink' : 'text-muted-foreground'">
            <template v-if="results.domainsCost === 0">Incluso</template>
            <template v-else>{{ formatBRL(results.domainsCost) }}</template>
          </span>
        </div>
        <div class="border-t border-border/30" />

        <!-- Disparos em massa -->
        <div class="flex items-center justify-between py-1">
          <div>
            <span class="text-sm font-medium">Disparos em massa</span>
            <span class="text-xs text-muted-foreground ml-1.5">
              <template v-if="!results.hasChatbot">inativo ({{ PRICING.chatbotTrigger }}+ licenças)</template>
              <template v-else-if="results.disparoBlocks === 0">{{ formatInt(inputs.disparos) }} · incluso</template>
              <template v-else>{{ results.disparoBlocks }} × pacote de {{ formatInt(PRICING.disparoPackSize) }}</template>
            </span>
          </div>
          <span class="text-sm font-bold tabular-nums" :class="results.disparoCost > 0 ? 'text-primary-ink' : 'text-muted-foreground'">
            <template v-if="results.hasChatbot && results.disparoCost === 0">Incluso</template>
            <template v-else>{{ formatBRL(results.disparoCost) }}</template>
          </span>
        </div>
        <div class="border-t border-border/30" />

        <!-- Execuções do agente -->
        <div class="flex items-center justify-between py-1">
          <div>
            <span class="text-sm font-medium">Execuções do agente</span>
            <span class="text-xs text-muted-foreground ml-1.5">
              <template v-if="!results.hasChatbot">inativo ({{ PRICING.chatbotTrigger }}+ licenças)</template>
              <template v-else-if="results.extraIaBlocks === 0">incluso (até {{ formatInt(PRICING.includedIaExecutions) }})</template>
              <template v-else>{{ results.extraIaBlocks }} × pacote de {{ formatInt(PRICING.extraIaPackSize) }}</template>
            </span>
          </div>
          <span
            class="text-sm font-bold tabular-nums"
            :class="results.extraIa > 0 ? 'text-primary-ink' : 'text-muted-foreground'"
          >
            <template v-if="results.hasChatbot && results.extraIa === 0">Incluso</template>
            <template v-else>{{ formatBRL(results.extraIa) }}</template>
          </span>
        </div>
        <div class="border-t border-border/30" />

        <!-- Canais -->
        <div class="flex items-center justify-between py-1">
          <div>
            <span class="text-sm font-medium">Canais</span>
            <span class="text-xs text-muted-foreground ml-1.5">
              <template v-if="!results.hasChatbot">inativo ({{ PRICING.chatbotTrigger }}+ licenças)</template>
              <template v-else-if="results.canaisExtras === 0">{{ inputs.canais }} canal{{ inputs.canais > 1 ? 'is' : '' }} · {{ PRICING.includedCanais }} inclusos</template>
              <template v-else>{{ results.canaisExtras }} × R$ {{ PRICING.canalExtra }} (acima dos {{ PRICING.includedCanais }})</template>
            </span>
          </div>
          <span
            class="text-sm font-bold tabular-nums"
            :class="results.canaisCost > 0 ? 'text-primary-ink' : 'text-muted-foreground'"
          >
            <template v-if="results.hasChatbot && results.canaisCost === 0">Incluso</template>
            <template v-else>{{ formatBRL(results.canaisCost) }}</template>
          </span>
        </div>
        <div class="border-t border-border/30" />

        <!-- Total -->
        <div class="flex items-center justify-between pt-3">
          <span class="text-sm font-bold">Total da plataforma/mês</span>
          <span class="text-2xl sm:text-3xl font-black tabular-nums text-primary-ink">{{ formatBRL(results.total) }}</span>
        </div>
        <p class="flex items-start gap-1.5 text-xs text-muted-foreground pt-1">
          <Info :size="13" class="mt-0.5 shrink-0" />
          Os templates da Meta e o modelo de IA (LLM) são cobrados <strong class="text-foreground">por fora</strong> (veja abaixo) e não entram neste total.
        </p>
      </div>

      <!-- Já vem incluso -->
      <div class="border border-border/60 bg-card rounded-xl p-5 sm:p-6 space-y-5">
        <div>
          <h2 class="text-sm font-medium text-muted-foreground uppercase tracking-wide mb-3">
            Já vem incluso
          </h2>
          <ul class="grid sm:grid-cols-2 gap-2.5 text-sm">
            <li v-for="item in inclusosBase" :key="item" class="flex items-start gap-2">
              <span class="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <Check :size="10" :stroke-width="3" />
              </span>
              <span class="leading-snug">{{ item }}</span>
            </li>
          </ul>
        </div>

        <div
          class="border-t border-border/40 pt-4 transition-opacity"
          :class="results.hasChatbot ? '' : 'opacity-50'"
        >
          <h3 class="text-sm font-medium text-muted-foreground uppercase tracking-wide mb-3 flex flex-wrap items-center gap-2">
            Ativado com {{ PRICING.chatbotTrigger }}+ licenças
            <span
              class="text-[10px] font-medium normal-case tracking-normal px-1.5 py-0.5 rounded"
              :class="results.hasChatbot ? 'text-primary-ink bg-primary/10' : 'text-muted-foreground bg-muted'"
            >
              {{ results.hasChatbot ? 'ativo' : 'inativo' }}
            </span>
          </h3>
          <ul class="grid sm:grid-cols-2 gap-2.5 text-sm">
            <li v-for="item in inclusosAgentes" :key="item" class="flex items-start gap-2">
              <span
                class="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full"
                :class="results.hasChatbot ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'"
              >
                <Check :size="10" :stroke-width="3" />
              </span>
              <span class="leading-snug">{{ item }}</span>
            </li>
          </ul>
        </div>
      </div>

      <!-- CTA Criar conta -->
      <div class="border-2 border-primary bg-primary/5 rounded-xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-4">
        <div class="flex-1">
          <p class="text-base font-bold">Pronto para começar?</p>
          <p class="text-sm text-muted-foreground mt-0.5">
            Crie sua conta e configure tudo em minutos — sem fidelidade.
          </p>
        </div>
        <a
          :href="SIGNUP_URL"
          class="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-lg bg-primary px-6 text-base font-semibold text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg"
        >
          Criar conta
          <ArrowRight :size="18" />
        </a>
      </div>
    </div>
  </div>
</template>
