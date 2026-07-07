<script setup lang="ts">
import { PlayCircle } from 'lucide-vue-next'

// PLACEHOLDER vídeo: quando o vídeo estiver gravado, defina `videoUrl`
// (embed do YouTube/Vimeo ou MP4 hospedado) e o player substitui o placeholder.
const videoUrl = ''
</script>

<template>
  <section class="py-16 sm:py-20">
    <div class="mx-auto max-w-3xl text-center">
      <span class="text-xs font-semibold uppercase tracking-wider text-primary-ink">
        Veja funcionando
      </span>
      <h2 class="mt-3 text-balance text-2xl font-black tracking-tight sm:text-3xl">
        Do WhatsApp ao CRM organizado, em 2 minutos.
      </h2>
      <p class="mt-3 text-muted-foreground">
        Conectar o WhatsApp, disparar a primeira campanha e ver o lead cair no funil —
        sem planilha no meio.
      </p>
    </div>

    <div class="mx-auto mt-10 max-w-4xl">
      <div class="relative aspect-video overflow-hidden rounded-2xl border border-border/60 bg-muted/40 shadow-xl">
        <!-- Player real entra aqui quando videoUrl estiver definido -->
        <iframe
          v-if="videoUrl"
          :src="videoUrl"
          class="absolute inset-0 h-full w-full"
          title="Demonstração da plataforma"
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowfullscreen
        />

        <!-- PLACEHOLDER visual enquanto o vídeo não foi capturado -->
        <div
          v-else
          class="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-primary/10 via-transparent to-primary/5 text-center"
        >
          <PlayCircle :size="56" class="text-primary-ink/70" />
          <span class="text-sm font-medium text-muted-foreground">
            Vídeo de demonstração em breve
          </span>
        </div>
      </div>
    </div>
  </section>
</template>
