<script setup lang="ts">
import { computed, ref } from 'vue'
import { ArrowRight, PlayCircle, Sparkles } from 'lucide-vue-next'

const { brand } = useAppConfig()
const { trackCtaClick } = useTracking()
const smoothTo = useSmoothScroll()

// Parallax sutil do mockup conforme o hero rola para fora.
const heroRef = ref<HTMLElement | null>(null)
const { offset: mockupY } = useParallax(heroRef, -56)

// Saída em camadas: a copy sobe mais rápido e esvai no scroll (o mockup já
// tem o parallax acima). Progress 0 no SSR — sem mismatch de hidratação.
const { progress } = useScrollExit(heroRef)
const exitTextStyle = computed(() => ({
  transform: `translate3d(0, ${(progress.value * -64).toFixed(1)}px, 0)`,
  opacity: String(Math.max(0, 1 - progress.value * 1.4).toFixed(3)),
}))

// CTA principal com leve atração magnética ao cursor.
const primaryBtn = ref<HTMLElement | null>(null)
useMagnetic(primaryBtn)

function scrollTo(href: string) {
  smoothTo(href)
}

function emitIntent(intent: string) {
  const el = document.querySelector('#demo-form')
  el?.dispatchEvent(new CustomEvent('demo:intent', { detail: { intent }, bubbles: true }))
}

function handlePrimary() {
  trackCtaClick('Falar com especialista', 'hero')
  emitIntent('demo')
  scrollTo('#demo-form')
}

function handleSecondary() {
  trackCtaClick('Quero testar grátis', 'hero')
  emitIntent('trial')
  scrollTo('#demo-form')
}
</script>

<template>
  <section ref="heroRef" class="relative flex flex-col items-center gap-12 py-20 sm:py-24 lg:gap-16 lg:py-28">
    <!-- Topo: copy + CTAs centralizados (saída em camadas no scroll) -->
    <div class="relative flex w-full flex-col items-center text-center will-change-transform" :style="exitTextStyle">
      <!-- PLACEHOLDER prova social: trocar "+150 empresas" pelo número real -->
      <span class="inline-flex animate-reveal-up items-center gap-2 rounded-full border border-black/10 bg-white/50 px-3 py-1.5 text-xs font-medium text-neutral-800 backdrop-blur-sm">
        <Sparkles :size="14" class="text-primary-ink" />
        +150 empresas já vendem com a {{ brand.name }}
      </span>

      <h1
        class="mt-6 max-w-3xl animate-reveal-up text-balance text-3xl font-black leading-[1.1] tracking-tight text-neutral-950 sm:text-4xl lg:text-5xl xl:text-[52px]"
        style="animation-delay: 100ms;"
      >
        Cresça com clareza.
        <span class="hero-accent">Venda com consistência.</span>
      </h1>

      <p
        class="mt-6 max-w-2xl animate-reveal-up text-lg text-neutral-800 sm:text-xl"
        style="animation-delay: 200ms;"
      >
        Chat ao vivo, disparos em massa, automações e CRM numa
        <strong class="font-semibold text-neutral-950">única ferramenta</strong>.
        Implantação em horas, sem fidelidade.
      </p>

      <div
        class="mt-8 flex animate-reveal-up flex-col gap-3 sm:flex-row sm:items-center sm:justify-center"
        style="animation-delay: 300ms;"
      >
        <a
          href="#demo-form"
          ref="primaryBtn"
          class="group inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-neutral-900 px-6 text-base font-semibold text-white transition-[background,box-shadow,transform] duration-200 ease-out will-change-transform hover:bg-neutral-800 hover:shadow-lg hover:shadow-neutral-900/25 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-900"
          @click.prevent="handlePrimary"
        >
          Falar com especialista
          <ArrowRight :size="18" class="transition-transform group-hover:translate-x-0.5" />
        </a>

        <a
          href="#demo-form"
          class="group inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-black/15 bg-white/50 px-6 text-base font-semibold text-neutral-900 backdrop-blur-sm transition-colors hover:bg-white/70 hover:border-black/25 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-900"
          @click.prevent="handleSecondary"
        >
          <PlayCircle :size="18" class="text-neutral-900" />
          Quero testar grátis
        </a>
      </div>

      <p
        class="mt-5 max-w-xl animate-reveal-up text-sm text-neutral-800"
        style="animation-delay: 320ms;"
      >
        Ativação assistida: a gente conecta seu WhatsApp e coloca sua operação no ar
        <strong class="font-semibold text-neutral-950">junto com você</strong>.
      </p>

      <a
        href="#pricing"
        class="mt-4 inline-flex animate-reveal-up items-center gap-2 rounded-full border border-black/10 bg-white/50 px-4 py-1.5 text-sm text-neutral-800 backdrop-blur-sm transition-colors hover:border-black/25 hover:text-neutral-950"
        style="animation-delay: 350ms;"
        @click.prevent="scrollTo('#pricing')"
      >
        <span class="font-semibold text-neutral-950">A partir de R$ 237/mês</span>
        <span class="text-neutral-500">·</span>
        <span>3 usuários inclusos</span>
        <span class="text-neutral-500">·</span>
        <span>sem fidelidade</span>
      </a>

      <div
        class="mt-10 flex animate-reveal-up flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs text-neutral-700"
        style="animation-delay: 400ms;"
      >
        <span class="inline-flex items-center gap-1.5">
          <span class="inline-block h-1.5 w-1.5 rounded-full bg-neutral-900" />
          Sem fidelidade
        </span>
        <span class="inline-flex items-center gap-1.5">
          <span class="inline-block h-1.5 w-1.5 rounded-full bg-neutral-900" />
          Implantação em horas
        </span>
        <span class="inline-flex items-center gap-1.5">
          <span class="inline-block h-1.5 w-1.5 rounded-full bg-neutral-900" />
          LGPD-ready · hospedado no Brasil
        </span>
      </div>
    </div>

    <!-- Mockup do CRM, centralizado abaixo da copy (parallax sutil no scroll) -->
    <div class="relative w-full will-change-transform" :style="{ transform: `translate3d(0, ${mockupY}px, 0)` }">
    <div class="relative mx-auto w-full max-w-5xl animate-reveal-scale" style="animation-delay: 500ms;">
      <!-- Glow quente envolvendo o mockup -->
      <div class="pointer-events-none absolute -inset-8 -z-10 rounded-[28px] bg-gradient-to-tr from-neutral-400/25 via-neutral-400/15 to-transparent blur-3xl" />
      <div class="pointer-events-none absolute -inset-px -z-10 rounded-[18px] bg-gradient-to-br from-white/30 via-transparent to-white/10" />

      <!-- Frame do mockup -->
      <div class="hero-frame relative overflow-hidden rounded-[16px] border border-black/10 bg-white/60 p-1.5 shadow-2xl backdrop-blur-sm">
        <MockupCrmDark />
      </div>

      <!-- Badge flutuante -->
      <div class="absolute -bottom-4 -left-4 hidden animate-reveal-up rounded-xl border border-white/15 bg-neutral-900/85 px-4 py-3 shadow-xl backdrop-blur-md sm:block" style="animation-delay: 700ms;">
        <div class="flex items-center gap-3">
          <div class="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-neutral-500 text-primary-foreground shadow-lg shadow-primary/30">
            <Sparkles :size="18" />
          </div>
          <div class="text-left">
            <div class="text-xs font-semibold text-white">Tudo num só lugar</div>
            <div class="text-[10px] text-white/75">Chat · Disparo · Automações · CRM · IA</div>
          </div>
        </div>
      </div>
    </div>
    </div>
  </section>
</template>

<style scoped>
.hero-frame {
  background:
    linear-gradient(180deg, rgba(255, 255, 255, 0.7), rgba(255, 255, 255, 0.35)),
    rgba(255, 255, 255, 0.5);
}

</style>
