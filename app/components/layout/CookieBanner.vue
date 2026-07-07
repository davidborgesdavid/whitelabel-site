<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { Cookie, X } from 'lucide-vue-next'

const STORAGE_KEY = 'site_cookie_consent_v1'
// NÃO renomear: o footer dispara este evento para reabrir o banner
const REOPEN_EVENT = 'cubo:cookie-reopen'
type Consent = 'granted' | 'denied'

const visible = ref(false)

const applyConsent = (state: Consent) => {
  if (typeof window === 'undefined') return
  const w = window as unknown as { gtag?: (...args: unknown[]) => void; dataLayer?: unknown[] }
  const gtag = w.gtag ?? ((...args: unknown[]) => {
    w.dataLayer = w.dataLayer ?? []
    w.dataLayer.push(args)
  })
  gtag('consent', 'update', {
    ad_storage: state,
    ad_user_data: state,
    ad_personalization: state,
    analytics_storage: state,
  })
}

const decide = (state: Consent) => {
  try {
    localStorage.setItem(STORAGE_KEY, state)
  } catch {
    // ignore — storage indisponível (modo privado iOS, etc)
  }
  applyConsent(state)
  visible.value = false
}

const reopen = () => {
  visible.value = true
}

onMounted(() => {
  const saved = (() => {
    try {
      return localStorage.getItem(STORAGE_KEY) as Consent | null
    } catch {
      return null
    }
  })()
  if (saved === 'granted' || saved === 'denied') {
    applyConsent(saved)
  } else {
    visible.value = true
  }
  window.addEventListener(REOPEN_EVENT, reopen)
})

onBeforeUnmount(() => {
  if (typeof window !== 'undefined') {
    window.removeEventListener(REOPEN_EVENT, reopen)
  }
})
</script>

<template>
  <Transition
    enter-active-class="transition duration-300 ease-out"
    enter-from-class="translate-y-6 opacity-0"
    enter-to-class="translate-y-0 opacity-100"
    leave-active-class="transition duration-200 ease-in"
    leave-from-class="translate-y-0 opacity-100"
    leave-to-class="translate-y-6 opacity-0"
  >
    <div
      v-if="visible"
      role="dialog"
      aria-modal="false"
      aria-label="Aviso sobre cookies"
      class="fixed inset-x-0 bottom-0 z-[60] px-3 pb-3 sm:px-6 sm:pb-6"
    >
      <div class="mx-auto flex max-w-5xl flex-col gap-2.5 rounded-xl border border-border bg-background/95 p-3 shadow-2xl backdrop-blur-md sm:flex-row sm:items-center sm:gap-6 sm:rounded-2xl sm:p-6">
        <div class="flex items-start gap-3 sm:flex-1">
          <span class="mt-0.5 hidden h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary-ink sm:inline-flex">
            <Cookie :size="18" aria-hidden="true" />
          </span>
          <div class="text-xs leading-snug text-muted-foreground sm:text-sm sm:leading-relaxed">
            <p class="hidden font-medium text-foreground sm:block">Usamos cookies para melhorar sua experiência.</p>
            <!-- Se você tiver uma página de Política de Privacidade, adicione o link aqui -->
            <p aria-live="polite" class="sm:mt-1">
              <span class="sm:hidden">
                Usamos cookies para melhorar o site.
              </span>
              <span class="hidden sm:inline">
                Usamos cookies próprios e de analytics para entender como você navega e melhorar o site. Você pode aceitar todos ou recusar os opcionais.
              </span>
            </p>
          </div>
        </div>

        <div class="flex flex-row items-center gap-2">
          <button
            type="button"
            class="inline-flex h-9 flex-1 items-center justify-center rounded-lg border border-border bg-background px-4 text-sm font-semibold text-foreground transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:h-10 sm:flex-none"
            @click="decide('denied')"
          >
            <span class="sm:hidden">Recusar</span>
            <span class="hidden sm:inline">Recusar opcionais</span>
          </button>
          <button
            type="button"
            class="inline-flex h-9 flex-1 items-center justify-center rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground transition-[background,box-shadow] hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:h-10 sm:flex-none"
            @click="decide('granted')"
          >
            <span class="sm:hidden">Aceitar</span>
            <span class="hidden sm:inline">Aceitar todos</span>
          </button>
          <button
            type="button"
            aria-label="Fechar e recusar cookies opcionais"
            class="hidden h-10 w-10 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground sm:inline-flex"
            @click="decide('denied')"
          >
            <X :size="16" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  </Transition>
</template>
