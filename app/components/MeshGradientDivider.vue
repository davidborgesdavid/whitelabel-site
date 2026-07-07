<script setup lang="ts">
import { onMounted, ref } from 'vue'

const canvasRef = ref<HTMLCanvasElement | null>(null)

onMounted(async () => {
  if (!canvasRef.value) return
  const { Gradient } = await import('whatamesh')
  const gradient = new Gradient()
  gradient.initGradient('#mesh-gradient-divider')
})
</script>

<template>
  <div class="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
    <canvas
id="mesh-gradient-divider" ref="canvasRef"
      class="absolute inset-0 h-full w-full opacity-[0.07]" data-transition-in />
    <!-- Fallback gradient blobs -->
    <div
class="absolute -left-1/4 top-1/2 h-[500px] w-[500px] -translate-y-1/2 rounded-full opacity-20 blur-[100px]"
      style="background: oklch(0.87 0 0);" />
    <div
class="absolute -right-1/4 top-1/3 h-[400px] w-[400px] rounded-full opacity-15 blur-[80px]"
      style="background: oklch(0.80 0 0);" />
    <div
class="absolute bottom-0 left-1/3 h-[300px] w-[600px] rounded-full opacity-10 blur-[100px]"
      style="background: oklch(0.74 0 0);" />
  </div>
</template>

<style>
#mesh-gradient-divider {
  --gradient-color-1: #e0e0e0;
  --gradient-color-2: #ededed;
  --gradient-color-3: #fafafa;
  --gradient-color-4: #ffffff;
}

</style>
