<script setup lang="ts">
import { onMounted, onUnmounted, ref, type Component } from 'vue'
import {
  BrainCircuit,
  Bot,
  MessagesSquare,
  Workflow,
  LayoutGrid,
  FileText,
  MessageCircle,
  FormInput,
  HelpCircle,
  Send,
  BarChart3,
  Webhook,
  Target,
  Clock,
  TrendingUp,
} from 'lucide-vue-next'
import { homeFaq } from '~/data/homeFaq'

// Schema FAQPage da home — espelha a FaqSection visível
const { faq } = useSchema()
faq(homeFaq)

useHead({ titleTemplate: null })

const { observeSections, observeScrollDepth } = useTracking()

const cleanupScroll = ref<(() => void) | undefined>()
const sectionObserver = ref<IntersectionObserver | undefined>()

onMounted(() => {
  cleanupScroll.value = observeScrollDepth()
  sectionObserver.value = observeSections([
    'solucao', 'integracoes', 'meta-capi',
    'implantacao', 'projecoes', 'faq', 'demo-form',
  ])

  // Mesh gradient WebGL (whatamesh): pesa no main-thread. Só no desktop, sem
  // reduced-motion, e adiado para depois do load (idle) — no mobile fica o
  // fallback CSS estático definido no <style>.
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const isDesktop = window.matchMedia('(min-width: 1024px)').matches
  if (!isDesktop || prefersReduced) return

  const startMesh = async () => {
    const { Gradient } = await import('whatamesh')
    const gradient = new Gradient()
    gradient.initGradient('#hero-mesh-gradient')
  }
  'requestIdleCallback' in window
    ? (window as Window & typeof globalThis).requestIdleCallback(startMesh, { timeout: 2500 })
    : setTimeout(startMesh, 1500)
})

onUnmounted(() => {
  cleanupScroll.value?.()
  sectionObserver.value?.disconnect()
})

interface FeatureBenefit {
  icon: Component
  title: string
  description: string
}

interface SuiteFeature {
  icon: Component
  title: string
  description: string
  mockup: string
  benefits?: FeatureBenefit[]
}

const coreFeatures: SuiteFeature[] = [
  {
    icon: MessagesSquare,
    title: 'Chat ao Vivo com a marca da sua empresa',
    description: 'Widget que você embarca no seu site em uma linha de código. O visitante conversa com o seu time em tempo real e a conversa cai no CRM já vinculada ao contato, à campanha de origem e ao deal.',
    mockup: 'MockupLiveChat',
    benefits: [
      {
        icon: Target,
        title: 'Pega o lead no momento certo',
        description: 'Mensagem proativa nas páginas de maior intenção (preço, contato, checkout). O lead quente fala com vendas antes de esfriar.',
      },
      {
        icon: Clock,
        title: 'Histórico unificado',
        description: 'O atendente abre a conversa já vendo o contato, a origem da campanha e tudo que o lead já fez no seu site.',
      },
      {
        icon: TrendingUp,
        title: 'Conversão mensurável',
        description: 'Cada conversa carrega UTM e ID do anúncio. Você sabe qual campanha de mídia gerou cada venda — não só cada clique.',
      },
    ],
  },
  {
    icon: Send,
    title: 'Disparo em massa via WhatsApp oficial',
    description: 'Fila por funil, etapa e filtro, com templates aprovados pela Meta, agendamento, deduplicação e relatório de entrega por número. Comunicação em escala sem risco de banimento e sem provedor pirata.',
    mockup: 'MockupDisparoMassaResultado',
  },
  {
    icon: Workflow,
    title: 'Automação comercial visual',
    description: 'Treze gatilhos, condições com ramificação e atrasos que respeitam horário comercial. O follow-up que vendedor esquecia vira fluxo automático — todo lead recebe a sequência certa, na hora certa.',
    mockup: 'MockupAutomation',
  },
  {
    icon: LayoutGrid,
    title: 'CRM Kanban com funil sob medida',
    description: 'Pipeline arrastável com filtros avançados, campos customizados e motivo de perda obrigatório em cada deal. Você vê o que está parado, com quem e por quê — antes do mês fechar.',
    mockup: 'MockupKanban',
  },
]

const atendimentoIaFeatures: SuiteFeature[] = [
  {
    icon: BrainCircuit,
    title: 'Agentes que atendem, qualificam e agendam',
    description: 'IA conversacional com a personalidade da sua marca e a base de conhecimento do seu negócio. Tira dúvidas 24h, qualifica o lead pelos seus critérios, cria o deal no CRM e marca reunião no Google Calendar sem o vendedor mexer um dedo.',
    mockup: 'MockupAIAgent',
  },
  {
    icon: Bot,
    title: 'Chatbot visual sem código',
    description: 'Fluxo drag-and-drop pra qualificar lead, responder FAQ e rotear pra equipe certa. Quem mantém é o próprio time de marketing da sua empresa — sem chamar desenvolvedor.',
    mockup: 'MockupChatbotFlow',
  },
  {
    icon: MessageCircle,
    title: 'WhatsApp Web integrado ao CRM',
    description: 'Extensão Chrome que coloca o CRM dentro da janela do WhatsApp. Vendedor cria o deal, muda a etapa do funil e atualiza o cliente sem sair da conversa, em uma única aba do navegador.',
    mockup: 'MockupConecta',
  },
]

const capturaFeatures: SuiteFeature[] = [
  {
    icon: FileText,
    title: 'Landing pages no seu domínio',
    description: 'Editor visual com tracking de Pixel e Google Ads embutido. Você publica direto no domínio da sua empresa, sem desenvolvedor, e cada lead já entra no funil etiquetado por campanha.',
    mockup: 'MockupLandingPage',
  },
  {
    icon: BrainCircuit,
    title: 'Facebook Lead Ads no funil em tempo real',
    description: 'Formulários da Meta caem direto no seu CRM com mapeamento campo a campo. Acaba a planilha entre o anúncio e o atendimento — o lead chega no comercial em segundos, ainda quente.',
    mockup: 'MockupIntegracaoLeadAds',
  },
]

const inteligenciaFeatures: SuiteFeature[] = [
  {
    icon: BarChart3,
    title: 'Dashboards de vendas em tempo real',
    description: 'Resumo do funil, taxa de conversão por etapa, ticket médio, ciclo de venda e detalhe por vendedor. Você abre a reunião mensal já sabendo o que defender e o que ajustar.',
    mockup: 'MockupRelatorioDark',
  },
  {
    icon: HelpCircle,
    title: 'Central de Ajuda com a sua marca',
    description: 'Editor de artigos publicado no domínio da sua empresa, com biblioteca-base já pronta. O cliente tira dúvida sozinho, o suporte responde menos chamado e o time comercial foca em vender.',
    mockup: 'MockupTenantCentralAjuda',
  },
]

const extraFeatures = [
  {
    icon: FormInput,
    title: 'Formulários embarcáveis',
    description: 'Captura em qualquer página do seu site ou parceiros, entrando no CRM já como deal na primeira etapa do funil com a origem rastreada.',
  },
  {
    icon: Webhook,
    title: 'API REST e webhooks',
    description: 'Eventos em tempo real para integrar BI, ERP, financeiro ou ferramentas internas sem depender de Zapier no meio.',
  },
]
</script>

<template>
  <div class="flex min-h-dvh flex-col bg-background text-foreground">
    <SiteHeader hero-theme="light" />
    <main id="main-content" class="flex-1 overflow-x-clip">
      <!-- 1. Hero (LIGHT — mesh prata/cinza neutro) -->
      <div class="relative bg-[#e5e5e5]">
        <canvas
          id="hero-mesh-gradient"
          class="absolute inset-0 h-full w-full"
          style="z-index: 0;"
          data-transition-in
        />
        <div class="relative mx-auto max-w-7xl px-4 sm:px-6" style="z-index: 1;">
          <HeroSectionV2 />
        </div>
      </div>

      <!-- Barra de prova social (LIGHT) -->
      <div class="section section-light">
        <div class="mx-auto max-w-6xl px-4 sm:px-6">
          <SocialProofBar />
        </div>
      </div>

      <!-- 2. Personas (LIGHT) -->
      <div class="section section-light">
        <div class="mx-auto max-w-6xl px-4 sm:px-6">
          <LazyPersonasSection hydrate-on-visible />
        </div>
      </div>

      <!-- 3. Problem (LIGHT) -->
      <div class="section section-light">
        <div class="mx-auto max-w-6xl px-4 sm:px-6">
          <LazyProblemSection hydrate-on-visible />
        </div>
      </div>

      <!-- Vídeo de demonstração (DARK) -->
      <div class="section section-dark">
        <div class="mx-auto max-w-6xl px-4 sm:px-6">
          <LazyDemoVideoSection hydrate-on-visible />
        </div>
      </div>

      <!-- ===== Sub-grupo: Motor de vendas (chat, disparo, automação, CRM) ===== -->
      <div id="solucao" class="section section-dark">
        <div class="mx-auto max-w-6xl px-4 sm:px-6">
          <SuiteSubgroupHeader
            eyebrow="O MOTOR DE VENDAS"
            title="Chat ao vivo, disparo em massa, automação e CRM no mesmo painel."
            description="Da primeira mensagem no WhatsApp ao contrato fechado, sem planilha no meio. Você responde rápido, dispara em escala e enxerga o funil inteiro."
          />
        </div>
      </div>
      <template v-for="(feature, i) in coreFeatures" :key="`core-${feature.title}`">
        <div class="section" :class="feature.mockup === 'MockupKanban' ? 'section-dark' : (i % 2 === 0 ? 'section-light' : 'section-dark')">
          <div class="mx-auto max-w-6xl px-4 sm:px-6">
            <LazySceneCrmKanban hydrate-on-visible v-if="feature.mockup === 'MockupKanban'" />
            <LazySuiteFeatureBlock hydrate-on-visible
              v-else
              :icon="feature.icon"
              :title="feature.title"
              :description="feature.description"
              :mockup="feature.mockup"
              :reverse="i % 2 === 1"
              :index="i + 1"
              kicker="Motor de vendas"
              :benefits="feature.benefits"
            />
          </div>
        </div>
      </template>

      <!-- ===== Sub-grupo: Atendimento com IA ===== -->
      <div class="section section-light">
        <div class="mx-auto max-w-6xl px-4 sm:px-6">
          <SuiteSubgroupHeader
            eyebrow="ATENDIMENTO COM IA"
            title="Bot, IA e humano na mesma caixa de entrada."
            description="Atenda mais clientes, em mais canais, com menos gente. Sua empresa nunca mais perde um lead por falta de resposta."
          />
        </div>
      </div>
      <template v-for="(feature, i) in atendimentoIaFeatures" :key="`ia-${feature.title}`">
        <div class="section" :class="i % 2 === 0 ? 'section-dark' : 'section-light'">
          <div class="mx-auto max-w-6xl px-4 sm:px-6">
            <LazySuiteFeatureBlock hydrate-on-visible
              :icon="feature.icon"
              :title="feature.title"
              :description="feature.description"
              :mockup="feature.mockup"
              :reverse="i % 2 === 1"
              :index="i + 1"
              kicker="Atendimento com IA"
              :benefits="feature.benefits"
            />
          </div>
        </div>
      </template>

      <!-- ===== Sub-grupo: Captura ===== -->
      <div class="section section-light">
        <div class="mx-auto max-w-6xl px-4 sm:px-6">
          <SuiteSubgroupHeader
            eyebrow="CAPTURA"
            title="Landing pages e Lead Ads entrando direto no funil."
            description="O lead nasce dentro do CRM, já etiquetado por campanha e disparando a automação certa."
          />
        </div>
      </div>
      <template v-for="(feature, i) in capturaFeatures" :key="`captura-${feature.title}`">
        <div class="section" :class="i % 2 === 0 ? 'section-dark' : 'section-light'">
          <div class="mx-auto max-w-6xl px-4 sm:px-6">
            <LazySuiteFeatureBlock hydrate-on-visible
              :icon="feature.icon"
              :title="feature.title"
              :description="feature.description"
              :mockup="feature.mockup"
              :reverse="i % 2 === 1"
              :index="i + 1"
              kicker="Captura"
              :benefits="feature.benefits"
            />
          </div>
        </div>
      </template>

      <!-- ===== Sub-grupo: WhatsApp + Meta ===== -->
      <div class="section section-dark">
        <div class="mx-auto max-w-6xl px-4 sm:px-6">
          <SuiteSubgroupHeader
            eyebrow="WHATSAPP + META"
            title="API oficial multi-número e CAPI server-side num lugar só."
            description="O stack que reduz o custo por lead da sua mídia paga e mantém você fora do limbo do banimento."
          />
        </div>
      </div>
      <div class="section section-light">
        <div class="mx-auto max-w-6xl px-4 sm:px-6">
          <LazyWhatsAppApiSection hydrate-on-visible />
        </div>
      </div>
      <div class="section section-dark">
        <div class="mx-auto max-w-6xl px-4 sm:px-6">
          <LazyMetaCapiSection hydrate-on-visible />
        </div>
      </div>

      <!-- ===== Sub-grupo: Inteligência ===== -->
      <div class="section section-light">
        <div class="mx-auto max-w-6xl px-4 sm:px-6">
          <SuiteSubgroupHeader
            eyebrow="INTELIGÊNCIA"
            title="Dashboards em tempo real e Central de Ajuda com a sua marca."
            description="Você vê resultado em número e seu time gasta menos hora respondendo a mesma dúvida três vezes por dia."
          />
        </div>
      </div>
      <template v-for="(feature, i) in inteligenciaFeatures" :key="`inteligencia-${feature.title}`">
        <div class="section" :class="i % 2 === 0 ? 'section-dark' : 'section-light'">
          <div class="mx-auto max-w-6xl px-4 sm:px-6">
            <LazySuiteFeatureBlock hydrate-on-visible
              :icon="feature.icon"
              :title="feature.title"
              :description="feature.description"
              :mockup="feature.mockup"
              :reverse="i % 2 === 1"
              :index="i + 1"
              kicker="Inteligência"
              :benefits="feature.benefits"
            />
          </div>
        </div>
      </template>

      <!-- Extra Features Grid (DARK) -->
      <div class="section section-dark">
        <div class="mx-auto max-w-6xl px-4 sm:px-6 py-16 sm:py-20">
          <div class="grid gap-6 sm:grid-cols-2">
            <div
              v-for="feat in extraFeatures"
              :key="feat.title"
              class="group rounded-xl border border-white/10 bg-white/5 p-5 transition-all hover:border-primary/40 hover:bg-white/[0.07]"
            >
              <div class="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-primary/15 text-primary-ink transition-transform duration-300 group-hover:scale-110">
                <component :is="feat.icon" :size="18" />
              </div>
              <h3 class="font-bold">{{ feat.title }}</h3>
              <p class="mt-1.5 text-sm text-muted-foreground leading-relaxed">{{ feat.description }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Pricing (LIGHT) -->
      <div class="section section-light">
        <div class="mx-auto max-w-6xl px-4 sm:px-6">
          <LazyPricingSection hydrate-on-visible />
        </div>
      </div>

      <!-- Integrations Catalog (DARK) -->
      <div id="integracoes" class="section section-dark">
        <div class="mx-auto max-w-6xl px-4 sm:px-6">
          <LazyIntegrationsSection hydrate-on-visible />
        </div>
      </div>

      <!-- One-Click Deploy (LIGHT) -->
      <div id="implantacao" class="section section-light">
        <div class="mx-auto max-w-6xl px-4 sm:px-6">
          <LazyOneClickDeploySection hydrate-on-visible />
        </div>
      </div>

      <!-- Testimonials (LIGHT) -->
      <div class="section section-light">
        <div class="mx-auto max-w-6xl px-4 sm:px-6">
          <LazyTestimonialsSection hydrate-on-visible />
        </div>
      </div>

      <!-- FAQ (DARK) -->
      <div id="faq" class="section section-dark">
        <div class="mx-auto max-w-6xl px-4 sm:px-6">
          <LazyFaqSection hydrate-on-visible />
        </div>
      </div>

      <!-- Demo Form (DARK — closer dramático antes do footer) -->
      <div class="section section-dark relative">
        <div class="absolute -bottom-20 left-1/4 h-40 w-80 rounded-full opacity-[0.16] blur-[80px]" style="background: oklch(0.90 0 0);" />
        <div class="absolute -top-10 right-1/4 h-32 w-64 rounded-full opacity-[0.12] blur-[60px]" style="background: oklch(0.80 0 0);" />
        <div class="relative mx-auto max-w-6xl px-4 sm:px-6">
          <LazyDemoFormSection hydrate-on-idle
            id="demo-form"
            headline="Pronto pra crescer com clareza?"
            subheadline="Agende uma demonstração gratuita. Durante a call, nosso time já configura sua operação ao vivo — você sai com tudo funcionando e um plano de campanha pronto pra rodar."
          />
        </div>
      </div>
    </main>
    <SiteFooter />
  </div>
</template>

<style>
#hero-mesh-gradient {
  --gradient-color-1: #f5f5f5;
  --gradient-color-2: #d4d4d4;
  --gradient-color-3: #fafafa;
  --gradient-color-4: #a3a3a3;
  /* Fallback estático (mobile / antes do whatamesh pintar no desktop) —
     mesh prata: claro na base, cinza médio embaixo-esquerda, quase branco no topo-direita */
  background:
    radial-gradient(110% 100% at 85% 10%, rgba(250, 250, 250, 0.55), transparent 55%),
    radial-gradient(120% 110% at 10% 95%, rgba(163, 163, 163, 0.65), transparent 60%),
    linear-gradient(160deg, #f5f5f5 0%, #d4d4d4 100%);
}
</style>
