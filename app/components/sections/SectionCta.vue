<script setup lang="ts">
import { ArrowRight } from 'lucide-vue-next'

const { trackCtaClick } = useTracking()
const smoothTo = useSmoothScroll()

function scrollTo(href: string) {
  smoothTo(href)
}

function handleClick(e: MouseEvent) {
  const section = (e.target as HTMLElement)?.closest('section')
  trackCtaClick('Falar com Especialista', 'section', section?.id || '')
  scrollTo('#demo-form')
}
</script>

<template>
  <div class="mt-8">
    <a
      href="#demo-form"
      class="group inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-primary px-6 text-base font-medium text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25"
      @click.prevent="handleClick"
    >
      Falar com Especialista
      <ArrowRight :size="18" class="transition-transform group-hover:translate-x-0.5" />
    </a>
  </div>
</template>
