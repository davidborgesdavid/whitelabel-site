<script setup lang="ts">
// Logo white-label em texto. Para usar uma imagem, substitua o <span> por um
// <img src="/images/seu-logo.png"> mantendo as mesmas alturas (h-7 sm:h-8).
withDefaults(defineProps<{ variant?: 'dark' | 'light' }>(), { variant: 'dark' })

const { brand } = useAppConfig()
</script>

<template>
  <span
    class="inline-flex items-center gap-2 text-lg font-black tracking-tight sm:text-xl"
    :class="variant === 'light' ? 'text-white' : 'text-neutral-950'"
  >
    <span
      class="inline-flex h-7 w-7 items-center justify-center rounded-md text-sm sm:h-8 sm:w-8"
      :class="variant === 'light' ? 'bg-white text-neutral-950' : 'bg-neutral-950 text-white'"
    >
      {{ brand.name.charAt(0).toUpperCase() }}
    </span>
    {{ brand.name }}
  </span>
</template>
