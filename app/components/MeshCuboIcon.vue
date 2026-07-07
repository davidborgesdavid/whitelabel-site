<script setup lang="ts">
import { onMounted, computed } from 'vue'

const props = withDefaults(defineProps<{
  id: string
  size?: number
}>(), {
  size: 120,
})

const canvasId = computed(() => `mesh-cubo-${props.id}`)

const maskSvg = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 174 197'%3E%3Cpath fill='white' fill-rule='evenodd' d='M 94.83 2.16 C 89.84 -0.72 83.7 -0.72 78.71 2.16 L 8.06 43 C 3.09 45.87 0.02 51.17 0 56.91 L 0 138.5 C 0 144.26 3.07 149.57 8.06 152.45 L 78.71 193.24 C 83.7 196.12 89.84 196.12 94.83 193.24 L 165.48 152.45 C 170.47 149.57 173.54 144.26 173.54 138.5 L 173.54 56.91 C 173.56 51.14 170.48 45.8 165.48 42.91 Z M 92 100.45 L 92 143.34 C 92.02 145.64 90.66 147.73 88.54 148.64 C 86.4 149.54 83.93 149.04 82.31 147.38 C 81.27 146.31 80.69 144.87 80.7 143.38 L 80.65 100.47 L 44.2 78.13 C 41.36 76.84 40.1 73.49 41.4 70.65 C 42.69 67.8 46.04 66.55 48.88 67.84 L 49.13 67.96 L 86.4 90.5 L 124.15 67.89 L 124.36 67.81 C 127.23 66.62 130.52 67.95 131.74 70.81 C 132.03 71.5 132.18 72.23 132.18 72.98 C 132.18 73.72 132.04 74.46 131.76 75.15 C 131.23 76.46 130.23 77.53 128.96 78.15 Z'/%3E%3C/svg%3E")`

onMounted(async () => {
  const { Gradient } = await import('whatamesh')
  const gradient = new Gradient()
  gradient.initGradient(`#${canvasId.value}`)
})
</script>

<template>
  <div
class="pointer-events-none" :style="{
    width: `${size}px`,
    height: `${Math.round(size * 1.13)}px`,
    WebkitMaskImage: maskSvg,
    maskImage: maskSvg,
    WebkitMaskSize: '100% 100%',
    maskSize: '100% 100%',
    WebkitMaskRepeat: 'no-repeat',
    maskRepeat: 'no-repeat',
  }">
    <canvas :id="canvasId" class="h-full w-full" data-transition-in />
  </div>
</template>

<style>
[id^="mesh-cubo-"] {
  --gradient-color-1: #d4d4d4;
  --gradient-color-2: #b0b0b0;
  --gradient-color-3: #e5e5e5;
  --gradient-color-4: #cfcfcf;
}
</style>
