import { ref, onMounted, onBeforeUnmount, type Ref } from 'vue'

/**
 * Parallax SSR-determinístico: o offset começa em 0 (mesmo valor no SSR e no
 * client → sem mismatch) e atualiza no scroll conforme o alvo sai da viewport.
 * Desligado em prefers-reduced-motion e quando distance é 0.
 */
export function useParallax(target: Ref<HTMLElement | null>, distance = -48) {
  const offset = ref(0)

  function update() {
    const el = target.value
    if (!el) return
    const rect = el.getBoundingClientRect()
    const progress = Math.min(1, Math.max(0, -rect.top / (rect.height || 1)))
    offset.value = progress * distance
  }

  onMounted(() => {
    if (!distance) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    update()
    window.addEventListener('scroll', update, { passive: true })
  })

  onBeforeUnmount(() => window.removeEventListener('scroll', update))

  return { offset }
}
