<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'

const props = withDefaults(defineProps<{
  to: number
  prefix?: string
  suffix?: string
  decimals?: number
  duration?: number
}>(), { prefix: '', suffix: '', decimals: 0, duration: 1600 })

// Inicia no valor final: SSR/estático já entrega o número real (bom p/ SEO e
// sem mismatch de hidratação). No client a animação recomeça do zero.
const current = ref(props.to)
const el = ref<HTMLElement | null>(null)
let frame = 0
let started = false
let observer: IntersectionObserver | null = null

const display = computed(() => {
  const n = current.value.toLocaleString('pt-BR', {
    minimumFractionDigits: props.decimals,
    maximumFractionDigits: props.decimals,
  })
  return `${props.prefix}${n}${props.suffix}`
})

function run() {
  const start = performance.now()
  const tick = (now: number) => {
    const t = Math.min(1, (now - start) / props.duration)
    const eased = 1 - Math.pow(1 - t, 3)
    current.value = props.to * eased
    if (t < 1) frame = requestAnimationFrame(tick)
    else current.value = props.to
  }
  frame = requestAnimationFrame(tick)
}

onMounted(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduce || !el.value) return
  current.value = 0
  observer = new IntersectionObserver((entries) => {
    const entry = entries[0]
    if (!entry?.isIntersecting || started) return
    started = true
    observer?.disconnect()
    run()
  }, { threshold: 0.4 })
  observer.observe(el.value)
})

onBeforeUnmount(() => {
  cancelAnimationFrame(frame)
  observer?.disconnect()
})
</script>

<template>
  <span ref="el">{{ display }}</span>
</template>
