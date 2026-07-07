<script setup lang="ts">
import { Megaphone, Activity, BarChart3, Webhook } from 'lucide-vue-next'

const { target, isVisible } = useScrollReveal()

const integrationLogos = [
  { src: '/images/facebook.webp', alt: 'Facebook' },
  { src: '/images/google.webp', alt: 'Google' },
  { src: '/images/whatsapp.svg', alt: 'WhatsApp' },
  { src: '/images/rd.webp', alt: 'RD Station' },
  { src: '/images/verdata.webp', alt: 'Verdata' },
  { src: '/images/email.webp', alt: 'Email' },
]

const highlights = [
  {
    icon: Megaphone,
    title: 'Facebook Lead Ads',
    description: 'Leads caem direto no pipeline, sem Zapier. Campos mapeados automaticamente.',
  },
  {
    icon: Activity,
    title: 'Facebook CAPI + Google Ads',
    description: 'Conversões do CRM enviadas de volta para otimização de campanhas. Dados server-side.',
  },
  {
    icon: Webhook,
    title: 'WhatsApp nativo',
    description: 'API oficial da Meta, tradicional ou coexistência. Mensagens automáticas dentro do deal, fila de disparo.',
  },
  {
    icon: BarChart3,
    title: 'API + Webhooks',
    description: 'API REST pública, webhooks em tempo real. Integre com qualquer ferramenta.',
  },
]
</script>

<template>
  <section id="integracoes" ref="target" class="py-20 sm:py-28">
    <div class="text-center transition-all duration-700" :class="isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'">
      <span class="text-sm font-medium text-primary-ink">Integrações</span>
      <h2 class="mt-2 text-3xl font-black tracking-tight sm:text-4xl">
        Conectado com as ferramentas que você já usa
      </h2>
      <p class="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
        Integração nativa com os canais e plataformas que fazem parte da operação da sua empresa.
      </p>
    </div>

    <div class="mt-12 grid items-center gap-12 lg:grid-cols-2">
      <!-- Orbit animation -->
      <div class="flex justify-center">
        <IntegrationsOrbit :integration-logos="integrationLogos" />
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
