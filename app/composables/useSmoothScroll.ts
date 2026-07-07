import type Lenis from 'lenis'

// Instância única do Lenis, registrada pelo plugin client.
const lenisHolder: { current: Lenis | null } = { current: null }

export function setLenis(instance: Lenis | null) {
  lenisHolder.current = instance
}

/**
 * Retorna um helper de rolagem suave. Usa o Lenis quando ativo (com offset
 * para compensar o header fixo); cai para scrollIntoView nativo caso contrário
 * (ex.: prefers-reduced-motion, onde o Lenis nem é inicializado).
 */
export function useSmoothScroll() {
  return (target: string | HTMLElement | null, offset = -72) => {
    if (!target) return
    if (lenisHolder.current) {
      lenisHolder.current.scrollTo(target, { offset })
      return
    }
    const el = typeof target === 'string' ? document.querySelector(target) : target
    el?.scrollIntoView({ behavior: 'smooth' })
  }
}
