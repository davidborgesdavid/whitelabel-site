<script setup lang="ts">
import { LayoutGrid, TrendingUp } from 'lucide-vue-next'

const { target, isVisible } = useScrollReveal()
</script>

<template>
  <section ref="target" class="py-20 sm:py-28">
    <div class="grid gap-10 lg:grid-cols-12 lg:gap-16">
      <!-- Texto pinado -->
      <div class="lg:col-span-5">
        <div
          class="transition-all duration-700 ease-out lg:sticky lg:top-28"
          :class="isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'"
        >
          <div class="flex items-baseline gap-3">
            <span class="text-5xl font-black leading-none tabular-nums text-primary-ink/25 sm:text-6xl">04</span>
            <span class="text-[11px] font-semibold uppercase tracking-[0.22em] text-primary-ink">Motor de vendas</span>
          </div>

          <h3 class="mt-5 text-3xl font-black leading-tight tracking-tight sm:text-4xl lg:text-[40px]">
            CRM Kanban com o funil
            sob medida.
          </h3>
          <p class="mt-4 max-w-xl text-base text-muted-foreground sm:text-lg leading-relaxed">
            Pipeline arrastável com filtros avançados, campos customizados e motivo de
            perda obrigatório em cada deal. Você vê o que está parado, com quem e por quê
            — antes do mês fechar.
          </p>

          <div class="mt-8 flex items-center gap-3 rounded-xl border border-border/60 bg-card p-4">
            <TrendingUp :size="20" class="text-primary-ink" />
            <div>
              <div class="text-2xl font-black tabular-nums text-primary-ink">
                <CountUp :to="37" suffix="%" />
              </div>
              <div class="text-xs text-muted-foreground">a mais de conversão com funil padronizado</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Mockup que rola ao lado do texto pinado -->
      <div
        class="transition-all duration-700 ease-out lg:col-span-7"
        :class="isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-6'"
        :style="{ transitionDelay: '120ms' }"
      >
        <MockupStage parallax :distance="-28">
          <div class="p-4 sm:p-6">
            <MockupKanban />
          </div>
        </MockupStage>

        <!-- Fragmento de UI flutuando -->
        <div class="relative -mt-6 ml-auto hidden w-fit animate-reveal-up rounded-xl border border-white/15 bg-neutral-900/85 px-4 py-3 shadow-xl backdrop-blur-md sm:flex sm:items-center sm:gap-3">
          <div class="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-neutral-500 text-primary-foreground">
            <LayoutGrid :size="16" />
          </div>
          <div class="text-left">
            <div class="text-xs font-semibold text-white">Deal movido → Ganho</div>
            <div class="text-[10px] text-white/70">Motivo registrado · automação disparada</div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
