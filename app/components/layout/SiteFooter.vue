<script setup lang="ts">
import { ArrowRight, Linkedin, Instagram, Youtube, ShieldCheck } from 'lucide-vue-next'

const { brand } = useAppConfig()

const year = new Date().getFullYear()

const platformLinks = [
  { label: 'Funcionalidades', href: '/#solucao' },
  { label: 'Preços', href: '/#pricing' },
  { label: 'Calculadora de custos', href: '/calculadora' },
  { label: 'Implantação', href: '/#implantacao' },
  { label: 'FAQ', href: '/#faq' },
]

const companyLinks = computed(() => [
  { label: 'Falar com especialista', href: '/#demo-form' },
  { label: `WhatsApp ${brand.whatsappDisplay}`, href: brand.whatsappLink, external: true },
  { label: brand.email, href: `mailto:${brand.email}`, external: true },
])

const openCookiePrefs = () => {
  if (typeof window === 'undefined') return
  window.dispatchEvent(new Event('cubo:cookie-reopen'))
}

const socials = computed(() => [
  { label: 'LinkedIn', href: brand.linkedin, icon: Linkedin },
  { label: 'Instagram', href: brand.instagram, icon: Instagram },
  { label: 'YouTube', href: brand.youtube, icon: Youtube },
].filter(s => s.href))
</script>

<template>
  <footer class="dark relative overflow-hidden bg-background text-foreground">
    <!-- Glow ambient neutro -->
    <div class="pointer-events-none absolute -top-32 left-1/2 h-64 w-[640px] -translate-x-1/2 rounded-full opacity-[0.14] blur-[120px]" style="background: oklch(0.90 0 0);" />
    <div class="pointer-events-none absolute -bottom-24 right-0 h-48 w-[420px] rounded-full opacity-[0.10] blur-[100px]" style="background: oklch(0.80 0 0);" />

    <div class="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:py-24">
      <!-- CTA row -->
      <section class="mb-14 border-b border-white/10 pb-14">
        <h2 class="max-w-2xl text-balance text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
          Pronto para crescer com clareza e vender com consistência?
        </h2>
        <p class="mt-4 max-w-xl text-base text-white/65 sm:text-lg">
          Implantação em horas. Sem fidelidade. A ferramenta que organiza chat ao vivo, disparos em massa, automações e CRM num só lugar.
        </p>
        <a
          href="/#demo-form"
          class="group mt-6 inline-flex h-12 items-center gap-2 rounded-lg bg-white px-6 text-base font-semibold text-neutral-900 transition-[background,box-shadow] duration-200 hover:bg-white/95 hover:shadow-lg hover:shadow-white/15 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          Falar com especialista
          <ArrowRight :size="18" class="transition-transform group-hover:translate-x-0.5" />
        </a>
      </section>

      <!-- Big columns -->
      <section class="grid gap-10 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr]">
        <!-- Brand column -->
        <div class="flex flex-col gap-4">
          <a href="/" class="flex items-center" :aria-label="`${brand.name} — Página inicial`">
            <BrandLogo variant="light" />
          </a>
          <p class="max-w-xs text-sm text-white/60 leading-relaxed">
            {{ brand.tagline }}
          </p>
          <div class="mt-2 flex items-center gap-2 text-xs text-white/55">
            <ShieldCheck :size="14" class="text-white/80" />
            Hospedado no Brasil · Conformidade LGPD
          </div>
          <ul v-if="socials.length" class="mt-3 flex items-center gap-2">
            <li v-for="s in socials" :key="s.label">
              <a
                :href="s.href"
                target="_blank"
                rel="noopener me"
                :aria-label="`${brand.name} no ${s.label}`"
                class="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white/70 transition-colors hover:border-white/30 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <component :is="s.icon" :size="16" />
              </a>
            </li>
          </ul>
        </div>

        <!-- Plataforma -->
        <nav aria-label="Plataforma" class="flex flex-col gap-3 text-sm">
          <h3 class="text-xs font-semibold uppercase tracking-wider text-white/50">Plataforma</h3>
          <ul class="flex flex-col gap-2.5">
            <li v-for="link in platformLinks" :key="link.label">
              <a
                :href="link.href"
                class="text-white/65 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >{{ link.label }}</a>
            </li>
          </ul>
        </nav>

        <!-- Contato -->
        <nav aria-label="Contato" class="flex flex-col gap-3 text-sm">
          <h3 class="text-xs font-semibold uppercase tracking-wider text-white/50">Contato</h3>
          <ul class="flex flex-col gap-2.5">
            <li v-for="link in companyLinks" :key="link.label">
              <a
                :href="link.href"
                :target="link.external ? '_blank' : undefined"
                :rel="link.external ? 'noopener' : undefined"
                class="text-white/65 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >{{ link.label }}</a>
            </li>
            <li>
              <button
                type="button"
                class="text-left text-white/65 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                @click="openCookiePrefs"
              >Preferências de cookies</button>
            </li>
          </ul>
        </nav>
      </section>

      <!-- Bottom bar -->
      <section class="mt-14 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
        <p>© {{ year }} {{ brand.name }}. Todos os direitos reservados.</p>
        <p class="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span>{{ brand.whatsappDisplay }}</span>
          <span aria-hidden="true">·</span>
          <span>Brasil</span>
        </p>
      </section>

      <!-- Wordmark gigante -->
      <div aria-hidden="true" class="pointer-events-none mt-12 select-none overflow-hidden text-center">
        <span class="bg-gradient-to-b from-white/8 via-white/3 to-transparent bg-clip-text text-[clamp(72px,16vw,220px)] font-black leading-none tracking-tighter text-transparent">
          {{ brand.name.toLowerCase() }}
        </span>
      </div>
    </div>
  </footer>
</template>
