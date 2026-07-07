<script setup lang="ts">
defineProps<{
  eyebrow: string
  title: string
  description?: string
}>()

const { target, isVisible } = useScrollReveal()
</script>

<template>
  <section ref="target" class="py-10 sm:py-14">
    <div
      class="mx-auto max-w-3xl text-center transition-all duration-700"
      :class="isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'"
    >
      <span class="text-xs font-semibold uppercase tracking-[0.18em] text-primary-ink">{{ eyebrow }}</span>
      <h2 class="mt-3 text-balance text-2xl font-black leading-tight tracking-tight sm:text-3xl lg:text-4xl">
        {{ title }}
      </h2>
      <p
        v-if="description"
        class="mt-3 text-balance text-base text-muted-foreground sm:text-lg"
      >
        {{ description }}
      </p>
    </div>
  </section>
</template>
