<script setup lang="ts">
import { onMounted, ref, computed } from 'vue'

const props = withDefaults(defineProps<{
  id: string
  width?: string
  height?: string
  opacity?: string
  clipPath?: string
}>(), {
  width: '600px',
  height: '600px',
  opacity: '0.18',
  clipPath: 'blob-1',
})

const canvasId = computed(() => `mesh-blob-${props.id}`)
const canvasRef = ref<HTMLCanvasElement | null>(null)

const clipPaths: Record<string, string> = {
  'blob-1': 'polygon(30% 0%, 70% 0%, 100% 30%, 95% 70%, 70% 100%, 30% 95%, 0% 70%, 5% 30%)',
  'blob-2': 'polygon(20% 5%, 80% 0%, 95% 25%, 100% 65%, 75% 95%, 25% 100%, 0% 70%, 5% 25%)',
  'blob-3': 'polygon(40% 0%, 90% 10%, 100% 40%, 85% 80%, 50% 100%, 10% 85%, 0% 50%, 15% 15%)',
  'wave': 'polygon(0% 20%, 15% 8%, 35% 15%, 55% 5%, 75% 12%, 100% 0%, 100% 80%, 85% 92%, 65% 85%, 45% 95%, 25% 88%, 0% 100%)',
}

const clipStyle = computed(() => clipPaths[props.clipPath] ?? props.clipPath)

onMounted(async () => {
  if (!canvasRef.value) return
  const { Gradient } = await import('whatamesh')
  const gradient = new Gradient()
  gradient.initGradient(`#${canvasId.value}`)
})
</script>

<template>
  <div
    class="pointer-events-none"
    :style="{
      width,
      height,
      clipPath: clipStyle,
      opacity,
    }"
  >
    <canvas
      :id="canvasId"
      ref="canvasRef"
      class="h-full w-full"
      data-transition-in
    />
  </div>
</template>
