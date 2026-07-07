<script setup lang="ts">
import { X, Check, TrendingUp, TrendingDown, ArrowRight } from 'lucide-vue-next'

const { target, isVisible } = useScrollReveal()

const rows = [
  { aspect: 'Modelo de negócio',  traditional: 'Vende serviço',                          cubo: 'Vende serviço + tecnologia' },
  { aspect: 'Receita',            traditional: 'Por projeto, sem recorrência',           cubo: 'Recorrente por licença vendida' },
  { aspect: 'Plataforma do cliente', traditional: 'Indica ferramenta de terceiros',     cubo: 'Oferece plataforma com a sua marca' },
  { aspect: 'Retenção',           traditional: 'Cliente troca de agência com facilidade', cubo: 'Trocar = perder pipeline, automações e histórico' },
  { aspect: 'Margem',             traditional: 'Apertada, escala via mais gente',        cubo: 'Escalável: mais clientes, mesma equipe' },
  { aspect: 'Diferencial',        traditional: 'Mesmo serviço de 10 mil agências',       cubo: 'Plataforma própria, impossível de copiar' },
  { aspect: 'Visibilidade do funil', traditional: 'Não sabe o que acontece após o lead', cubo: 'Vê o funil inteiro, prova ROI ao cliente' },
  { aspect: 'Stack do cliente',   traditional: '5–10 assinaturas separadas',             cubo: 'Uma suite integrada com a sua marca' },
]
</script>

<template>
  <section ref="target" class="py-20 sm:py-28">
    <!-- Header editorial -->
    <div
      class="mx-auto max-w-3xl text-center transition-all duration-700"
      :class="isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'"
    >
      <span class="text-sm font-medium text-primary-ink">A tese</span>
      <h2 class="mt-2 text-balance text-3xl font-black leading-[1.15] tracking-tight sm:text-4xl lg:text-5xl">
        Duas agências.
        <span class="bg-clip-text text-transparent" style="background-image: linear-gradient(135deg, oklch(0.86 0 0), oklch(0.78 0 0));">
          Dois caminhos.
        </span>
        Resultados muito diferentes.
      </h2>
      <p class="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
        Para cada R$1 gasto em software, R$6 vão para serviços. Agências que entregam <strong class="font-semibold text-foreground">tecnologia própria</strong> não competem mais por preço — competem por ecossistema. E ecossistema não se copia.
      </p>
    </div>

    <!-- Cards comparativos no topo (mockup visual de "antes/depois") -->
    <div class="mx-auto mt-12 grid max-w-5xl gap-4 sm:grid-cols-2 sm:gap-6">
      <!-- Tradicional -->
      <div
        class="thesis-card thesis-card-traditional transition-all duration-700"
        :class="isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'"
        style="transition-delay: 100ms;"
      >
        <div class="flex items-center gap-3">
          <span class="flex h-10 w-10 items-center justify-center rounded-lg bg-destructive/10 text-destructive">
            <X :size="22" />
          </span>
          <div>
            <div class="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Cenário 1</div>
            <div class="text-lg font-black tracking-tight">Agência tradicional</div>
          </div>
        </div>
        <div class="mt-5 grid grid-cols-2 gap-4">
          <div>
            <div class="text-xs uppercase tracking-wider text-muted-foreground">Receita recorrente</div>
            <div class="mt-1 flex items-baseline gap-1">
              <span class="text-2xl font-black text-destructive">R$ 0</span>
              <TrendingDown :size="16" class="text-destructive/70" />
            </div>
          </div>
          <div>
            <div class="text-xs uppercase tracking-wider text-muted-foreground">Churn anual</div>
            <div class="mt-1 flex items-baseline gap-1">
              <span class="text-2xl font-black text-destructive">~30%</span>
            </div>
          </div>
        </div>
        <!-- Gráfico de barras simples — receita estagnada -->
        <div class="mt-5">
          <div class="text-xs uppercase tracking-wider text-muted-foreground">Receita ao longo do tempo</div>
          <div class="mt-2 flex h-20 items-end gap-1.5">
            <div v-for="(h, i) in [40, 38, 42, 36, 40, 35, 38, 32, 36, 30, 33, 28]" :key="i"
              class="flex-1 rounded-sm bg-destructive/30 transition-all"
              :class="isVisible ? '' : 'h-0'"
              :style="{ height: isVisible ? `${h}%` : '0%', transitionDelay: `${300 + i * 40}ms`, transitionDuration: '500ms' }"
            />
          </div>
          <div class="mt-1 flex justify-between text-[10px] text-muted-foreground">
            <span>Mês 1</span><span>Mês 12</span>
          </div>
        </div>
      </div>

      <!-- Plataforma -->
      <div
        class="thesis-card thesis-card-platform transition-all duration-700"
        :class="isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'"
        style="transition-delay: 250ms;"
      >
        <div class="flex items-center gap-3">
          <span class="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/15 text-primary-ink">
            <Check :size="22" />
          </span>
          <div>
            <div class="text-xs font-semibold uppercase tracking-wider text-primary-ink/80">Cenário 2</div>
            <div class="text-lg font-black tracking-tight">Agência plataforma</div>
          </div>
        </div>
        <div class="mt-5 grid grid-cols-2 gap-4">
          <div>
            <div class="text-xs uppercase tracking-wider text-muted-foreground">Receita recorrente</div>
            <div class="mt-1 flex items-baseline gap-1">
              <span class="text-2xl font-black text-primary-ink">MRR ↑</span>
              <TrendingUp :size="16" class="text-primary-ink" />
            </div>
          </div>
          <div>
            <div class="text-xs uppercase tracking-wider text-muted-foreground">Churn anual</div>
            <div class="mt-1 flex items-baseline gap-1">
              <span class="text-2xl font-black text-primary-ink">~3%</span>
            </div>
          </div>
        </div>
        <!-- Gráfico de barras crescente -->
        <div class="mt-5">
          <div class="text-xs uppercase tracking-wider text-muted-foreground">Receita ao longo do tempo</div>
          <div class="mt-2 flex h-20 items-end gap-1.5">
            <div v-for="(h, i) in [25, 32, 38, 44, 50, 56, 62, 68, 74, 82, 88, 95]" :key="i"
              class="flex-1 rounded-sm bg-gradient-to-t from-primary/40 to-primary/80 transition-all"
              :style="{ height: isVisible ? `${h}%` : '0%', transitionDelay: `${300 + i * 40}ms`, transitionDuration: '500ms' }"
            />
          </div>
          <div class="mt-1 flex justify-between text-[10px] text-muted-foreground">
            <span>Mês 1</span><span>Mês 12</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Tabela comparativa -->
    <div
      class="mx-auto mt-10 max-w-5xl transition-all duration-700"
      :class="isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'"
      style="transition-delay: 400ms;"
    >
      <!-- Header da tabela -->
      <div class="grid grid-cols-[1fr_1fr_1fr] overflow-hidden rounded-t-xl border border-b-0 border-border/60">
        <div class="bg-muted/50 px-4 py-3 text-xs font-bold uppercase tracking-wider text-muted-foreground">
          Aspecto
        </div>
        <div class="flex items-center gap-2 border-l border-border/40 bg-muted/70 px-4 py-3 text-xs font-bold uppercase tracking-wider text-muted-foreground">
          <X :size="14" class="shrink-0 text-destructive" />
          Tradicional
        </div>
        <div class="flex items-center gap-2 border-l border-border/40 bg-primary/10 px-4 py-3 text-xs font-bold uppercase tracking-wider text-primary-ink">
          <Check :size="14" class="shrink-0 text-primary-ink" />
          Com plataforma
        </div>
      </div>

      <!-- Linhas -->
      <div class="overflow-hidden rounded-b-xl border border-border/60">
        <div
          v-for="(row, index) in rows"
          :key="row.aspect"
          class="grid grid-cols-[1fr_1fr_1fr] transition-all duration-500"
          :class="[
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4',
            index % 2 === 0 ? 'bg-card' : 'bg-muted/20',
            index === rows.length - 1 ? '' : 'border-b border-border/40',
          ]"
          :style="{ transitionDelay: `${500 + index * 60}ms` }"
        >
          <div class="px-4 py-3 text-sm font-medium">
            {{ row.aspect }}
          </div>
          <div class="flex items-start gap-2 border-l border-border/40 px-4 py-3 text-sm text-muted-foreground">
            <X :size="14" class="mt-0.5 shrink-0 text-destructive/70" />
            <span>{{ row.traditional }}</span>
          </div>
          <div class="flex items-start gap-2 border-l border-border/40 bg-primary/5 px-4 py-3 text-sm font-medium text-foreground">
            <Check :size="14" class="mt-0.5 shrink-0 text-primary-ink" />
            <span>{{ row.cubo }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Punchline + CTA -->
    <div
      class="mx-auto mt-10 flex max-w-3xl flex-col items-center gap-4 text-center transition-all duration-700"
      :class="isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'"
      style="transition-delay: 800ms;"
    >
      <p class="text-balance text-base text-muted-foreground sm:text-lg">
        Quando a agência é a infraestrutura de vendas do cliente, trocar de agência significa perder tudo. <strong class="font-semibold text-foreground">O custo de saída é altíssimo</strong> — e o seu MRR, garantido.
      </p>
      <a
        href="#demo-form"
        class="group inline-flex h-11 items-center gap-2 rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        Quero virar agência plataforma
        <ArrowRight :size="16" class="transition-transform group-hover:translate-x-0.5" />
      </a>
    </div>
  </section>
</template>

<style scoped>
.thesis-card {
  position: relative;
  border-radius: 1rem;
  border: 1px solid var(--border);
  background: var(--card);
  padding: 1.25rem;
}

.thesis-card-traditional {
  background: linear-gradient(180deg, color-mix(in oklch, var(--destructive) 4%, var(--card)), var(--card));
  border-color: color-mix(in oklch, var(--destructive) 25%, var(--border));
}

.thesis-card-platform {
  background: linear-gradient(180deg, color-mix(in oklch, var(--primary) 8%, var(--card)), var(--card));
  border-color: color-mix(in oklch, var(--primary) 30%, var(--border));
  box-shadow: 0 8px 32px -8px color-mix(in oklch, var(--primary) 25%, transparent);
}
</style>
