<script setup lang="ts">
import { ref, onMounted, onUnmounted, computed } from 'vue'
import { Menu, X } from 'lucide-vue-next'

const props = withDefaults(defineProps<{ heroTheme?: 'dark' | 'light' }>(), { heroTheme: 'dark' })

const { trackCtaClick } = useTracking()
const smoothTo = useSmoothScroll()
const mobileOpen = ref(false)
const scrolled = ref(false)

const lightHero = computed(() => props.heroTheme === 'light')

// Classes do header no topo (transparente, sobre o hero). Hero claro -> texto escuro.
const topNavClass = computed(() => lightHero.value
  ? 'text-neutral-700 hover:text-neutral-950 hover:bg-black/5 focus-visible:outline-neutral-900'
  : 'text-white/80 hover:text-white hover:bg-white/10 focus-visible:outline-white')
const topToggleClass = computed(() => lightHero.value
  ? 'text-neutral-700 hover:bg-black/5 hover:text-neutral-950 focus-visible:outline-neutral-900'
  : 'text-white/70 hover:bg-white/10 hover:text-white focus-visible:outline-white')
const topCtaClass = computed(() => lightHero.value
  ? 'bg-neutral-900 text-white hover:bg-neutral-800 focus-visible:outline-neutral-900'
  : 'bg-white text-neutral-900 hover:bg-white/90 focus-visible:outline-white')

function onScroll() {
  scrolled.value = window.scrollY > 50
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
})
onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
})

// Navegação simples, sem submenu — apenas home e /calculadora
const menus = [
  { label: 'Funcionalidades', href: '/#solucao' },
  { label: 'Preços', href: '/#pricing' },
  { label: 'Calculadora', href: '/calculadora' },
  { label: 'FAQ', href: '/#faq' },
]

function isHomeAnchor(href: string) {
  return href.startsWith('#')
}

function handleHeaderLinkClick(href: string, event: Event) {
  mobileOpen.value = false
  if (isHomeAnchor(href)) {
    event.preventDefault()
    smoothTo(href)
  }
}

function handleDemoClick(event: Event) {
  trackCtaClick('Falar com especialista', 'header')
  mobileOpen.value = false
  if (window.location.pathname === '/') {
    event.preventDefault()
    const el = document.querySelector('#demo-form')
    el?.dispatchEvent(new CustomEvent('demo:intent', { detail: { intent: 'trial' }, bubbles: true }))
    smoothTo('#demo-form')
  }
}
</script>

<template>
  <header
    class="fixed top-0 z-50 w-full border-b transition-all duration-300"
    :class="scrolled ? 'border-border/50 bg-background/95 backdrop-blur-lg' : 'border-transparent bg-transparent'"
  >
    <div class="max-w-7xl mx-auto flex h-16 items-center justify-between px-4 sm:px-6">
      <!-- Logo white-label — escuro em fundo claro, branco sobre hero escuro -->
      <a href="/" class="flex items-center" aria-label="Página inicial">
        <BrandLogo :variant="scrolled || lightHero ? 'dark' : 'light'" />
      </a>

      <!-- Desktop Nav -->
      <nav class="hidden md:flex items-center gap-1" aria-label="Navegação principal">
        <a
          v-for="menu in menus"
          :key="menu.label"
          :href="menu.href"
          class="rounded-md px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
          :class="scrolled ? 'text-muted-foreground hover:text-foreground hover:bg-accent focus-visible:outline-ring' : topNavClass"
          @click="handleHeaderLinkClick(menu.href, $event)"
        >
          {{ menu.label }}
        </a>
      </nav>

      <!-- Actions -->
      <div class="flex items-center gap-2">
        <a
          href="/#demo-form"
          class="hidden md:inline-flex h-9 items-center rounded-lg px-4 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
          :class="scrolled ? 'bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:outline-primary' : topCtaClass"
          @click="handleDemoClick"
        >
          Falar com especialista
        </a>

        <button
          id="mobile-menu-toggle"
          type="button"
          class="inline-flex h-11 w-11 items-center justify-center rounded-lg transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 md:hidden"
          :class="scrolled ? 'text-muted-foreground hover:bg-accent hover:text-foreground focus-visible:outline-ring' : topToggleClass"
          :aria-label="mobileOpen ? 'Fechar menu' : 'Abrir menu'"
          :aria-expanded="mobileOpen"
          aria-controls="mobile-nav"
          @click="mobileOpen = !mobileOpen"
        >
          <X v-if="mobileOpen" :size="20" />
          <Menu v-else :size="20" />
        </button>
      </div>
    </div>

    <!-- Mobile Nav -->
    <div v-if="mobileOpen" id="mobile-nav" data-lenis-prevent class="border-t border-border/50 bg-background px-4 pb-4 pt-2 md:hidden max-h-[calc(100dvh-4rem)] overflow-y-auto">
      <nav class="flex flex-col gap-1" aria-label="Navegação principal">
        <a
          v-for="menu in menus"
          :key="`m-${menu.label}`"
          :href="menu.href"
          class="inline-flex min-h-11 items-center rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
          @click="handleHeaderLinkClick(menu.href, $event)"
        >
          {{ menu.label }}
        </a>

        <a
          href="/#demo-form"
          class="mt-3 inline-flex h-11 items-center justify-center rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          @click="handleDemoClick"
        >
          Falar com especialista
        </a>
      </nav>
    </div>
  </header>
</template>
