<script setup lang="ts">
import { Send, BarChart3, Crosshair, Settings } from 'lucide-vue-next'

const { target, isVisible } = useScrollReveal()

const highlights = [
  {
    icon: Send,
    title: 'Conversões server-side',
    description: 'Movimentações no CRM enviam eventos de volta para a Meta automaticamente. Sem depender de pixel no navegador.',
  },
  {
    icon: BarChart3,
    title: 'Otimização de campanhas',
    description: 'O algoritmo da Meta recebe dados reais de vendas, melhorando a inteligência de entrega dos anúncios dos seus clientes.',
  },
  {
    icon: Crosshair,
    title: 'Atribuição precisa',
    description: 'Saiba exatamente qual campanha, conjunto e anúncio gerou cada venda no pipeline.',
  },
  {
    icon: Settings,
    title: 'Setup sem código',
    description: 'Configuração nativa no painel. Sem GTM, sem developers, sem Zapier.',
  },
]
</script>

<template>
  <section id="meta-capi" ref="target" class="py-20 sm:py-28">
    <div
      class="text-center transition-all duration-700"
      :class="isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'"
    >
      <span class="text-sm font-medium text-primary-ink">Meta CAPI</span>
      <h2 class="mt-2 text-3xl font-black tracking-tight sm:text-4xl">
        Conversões do CRM direto para a Meta. Automaticamente.
      </h2>
      <p class="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
        Cada movimentação no pipeline envia eventos server-side para o Meta Ads, melhorando a inteligência das campanhas dos seus clientes.
      </p>
    </div>

    <div class="mt-12 grid items-center gap-12 lg:grid-cols-[1.4fr_1fr]">
      <!-- Mockup CAPI -->
      <div
        class="transition-all duration-700"
        :class="isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'"
        :style="{ transitionDelay: '200ms' }"
      >
        <MockupIntegracaoCapi />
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
