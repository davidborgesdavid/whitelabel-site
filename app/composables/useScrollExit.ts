import { ref, onMounted, onBeforeUnmount, type Ref } from 'vue'

/**
 * Progresso de saída do hero (0 = topo, 1 = totalmente fora da viewport).
 * SSR-determinístico: começa em 0 nos dois lados — sem mismatch.
 * Desligado em prefers-reduced-motion.
 */
export function useScrollExit(target: Ref<HTMLElement | null>) {
  const progress = ref(0)

  function update() {
    const el = target.value
    if (!el) return
    const rect = el.getBoundingClientRect()
    progress.value = Math.min(1, Math.max(0, -rect.top / (rect.height || 1)))
  }

  onMounted(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    update()
    window.addEventListener('scroll', update, { passive: true })
  })

  onBeforeUnmount(() => window.removeEventListener('scroll', update))

  return { progress }
}
