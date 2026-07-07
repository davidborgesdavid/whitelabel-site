<script setup lang="ts">
import { ref } from 'vue'

const props = withDefaults(defineProps<{ parallax?: boolean; distance?: number }>(), {
  parallax: false,
  distance: -40,
})

const stage = ref<HTMLElement | null>(null)
const { offset } = useParallax(stage, props.parallax ? props.distance : 0)
</script>

<template>
  <div
    ref="stage"
    class="relative will-change-transform"
    :style="{ transform: `translate3d(0, ${offset}px, 0)` }"
  >
    <!-- Glow de profundidade -->
    <div class="pointer-events-none absolute -inset-6 -z-10 rounded-[32px] bg-gradient-to-tr from-primary/15 via-neutral-400/8 to-transparent blur-3xl" />
    <!-- Moldura elevada -->
    <div class="relative overflow-hidden rounded-2xl border border-border/60 bg-card shadow-2xl">
      <slot />
    </div>
  </div>
</template>
