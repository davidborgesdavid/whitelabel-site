import { onMounted, onBeforeUnmount, type Ref } from 'vue'

/**
 * Efeito "magnético" sutil: o elemento segue levemente o cursor enquanto está
 * sob ele. Ignorado em touch e em prefers-reduced-motion. O retorno suave fica
 * por conta de uma transição CSS no transform do próprio elemento.
 */
export function useMagnetic(el: Ref<HTMLElement | null>, strength = 0.3, max = 7) {
  function onMove(e: MouseEvent) {
    const node = el.value
    if (!node) return
    const rect = node.getBoundingClientRect()
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength
    const cx = Math.max(-max, Math.min(max, dx))
    const cy = Math.max(-max, Math.min(max, dy))
    node.style.transform = `translate(${cx}px, ${cy}px)`
  }

  function reset() {
    if (el.value) el.value.style.transform = ''
  }

  onMounted(() => {
    const node = el.value
    if (!node) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (window.matchMedia('(hover: none)').matches) return
    node.addEventListener('mousemove', onMove)
    node.addEventListener('mouseleave', reset)
  })

  onBeforeUnmount(() => {
    const node = el.value
    if (!node) return
    node.removeEventListener('mousemove', onMove)
    node.removeEventListener('mouseleave', reset)
  })
}
