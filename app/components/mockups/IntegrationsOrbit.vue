<script setup lang="ts">
import { Zap } from 'lucide-vue-next'

import { computed, ref, onMounted, onUnmounted } from 'vue'

const props = defineProps<{
  integrationLogos?: { src: string; alt: string }[]
}>()

const orbitRef = ref<HTMLElement | null>(null)
const isVisible = ref(false)

const logoCount = computed(() => props.integrationLogos?.length ?? 0)
const angles = computed(() => {
  const count = logoCount.value
  if (count === 0) return []
  return Array.from({ length: count }, (_, i) => (360 / count) * i)
})

const observer = ref<IntersectionObserver | null>(null)

onMounted(() => {
  if (!orbitRef.value) return
  observer.value = new IntersectionObserver(
    ([entry]) => { if (entry) isVisible.value = entry.isIntersecting },
    { threshold: 0.1 },
  )
  observer.value.observe(orbitRef.value)
})

onUnmounted(() => {
  observer.value?.disconnect()
})
</script>

<template>
  <div ref="orbitRef" class="integrations-orbit relative mx-auto h-[340px] w-[340px] sm:h-[380px] sm:w-[380px]" :class="{ 'orbit-paused': !isVisible }">
    <!-- Orbit rings -->
    <div class="orbit-ring orbit-ring-1" />
    <div class="orbit-ring orbit-ring-2" />

    <!-- Connector lines with energy pulse -->
    <svg class="absolute inset-0 w-full h-full z-0" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet">
      <line
        v-for="(angle, i) in angles"
        :key="i"
        x1="50"
        y1="50"
        :x2="(50 + 36 * Math.sin((angle * Math.PI) / 180)).toFixed(3)"
        :y2="(50 - 36 * Math.cos((angle * Math.PI) / 180)).toFixed(3)"
        class="connector-line"
        :style="{ animationDelay: `${i * 0.4}s` }"
      />
      <circle v-for="(angle, i) in angles" :key="'pulse-' + i" class="energy-dot">
        <animateMotion
          :dur="`${2.5 + i * 0.2}s`"
          repeatCount="indefinite"
          :path="`M 50,50 L ${(50 + 36 * Math.sin((angle * Math.PI) / 180)).toFixed(3)},${(50 - 36 * Math.cos((angle * Math.PI) / 180)).toFixed(3)}`"
        />
      </circle>
    </svg>

    <!-- Center: CRM icon with glow -->
    <div class="absolute inset-0 flex items-center justify-center z-10">
      <div class="center-glow" />
      <div
        class="flex h-16 w-16 items-center justify-center rounded-full border-2 border-primary/40 bg-background shadow-xl relative z-10"
      >
        <Zap class="h-8 w-8 text-primary-ink" />
      </div>
    </div>

    <!-- Integration nodes -->
    <div
      v-for="(logo, i) in integrationLogos"
      :key="i"
      class="orbit-node"
      :style="{ '--angle': `${angles[i]}deg`, '--delay': `${i * 0.1}s` }"
    >
      <div class="orbit-icon" :title="logo.alt">
        <NuxtImg :src="logo.src" :alt="logo.alt" width="48" height="48" class="h-6 w-6 object-contain" loading="lazy" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.integrations-orbit {
  position: relative;
}

.orbit-ring {
  position: absolute;
  border-radius: 9999px;
  border: 1.5px dashed var(--border);
}

.orbit-ring-1 {
  inset: 20%;
  animation: orbit-spin 80s linear infinite;
}

.orbit-ring-2 {
  inset: 4%;
  animation: orbit-spin 120s linear infinite reverse;
}

.orbit-node {
  position: absolute;
  top: 50%;
  left: 50%;
  --radius: 155px;
  transform: translate(-50%, -50%) rotate(var(--angle)) translateY(calc(-1 * var(--radius)))
    rotate(calc(-1 * var(--angle)));
  z-index: 10;
  animation: orbit-node-appear 0.6s ease-out backwards;
  animation-delay: var(--delay, 0s);
}

@media (min-width: 640px) {
  .orbit-node {
    --radius: 185px;
  }
}

.orbit-icon {
  display: flex;
  height: 3.25rem;
  width: 3.25rem;
  align-items: center;
  justify-content: center;
  border-radius: 9999px;
  border: 2px solid var(--border);
  background: var(--background);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease;
  animation: orbit-icon-float 4s ease-in-out infinite;
  animation-delay: var(--delay, 0s);
}

.orbit-icon:hover {
  transform: scale(1.2);
  box-shadow: 0 6px 24px color-mix(in oklch, var(--primary) 20%, transparent);
}

.center-glow {
  position: absolute;
  width: 80px;
  height: 80px;
  border-radius: 9999px;
  background: color-mix(in oklch, var(--primary) 15%, transparent);
  filter: blur(20px);
  animation: center-glow-pulse 3s ease-in-out infinite;
}

.connector-line {
  stroke: var(--primary);
  stroke-opacity: 0.2;
  stroke-width: 0.5;
  stroke-dasharray: 2 2;
  animation: connector-dash 3s linear infinite;
}

.energy-dot {
  r: 1.2;
  fill: var(--primary);
  opacity: 0.7;
}

@keyframes orbit-spin {
  to { transform: rotate(360deg); }
}

@keyframes orbit-node-appear {
  from {
    opacity: 0;
    transform: translate(-50%, -50%) rotate(var(--angle)) translateY(0) rotate(calc(-1 * var(--angle))) scale(0);
  }
}

@keyframes orbit-icon-float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-4px); }
}

@keyframes center-glow-pulse {
  0%, 100% { opacity: 0.5; transform: scale(1); }
  50% { opacity: 1; transform: scale(1.3); }
}

@keyframes connector-dash {
  to { stroke-dashoffset: -20; }
}

.orbit-paused,
.orbit-paused * {
  animation-play-state: paused !important;
}

.orbit-paused .energy-dot animateMotion {
  animation-play-state: paused;
}
</style>
