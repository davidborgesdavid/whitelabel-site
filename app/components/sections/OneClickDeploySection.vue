<script setup lang="ts">
import { Layers, ListChecks, LifeBuoy, Rocket, Copy, Zap } from 'lucide-vue-next'

const { target, isVisible } = useScrollReveal()

const highlights = [
  {
    icon: Layers,
    title: 'Templates por vertical',
    description: 'Fluxos comerciais já desenhados pra serviços, e-commerce, indústria, saúde e educação. Importa, ajusta os campos e já começa a rodar.',
  },
  {
    icon: ListChecks,
    title: 'Setup guiado por checklist',
    description: 'Cada item leva direto pra tela que você precisa configurar: WhatsApp, pixel, automação, formulário. Sem se perder no menu.',
  },
  {
    icon: LifeBuoy,
    title: 'Onboarding assistido opcional',
    description: 'Se preferir, contrate o serviço de implantação assistida e configuramos tudo ao vivo com você na call. Add-on, não obrigatório.',
  },
  {
    icon: Rocket,
    title: 'Resultado desde o primeiro lead',
    description: 'Landing publicada, automação rodando e follow-up no piloto automático. Você começa a colher o resultado já na primeira semana.',
  },
]
</script>

<template>
  <section id="implantacao" ref="target" class="py-20 sm:py-28">
    <div
      class="text-center transition-all duration-700"
      :class="isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'"
    >
      <span class="text-sm font-medium text-primary-ink">Implantação</span>
      <h2 class="mt-2 text-3xl font-black tracking-tight sm:text-4xl">
        No ar em horas, sem depender de TI
      </h2>
      <p class="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
        Templates de funil e automação prontos pra sua vertical. Você importa contatos, conecta WhatsApp e começa a operar — sozinho ou com onboarding assistido opcional.
      </p>
    </div>

    <div class="mt-12 grid items-center gap-12 lg:grid-cols-2">
      <!-- Visual card -->
      <div
        class="flex justify-center transition-all duration-700"
        :class="isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'"
        :style="{ transitionDelay: '200ms' }"
      >
        <div class="relative w-full max-w-sm rounded-2xl border bg-card p-8 shadow-xl">
          <!-- Source config card -->
          <div class="rounded-xl border border-primary/20 bg-primary/5 p-4">
            <div class="flex items-center gap-3 mb-3">
              <div class="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary-ink">
                <Copy :size="16" />
              </div>
              <div>
                <p class="text-sm font-bold">Template da plataforma</p>
                <p class="text-xs text-muted-foreground">Pronto pra sua vertical</p>
              </div>
            </div>
            <div class="flex flex-wrap gap-1.5">
              <span class="rounded-full bg-primary/10 px-2.5 py-0.5 text-[10px] font-medium text-primary-ink">3 pipelines</span>
              <span class="rounded-full bg-primary/10 px-2.5 py-0.5 text-[10px] font-medium text-primary-ink">5 automações</span>
              <span class="rounded-full bg-primary/10 px-2.5 py-0.5 text-[10px] font-medium text-primary-ink">2 chatbots</span>
              <span class="rounded-full bg-primary/10 px-2.5 py-0.5 text-[10px] font-medium text-primary-ink">4 landing pages</span>
            </div>
          </div>

          <!-- Arrow -->
          <div class="flex flex-col items-center gap-1 py-3">
            <div class="h-6 w-px bg-gradient-to-b from-primary/40 to-primary/40"/>
            <div class="flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary-ink border border-primary/20">
              <Zap :size="12" />
              1 clique
            </div>
            <div class="h-6 w-px bg-gradient-to-b from-primary/40 to-primary/20"/>
          </div>

          <!-- Target cards -->
          <div class="flex flex-col gap-2">
            <div
              v-for="client in ['Sua operação', 'Campanhas ativas', 'Time treinado']"
              :key="client"
              class="flex items-center gap-3 rounded-lg border border-border/60 bg-muted/30 px-3 py-2"
            >
              <span class="relative flex h-2 w-2">
                <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75 motion-reduce:hidden"/>
                <span class="relative inline-flex h-2 w-2 rounded-full bg-neutral-900"/>
              </span>
              <span class="text-xs font-medium">{{ client }}</span>
              <span class="ml-auto text-[10px] text-primary-ink font-medium">Pronto</span>
            </div>
          </div>

          <!-- Decorative blur -->
          <div class="pointer-events-none absolute -bottom-6 -right-6 h-32 w-32 rounded-full bg-primary/10 blur-2xl"/>
          <div class="pointer-events-none absolute -top-6 -left-6 h-24 w-24 rounded-full bg-primary/10 blur-2xl"/>
        </div>
      </div>

      <!-- Highlights -->
      <div class="flex flex-col gap-6">
        <div
          v-for="(highlight, index) in highlights"
          :key="highlight.title"
          class="group flex gap-4 transition-all duration-500"
          :class="isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-6'"
          :style="{ transitionDelay: `${300 + index * 100}ms` }"
        >
          <div class="flex-none inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary-ink transition-transform duration-300 group-hover:scale-110">
            <component :is="highlight.icon" :size="20" />
          </div>
          <div>
            <h3 class="font-bold">{{ highlight.title }}</h3>
            <p class="mt-1 text-sm text-muted-foreground leading-relaxed">{{ highlight.description }}</p>
          </div>
        </div>

        <SectionCta class="ml-14" />
      </div>
    </div>
  </section>
</template>
