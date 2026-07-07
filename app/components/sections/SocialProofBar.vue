<script setup lang="ts">
// PLACEHOLDER prova social: substituir os valores de `stats` pelos números reais.
const stats = [
  { to: 150, prefix: '+', suffix: '', decimals: 0, label: 'empresas operando' },
  { to: 3.2, prefix: '+', suffix: 'M', decimals: 1, label: 'mensagens enviadas/mês' },
  { to: 92, prefix: '', suffix: '%', decimals: 0, label: 'de retenção mensal' },
]
</script>

<template>
  <ul class="flex flex-wrap items-center justify-center gap-x-10 gap-y-6 py-10 text-center">
    <li
      v-for="(stat, i) in stats"
      :key="stat.label"
      class="flex animate-reveal-up flex-col items-center"
      :style="{ animationDelay: `${i * 90}ms` }"
    >
      <span class="text-3xl font-black tracking-tight text-primary-ink tabular-nums sm:text-4xl">
        <CountUp
          :to="stat.to"
          :prefix="stat.prefix"
          :suffix="stat.suffix"
          :decimals="stat.decimals"
        />
      </span>
      <span class="mt-1 text-sm text-muted-foreground">{{ stat.label }}</span>
    </li>
  </ul>
</template>
