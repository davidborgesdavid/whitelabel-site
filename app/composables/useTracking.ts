declare global {
  interface Window {
    dataLayer: Record<string, unknown>[]
  }
}

function push(data: Record<string, unknown>) {
  if (import.meta.server) return
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push(data)
}

export function useTracking() {
  function trackCtaClick(buttonText: string, buttonLocation: string, sectionId?: string) {
    push({
      event: 'cta_click',
      button_text: buttonText,
      button_location: buttonLocation,
      section_id: sectionId || '',
    })
  }

  function trackFormStart() {
    push({
      event: 'form_start',
      form_name: 'demo_request',
    })
  }

  function trackFormSubmit(data: {
    activeClients: number
    newClientsMonthly: number
    utmCampaign?: string
    utmMedium?: string
    utmSource?: string
    utmTerm?: string
  }) {
    push({
      event: 'form_submit',
      form_name: 'demo_request',
      active_clients: data.activeClients,
      new_clients_monthly: data.newClientsMonthly,
      utm_campaign: data.utmCampaign || '',
      utm_medium: data.utmMedium || '',
      utm_source: data.utmSource || '',
      utm_term: data.utmTerm || '',
    })
  }

  function trackFormError(errorMessage: string) {
    push({
      event: 'form_error',
      form_name: 'demo_request',
      error_message: errorMessage,
    })
  }

  function trackSectionView(sectionName: string, sectionIndex: number) {
    push({
      event: 'section_view',
      section_name: sectionName,
      section_index: sectionIndex,
    })
  }

  function trackScrollDepth(percent: number) {
    push({
      event: 'scroll_depth',
      scroll_percent: percent,
    })
  }

  function observeSections(sectionIds: string[]) {
    if (import.meta.server) return

    const observed = new Set<string>()

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const id = entry.target.id
        if (entry.isIntersecting && !observed.has(id)) {
          observed.add(id)
          trackSectionView(id, sectionIds.indexOf(id))
        }
      }
    }, { threshold: 0.3 })

    for (const id of sectionIds) {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    }

    return observer
  }

  function observeScrollDepth() {
    if (import.meta.server) return

    const thresholds = [25, 50, 75, 100]
    const reached = new Set<number>()

    function onScroll() {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      if (docHeight <= 0) return
      const percent = Math.round((scrollTop / docHeight) * 100)

      for (const t of thresholds) {
        if (percent >= t && !reached.has(t)) {
          reached.add(t)
          trackScrollDepth(t)
        }
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }

  return {
    trackCtaClick,
    trackFormStart,
    trackFormSubmit,
    trackFormError,
    trackSectionView,
    trackScrollDepth,
    observeSections,
    observeScrollDepth,
  }
}
