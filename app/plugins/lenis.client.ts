import Lenis from 'lenis'
import { setLenis } from '~/composables/useSmoothScroll'

// Smooth scroll global (Lenis). Desligado quando o usuário pede menos movimento
// e no mobile (onde o rAF contínuo pesa no main-thread); lá usamos o scroll nativo
// — useSmoothScroll cai para scrollIntoView automaticamente quando o Lenis não está ativo.
export default defineNuxtPlugin(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const isDesktop = window.matchMedia('(min-width: 1024px)').matches
  if (reduce || !isDesktop) return

  const lenis = new Lenis({
    duration: 1.1,
    easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
  })

  const raf = (time: number) => {
    lenis.raf(time)
    requestAnimationFrame(raf)
  }
  requestAnimationFrame(raf)

  setLenis(lenis)

  const nuxt = useNuxtApp()
  nuxt.hook('page:finish', () => lenis.scrollTo(0, { immediate: true }))
})
