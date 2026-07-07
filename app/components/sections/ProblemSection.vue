<script setup lang="ts">
import { Target, DollarSign, TrendingDown } from 'lucide-vue-next'

const { target, isVisible } = useScrollReveal()

const problems = [
  {
    icon: TrendingDown,
    title: 'Você gasta em anúncio e o lead chega frio',
    description: 'O dinheiro vai pra mídia, o lead entra numa planilha que ninguém olha e o vendedor liga horas depois. A venda esfria antes do follow-up.',
  },
  {
    icon: Target,
    title: 'Cada canal num lugar — e nada conversa',
    description: 'WhatsApp num celular, Instagram no DM, site sem chat, CRM numa aba esquecida. O cliente conta a história três vezes e ainda assim alguém perde o pedido.',
  },
  {
    icon: DollarSign,
    title: 'Vendedor improvisa o follow-up',
    description: 'Sem cadência automática, cada vendedor inventa o próprio fluxo. O resultado oscila de mês a mês e a meta vira loteria — sem previsibilidade de caixa.',
  },
]
</script>

<template>
  <section id="problema" ref="target" class="py-20 sm:py-28">
    <div class="text-center transition-all duration-700" :class="isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'">
      <span class="text-sm font-medium text-destructive">O problema</span>
      <h2 class="mt-2 text-3xl font-black tracking-tight sm:text-4xl">
        Você reconhece algum desses cenários?
      </h2>
      <p class="mt-4 text-lg text-muted-foreground">
        Toda empresa que cresce passa pelos mesmos três gargalos antes de organizar comercial.
      </p>
    </div>

    <div class="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      <div
        v-for="(problem, index) in problems"
        :key="problem.title"
        class="group relative rounded-xl border border-border/60 bg-card p-6 transition-all duration-700 hover:border-destructive/30 hover:shadow-lg hover:shadow-destructive/5"
        :class="isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'"
        :style="{ transitionDelay: `${200 + index * 100}ms` }"
      >
        <div class="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-destructive/10 text-destructive transition-transform duration-300 group-hover:scale-110">
          <component :is="problem.icon" :size="20" />
        </div>
        <h3 class="text-lg font-bold">{{ problem.title }}</h3>
        <p class="mt-2 text-sm leading-relaxed text-muted-foreground">{{ problem.description }}</p>
      </div>
    </div>
  </section>
</template>
