<script setup lang="ts">
import { MessageSquare, Bot, Zap, Shield } from 'lucide-vue-next'

const { target, isVisible } = useScrollReveal()

const highlights = [
  {
    icon: MessageSquare,
    title: 'Disparo em massa inteligente',
    description: 'Fila de disparo com deduplicação, variáveis dinâmicas e controle de velocidade. Sem risco de banimento.',
  },
  {
    icon: Bot,
    title: 'Chatbot + Humano',
    description: 'Bot qualifica e o humano fecha. Transferência automática quando o lead pede atendimento real.',
  },
  {
    icon: Zap,
    title: 'Automações por WhatsApp',
    description: 'Envio automático de mensagens baseado em gatilhos do CRM: mudança de estágio, criação de deal, agendamento.',
  },
  {
    icon: Shield,
    title: 'Conformidade e segurança',
    description: 'API oficial com criptografia end-to-end. Templates aprovados pela Meta. Histórico completo no CRM.',
  },
]
</script>

<template>
  <section ref="target" class="py-20 sm:py-28">
    <div
      class="text-center transition-all duration-700"
      :class="isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'"
    >
      <span class="text-sm font-medium text-primary-ink">WhatsApp</span>
      <h2 class="mt-2 text-3xl font-black tracking-tight sm:text-4xl">
        WhatsApp integrado de verdade. API oficial da Meta, tradicional ou coexistência.
      </h2>
      <p class="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
        Conexão 100% via API oficial da Meta: no modelo tradicional o número fica exclusivo no painel; no modo coexistência o mesmo número segue no app do celular e na API ao mesmo tempo.
      </p>
    </div>

    <div class="mt-12 grid items-center gap-12 lg:grid-cols-[1.4fr_1fr]">
      <!-- Mockup Canais -->
      <div
        class="transition-all duration-700"
        :class="isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'"
        :style="{ transitionDelay: '200ms' }"
      >
        <MockupCanais />
      </div>

      <!-- Feature highlights -->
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
      </div>

        <SectionCta class="ml-14" />
    </div>
  </section>
</template>
