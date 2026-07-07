<script setup lang="ts">
import { Store, Building2, Users } from 'lucide-vue-next'

const { target, isVisible } = useScrollReveal()

const personas = [
  {
    icon: Store,
    name: 'Pequena empresa',
    description: 'O dono ainda opera junto. Precisa centralizar WhatsApp, Instagram, site e CRM num só lugar pra não perder lead no meio do caminho.',
  },
  {
    icon: Building2,
    name: 'Média empresa',
    description: 'Comercial estruturado, mas sem previsibilidade. Quer mídia paga que vira pipeline, automação que padroniza o follow-up e relatório que mostra o resultado.',
  },
  {
    icon: Users,
    name: 'Empresa com time de vendas estruturado',
    description: 'Precisa de SLA de atendimento, automação que padroniza follow-up e relatório por vendedor. A ferramenta sustenta a operação com cadência e métrica em escala.',
  },
]
</script>

<template>
  <section
    ref="target"
    class="py-16 sm:py-20"
    aria-labelledby="personas-heading"
  >
    <div
      class="text-center transition-all duration-700"
      :class="isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'"
    >
      <h2 id="personas-heading" class="text-3xl font-black tracking-tight sm:text-4xl">
        Pra empresas que querem crescer com método
      </h2>
      <p class="mt-4 text-lg text-muted-foreground">
        Não importa o porte — o que importa é parar de improvisar comercial. A ferramenta cabe na sua operação, do começo do CRM até o disparo em escala.
      </p>
    </div>

    <ul class="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <li
        v-for="(persona, i) in personas"
        :key="persona.name"
        class="group rounded-xl border border-border/60 bg-card p-5 transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/10"
        :class="isVisible ? 'animate-reveal-up' : 'opacity-0'"
        :style="{ animationDelay: `${i * 90}ms` }"
      >
        <div class="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary-ink transition-transform duration-300 group-hover:scale-110">
          <component :is="persona.icon" :size="20" />
        </div>
        <h3 class="font-bold group-hover:text-primary-ink transition-colors">{{ persona.name }}</h3>
        <p class="mt-1.5 text-sm text-muted-foreground leading-relaxed">{{ persona.description }}</p>
      </li>
    </ul>
  </section>
</template>
