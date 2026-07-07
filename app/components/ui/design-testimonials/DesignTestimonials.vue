<script setup lang="ts">
import { AnimatePresence, Motion } from 'motion-v'
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

interface Props {
  title?: string
  duration?: number
  testimonials: TestimonialItem[]
}

interface TestimonialItem {
  quote: string
  author: string
  role: string
  company: string
}

const { title = 'Depoimentos', testimonials, duration = 6000 } = defineProps<Props>()

const activeIndex = ref(0)

function goNext() {
  activeIndex.value = (activeIndex.value + 1) % testimonials.length
}

function goPrev() {
  activeIndex.value = (activeIndex.value - 1 + testimonials.length) % testimonials.length
}

let timer: number | null = null
onMounted(() => {
  timer = window.setInterval(goNext, duration)
})
onBeforeUnmount(() => {
  if (timer) window.clearInterval(timer)
})

const current = computed(() => testimonials[activeIndex.value])

const paddedIndex = computed(() => String(activeIndex.value + 1).padStart(2, '0'))
</script>

<template>
  <div class="flex flex-col items-center py-8 sm:py-12">
    <!-- Header -->
    <div class="mb-12 text-center">
      <span class="text-sm font-medium text-primary-ink">{{ title }}</span>
      <h2 class="mt-2 text-3xl font-black tracking-tight sm:text-4xl">
        O que nossos parceiros dizem
      </h2>
    </div>

    <!-- Testimonial content -->
    <div class="relative w-full max-w-3xl">
      <!-- Company badge -->
      <div class="flex justify-center mb-6">
        <AnimatePresence mode="wait">
          <Motion
            :key="activeIndex"
            as="span"
            class="text-muted-foreground border-border inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-xs"
            :initial="{ opacity: 0, y: -10 }"
            :animate="{ opacity: 1, y: 0 }"
            :exit="{ opacity: 0, y: 10 }"
            :transition="{ duration: 0.3 }"
          >
            <span class="bg-primary h-1.5 w-1.5 rounded-full" />
            {{ current?.company }}
          </Motion>
        </AnimatePresence>
      </div>

      <!-- Quote -->
      <div class="relative min-h-24 text-center">
        <AnimatePresence mode="wait">
          <Motion
            v-if="current"
            :key="activeIndex"
            as="blockquote"
            class="text-foreground text-2xl leading-relaxed font-light tracking-tight md:text-3xl"
            :initial="{ opacity: 0, y: 20 }"
            :animate="{ opacity: 1, y: 0 }"
            :exit="{ opacity: 0, y: -20 }"
            :transition="{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }"
          >
            "{{ current.quote }}"
          </Motion>
        </AnimatePresence>
      </div>

      <!-- Author -->
      <div class="mt-8 flex flex-col items-center gap-4">
        <AnimatePresence mode="wait">
          <Motion
            v-if="current"
            :key="activeIndex"
            as="div"
            class="flex items-center gap-3 text-center"
            :initial="{ opacity: 0, y: 10 }"
            :animate="{ opacity: 1, y: 0 }"
            :exit="{ opacity: 0, y: -10 }"
            :transition="{ duration: 0.3, delay: 0.1 }"
          >
            <div class="bg-primary h-px w-8" />
            <div>
              <p class="text-foreground text-base font-medium">{{ current.author }}</p>
              <p class="text-muted-foreground text-sm">{{ current.role }}, {{ current.company }}</p>
            </div>
            <div class="bg-primary h-px w-8" />
          </Motion>
        </AnimatePresence>
      </div>

      <!-- Navigation -->
      <div class="mt-8 flex items-center justify-center gap-4">
        <!-- Counter -->
        <span class="text-sm text-muted-foreground font-mono tabular-nums">{{ paddedIndex }} / {{ String(testimonials.length).padStart(2, '0') }}</span>

        <div class="flex items-center gap-2">
          <button
            class="group flex h-10 w-10 items-center justify-center rounded-full border border-border transition-colors hover:bg-accent"
            @click="goPrev"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" class="text-foreground">
              <path d="M10 12L6 8L10 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>

          <button
            class="group flex h-10 w-10 items-center justify-center rounded-full border border-border transition-colors hover:bg-accent"
            @click="goNext"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" class="text-foreground">
              <path d="M6 4L10 8L6 12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
