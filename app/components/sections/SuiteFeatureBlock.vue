<script setup lang="ts">
import { computed, type Component } from 'vue'

interface Benefit {
  icon: Component
  title: string
  description: string
}

const props = withDefaults(defineProps<{
  icon: Component
  title: string
  description: string
  mockup: string
  reverse?: boolean
  benefits?: Benefit[]
  index?: number
  kicker?: string
}>(), {
  reverse: false,
  benefits: () => [],
  index: 0,
  kicker: '',
})

const { target, isVisible } = useScrollReveal()

const indexLabel = computed(() => String(props.index).padStart(2, '0'))
</script>

<template>
  <section ref="target" class="py-20 sm:py-28">
    <div class="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
      <!-- Coluna de texto -->
      <div
        class="transition-all duration-700 ease-out lg:col-span-5"
        :class="[
          reverse ? 'lg:order-2 lg:col-start-8' : 'lg:order-1',
          isVisible ? 'opacity-100 translate-x-0' : reverse ? 'opacity-0 translate-x-6' : 'opacity-0 -translate-x-6',
        ]"
      >
        <div class="flex items-baseline gap-3">
          <span class="text-5xl font-black leading-none tabular-nums text-primary-ink/25 sm:text-6xl">{{ indexLabel }}</span>
          <span v-if="kicker" class="text-[11px] font-semibold uppercase tracking-[0.22em] text-primary-ink">{{ kicker }}</span>
        </div>

        <h3 class="mt-5 text-3xl font-black leading-tight tracking-tight sm:text-4xl lg:text-[40px]">
          {{ title }}
        </h3>
        <p class="mt-4 max-w-xl text-base text-muted-foreground sm:text-lg leading-relaxed">
          {{ description }}
        </p>

        <ul
          v-if="benefits.length"
          class="mt-8 divide-y divide-border/60 border-y border-border/60"
        >
          <li v-for="b in benefits" :key="b.title" class="flex gap-3 py-4">
            <component :is="b.icon" :size="18" class="mt-0.5 flex-none text-primary-ink" />
            <div>
              <h4 class="text-sm font-bold leading-tight">{{ b.title }}</h4>
              <p class="mt-1 text-sm text-muted-foreground leading-relaxed">{{ b.description }}</p>
            </div>
          </li>
        </ul>
      </div>

      <!-- Coluna do mockup -->
      <div
        class="transition-all duration-700 ease-out lg:col-span-7"
        :class="[
          reverse ? 'lg:order-1' : 'lg:order-2',
          isVisible ? 'opacity-100 translate-x-0' : reverse ? 'opacity-0 -translate-x-6' : 'opacity-0 translate-x-6',
        ]"
        :style="{ transitionDelay: '120ms' }"
      >
        <MockupStage parallax :distance="-36">
          <div class="p-4 sm:p-6">
            <MockupAIAgent v-if="mockup === 'MockupAIAgent'" />
            <MockupChatbotFlow v-if="mockup === 'MockupChatbotFlow'" />
            <MockupLiveChat v-if="mockup === 'MockupLiveChat'" />
            <MockupAutomation v-if="mockup === 'MockupAutomation'" />
            <MockupKanban v-if="mockup === 'MockupKanban'" />
            <MockupLandingPage v-if="mockup === 'MockupLandingPage'" />
            <MockupConecta v-if="mockup === 'MockupConecta'" />
            <MockupCanais v-if="mockup === 'MockupCanais'" />
            <MockupDisparoMassaResultado v-if="mockup === 'MockupDisparoMassaResultado'" />
            <MockupRelatorioDark v-if="mockup === 'MockupRelatorioDark'" />
            <MockupTenantCentralAjuda v-if="mockup === 'MockupTenantCentralAjuda'" />
            <MockupIntegracaoLeadAds v-if="mockup === 'MockupIntegracaoLeadAds'" />
            <MockupDisparoMassa v-if="mockup === 'MockupDisparoMassa'" />
            <MockupIntegracaoCapi v-if="mockup === 'MockupIntegracaoCapi'" />
            <MockupRelatorioLight v-if="mockup === 'MockupRelatorioLight'" />
            <MockupTenantModulos v-if="mockup === 'MockupTenantModulos'" />
          </div>
        </MockupStage>
      </div>
    </div>
  </section>
</template>
