<script setup lang="ts">
import { Palette, Blocks, BadgeDollarSign, ShieldCheck } from 'lucide-vue-next'

const { target, isVisible } = useScrollReveal()

const pillars = [
  {
    icon: Palette,
    title: 'Marca própria',
    description: 'Logo, cores, domínio personalizado. Tudo com a identidade da sua agência.',
  },
  {
    icon: BadgeDollarSign,
    title: 'Preço livre',
    description: 'A agência define quanto cobrar pelas licenças e fica com a margem. Split automático de receita via Stripe Connect.',
  },
  {
    icon: Blocks,
    title: 'Módulos sob medida',
    description: 'Ativa/desativa funcionalidades por cliente. Cada módulo tem preço independente.',
  },
  {
    icon: ShieldCheck,
    title: 'Suporte invisível',
    description: 'Central de ajuda com a marca da agência. Ninguém sabe quem está por trás.',
  },
]
</script>

<template>
  <section id="white-label" ref="target" class="py-20 sm:py-28">
    <div class="text-center transition-all duration-700" :class="isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'">
      <span class="text-sm font-medium text-primary-ink">White Label</span>
      <h2 class="mt-2 text-3xl font-black tracking-tight sm:text-4xl">
        Sua marca. Seus clientes. Sua precificação.
      </h2>
      <p class="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
        A plataforma opera 100% por trás da sua marca. Cada parceiro customiza cores, logo e domínio.
      </p>
    </div>

    <!-- Floating Cubo icons -->
    <FloatingCuboIcon :size="36" class="absolute right-[5%] top-[10%] animate-float-slow text-primary-ink/20 hidden lg:block" />
    <FloatingCuboIcon :size="28" class="absolute left-[3%] bottom-[15%] animate-float-reverse text-primary-ink/15 hidden lg:block" />

    <div class="mt-12 grid gap-6 sm:grid-cols-2">
      <div
        v-for="(pillar, index) in pillars"
        :key="pillar.title"
        class="group rounded-xl border border-border/60 bg-card p-6 transition-all duration-500 hover:border-primary/30 hover:shadow-md"
        :class="isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'"
        :style="{ transitionDelay: `${200 + index * 100}ms` }"
      >
        <div class="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary-ink transition-transform duration-300 group-hover:scale-110">
          <component :is="pillar.icon" :size="20" />
        </div>
        <h3 class="text-lg font-bold">{{ pillar.title }}</h3>
        <p class="mt-2 text-sm leading-relaxed text-muted-foreground">{{ pillar.description }}</p>
      </div>
    </div>

    <!-- Highlight -->
    <div
      class="mt-12 rounded-xl border border-primary/20 bg-primary/5 p-6 text-center transition-all duration-700 sm:p-8"
      :class="isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'"
      style="transition-delay: 600ms;"
    >
      <p class="text-lg font-bold text-foreground sm:text-xl">
        "Quando o cliente abre a plataforma e vê a marca da sua agência, ele não está usando uma ferramenta — ele está dentro do
        <span class="text-primary-ink">seu ecossistema.</span>
        Trocar de agência significa perder tudo isso."
      </p>
      <p class="mt-2 text-sm text-muted-foreground">
        Sua marca. Seus clientes. Sua precificação.
      </p>
    </div>

    <div class="flex justify-center">
      <SectionCta />
    </div>
  </section>
</template>
