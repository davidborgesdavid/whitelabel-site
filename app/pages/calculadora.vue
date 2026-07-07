<script setup lang="ts">
import { onMounted } from 'vue'
import { Calculator } from 'lucide-vue-next'

const { brand } = useAppConfig()
const title = `Calculadora de custos — ${brand.name}`
const description = 'Veja em uma tela quanto custa operar a plataforma: licenças, IA e canais. Entenda também as tarifas de template da Meta antes de criar sua conta.'

useHead({
  title,
  meta: [
    { name: 'description', content: description },
    { property: 'og:title', content: title },
    { property: 'og:description', content: description },
  ],
})

onMounted(() => {
  // Mesh vibrante (mesmo padrão dos heros): só desktop, sem reduced-motion,
  // adiado para idle — mobile fica com o fallback CSS estático.
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const isDesktop = window.matchMedia('(min-width: 1024px)').matches
  if (!isDesktop || prefersReduced) return

  const startMesh = async () => {
    const { Gradient } = await import('whatamesh')
    const gradient = new Gradient()
    gradient.initGradient('#calc-mesh')
  }
  if ('requestIdleCallback' in window) {
    window.requestIdleCallback(startMesh, { timeout: 2500 })
    return
  }
  setTimeout(startMesh, 1500)
})
</script>

<template>
  <div class="min-h-screen bg-background text-foreground">
    <SiteHeader hero-theme="light" />

    <!-- Faixa hero (mesh prata/cinza neutro) -->
    <div class="relative overflow-x-clip bg-[#e5e5e5]">
      <canvas
        id="calc-mesh"
        class="absolute inset-0 h-full w-full"
        style="z-index: 0;"
        data-transition-in
      />
      <div class="relative mx-auto max-w-7xl px-4 sm:px-6 pt-24 pb-10 sm:pt-28 sm:pb-12" style="z-index: 1;">
        <div class="flex items-center gap-2 text-neutral-800 mb-2">
          <Calculator :size="20" />
          <span class="text-sm font-semibold tracking-wide uppercase">Calculadora de custos</span>
        </div>
        <h1 class="text-2xl sm:text-3xl font-black text-neutral-950">
          Quanto custa operar com a <span class="hero-accent">{{ brand.name }}?</span>
        </h1>
        <p class="mt-2 text-neutral-800 max-w-2xl">
          Ajuste a sua operação e veja, em uma tela, todos os custos do plano —
          mais as tarifas de envio da Meta que você precisa conhecer.
        </p>
      </div>
    </div>

    <main id="main-content" class="max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-14 sm:pt-12 sm:pb-20">
      <!-- Calculadora -->
      <CostCalculator />

      <!-- Custos cobrados por fora (Meta + LLM) -->
      <div class="mt-12 sm:mt-16">
        <ExternalCosts />
      </div>
    </main>

    <SiteFooter />
  </div>
</template>

<style scoped>
#calc-mesh {
  --gradient-color-1: #f5f5f5;
  --gradient-color-2: #d4d4d4;
  --gradient-color-3: #fafafa;
  --gradient-color-4: #a3a3a3;
  /* Fallback estático (mobile / antes do whatamesh pintar no desktop) */
  background:
    radial-gradient(110% 100% at 85% 10%, rgba(250, 250, 250, 0.55), transparent 55%),
    radial-gradient(120% 110% at 10% 95%, rgba(163, 163, 163, 0.65), transparent 60%),
    linear-gradient(160deg, #f5f5f5 0%, #d4d4d4 100%);
}
</style>
