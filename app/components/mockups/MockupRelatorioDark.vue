<script setup lang="ts">
import { Calendar, Filter as FilterIcon, Layers, User as UserIcon, ExternalLink } from 'lucide-vue-next'
import MockupCrmFrame from './MockupCrmFrame.vue'

const crumbs = [{ label: 'Relatórios' }, { label: 'Funil' }, { label: 'Resumo', active: true }]

const big = [
  { l: 'Taxa de Conversão', v: '18.2%', sub: 'Ganhas / Criadas no período', link: true },
  { l: 'Ticket Médio', v: 'R$ 500,00', sub: 'Valor médio das ganhas', link: true },
  { l: 'Ciclo Médio', v: '9 dias', sub: 'Tempo médio até o ganho', link: false },
]

const small = [
  { l: 'Criadas', v: '11', sub: 'R$ 20.604,00', extra: 'Pela data de criação', tone: 'fg' },
  { l: 'Ganhas', v: '2', sub: 'R$ 1.000,00', extra: '2 criadas no período (R$ 1.000,00)', tone: 'green' },
  { l: 'Perdidas', v: '8', sub: 'R$ 19.104,00', extra: '8 criadas no período (R$ 19.104,00)', tone: 'red' },
  { l: 'Em andamento', v: '1', sub: 'R$ 500,00', extra: 'Negociações abertas', tone: 'blue' },
]

const small2 = [
  { l: 'Total Criado', v: '11', sub: 'R$ 20.604,00', tone: 'fg' },
  { l: 'Via API', v: '11', sub: 'R$ 20.604,00', tone: 'blue' },
  { l: 'Manual', v: '0', sub: 'R$ 0,00', tone: 'amber' },
]
</script>

<template>
  <MockupCrmFrame theme="dark" active-icon="BarChart3" :crumbs="crumbs">
    <h2 class="rd-title">Resumo do Funil</h2>

    <div class="rd-filters">
      <span class="rd-pill"><Calendar class="rd-pill-icon" /> 01/04/2026 — 31/05/2026</span>
      <span class="rd-pill"><span class="rd-checkbox" /> Fechamento</span>
      <span class="rd-pill"><FilterIcon class="rd-pill-icon" /> Funil <span class="rd-pill-count">1</span></span>
      <span class="rd-pill"><Layers class="rd-pill-icon" /> Estágio <span class="rd-pill-count">4</span></span>
      <span class="rd-pill"><UserIcon class="rd-pill-icon" /> Usuário</span>
      <span class="rd-pill"><span class="rd-toggle"><span class="rd-toggle-knob" /></span> Auto</span>
      <button class="rd-filter-btn"><FilterIcon class="rd-pill-icon" /> Filtrar</button>
    </div>

    <div class="rd-big-row">
      <article v-for="k in big" :key="k.l" class="rd-big-card">
        <span class="rd-big-l">{{ k.l }}</span>
        <span class="rd-big-v">{{ k.v }}</span>
        <div class="rd-big-foot">
          <span class="rd-big-sub">{{ k.sub }}</span>
          <span v-if="k.link" class="rd-big-link">Ver no funil <ExternalLink class="rd-link-icon" /></span>
        </div>
      </article>
    </div>

    <div class="rd-small-row">
      <article v-for="k in small" :key="k.l" class="rd-small-card">
        <span class="rd-small-l">{{ k.l }}</span>
        <span :class="['rd-small-v', `rd-tone-${k.tone}`]">{{ k.v }}</span>
        <span :class="['rd-small-sub', `rd-tone-${k.tone}`]">{{ k.sub }}</span>
        <span class="rd-small-extra">{{ k.extra }}</span>
        <span class="rd-small-link">Ver no funil <ExternalLink class="rd-link-icon" /></span>
      </article>
    </div>

    <div class="rd-small2-row">
      <article v-for="k in small2" :key="k.l" class="rd-small-card">
        <span class="rd-small-l">{{ k.l }}</span>
        <span :class="['rd-small-v', `rd-tone-${k.tone}`]">{{ k.v }}</span>
        <span :class="['rd-small-sub', `rd-tone-${k.tone}`]">{{ k.sub }}</span>
        <span class="rd-small-link">Ver no funil <ExternalLink class="rd-link-icon" /></span>
      </article>
    </div>

    <article class="rd-forecast-card">
      <span class="rd-small-l">Previsão — Próximos 7 dias</span>
      <span class="rd-small-v rd-tone-fg">0 negociações</span>
      <span class="rd-small-sub rd-tone-fg-muted">R$ 0,00 previsto</span>
      <span class="rd-small-link">Ver no funil <ExternalLink class="rd-link-icon" /></span>
    </article>
  </MockupCrmFrame>
</template>

<style scoped>
.rd-title { font-size: 1.0625rem; font-weight: 800; color: var(--cf-text); margin-bottom: 0.625rem; }

.rd-filters { display: flex; flex-wrap: wrap; gap: 0.375rem; margin-bottom: 0.875rem; }
.rd-pill {
  display: inline-flex; align-items: center; gap: 0.25rem;
  padding: 0.3125rem 0.5rem;
  background: rgba(255, 255, 255, 0.025);
  border: 1px solid var(--cf-border);
  border-radius: 0.375rem;
  font-size: 0.625rem;
  color: var(--cf-text);
}
.rd-pill-icon { width: 0.625rem; height: 0.625rem; color: var(--cf-muted); }
.rd-pill-count {
  display: inline-flex; align-items: center; justify-content: center;
  min-width: 0.875rem; height: 0.875rem;
  padding: 0 0.25rem;
  background: rgba(212, 212, 212, 0.2);
  color: var(--cf-active-text);
  border-radius: 999px;
  font-size: 0.5rem; font-weight: 700;
}
.rd-checkbox { width: 0.625rem; height: 0.625rem; border: 1.5px solid var(--cf-muted); border-radius: 2px; }
.rd-toggle {
  display: inline-flex; align-items: center;
  width: 1.125rem; height: 0.625rem;
  border-radius: 999px;
  background: var(--cf-border);
  padding: 0.0625rem;
}
.rd-toggle-knob { width: 0.5rem; height: 0.5rem; border-radius: 50%; background: white; }
.rd-filter-btn {
  display: inline-flex; align-items: center; gap: 0.25rem;
  padding: 0.3125rem 0.625rem;
  background: var(--cf-primary); color: #1a1500;
  border: none; border-radius: 0.375rem;
  font-size: 0.625rem; font-weight: 700;
  cursor: pointer;
}

.rd-big-row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.625rem; margin-bottom: 0.625rem; }
.rd-big-card {
  display: flex; flex-direction: column; gap: 0.25rem;
  padding: 0.875rem;
  background: rgba(255, 255, 255, 0.015);
  border: 1px solid var(--cf-border);
  border-radius: 0.5rem;
}
.rd-big-l { font-size: 0.625rem; font-weight: 600; color: var(--cf-muted); }
.rd-big-v { font-size: 1.375rem; font-weight: 800; color: var(--cf-text); line-height: 1.1; }
.rd-big-foot { display: flex; align-items: center; justify-content: space-between; gap: 0.5rem; margin-top: 0.5rem; padding-top: 0.5rem; border-top: 1px solid var(--cf-border); }
.rd-big-sub { font-size: 0.5625rem; color: var(--cf-muted); }
.rd-big-link {
  display: inline-flex; align-items: center; gap: 0.25rem;
  font-size: 0.5625rem; color: var(--cf-active-text); font-weight: 600;
  cursor: pointer;
}
.rd-link-icon { width: 0.625rem; height: 0.625rem; }

.rd-small-row { display: grid; grid-template-columns: repeat(4, 1fr); gap: 0.5rem; margin-bottom: 0.5rem; }
.rd-small2-row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.5rem; margin-bottom: 0.5rem; }
.rd-small-card {
  display: flex; flex-direction: column; gap: 0.125rem;
  padding: 0.625rem 0.75rem;
  background: rgba(255, 255, 255, 0.015);
  border: 1px solid var(--cf-border);
  border-radius: 0.375rem;
}
.rd-small-l { font-size: 0.5625rem; font-weight: 600; color: var(--cf-muted); }
.rd-small-v { font-size: 1.0625rem; font-weight: 800; line-height: 1.1; }
.rd-small-sub { font-size: 0.5625rem; font-weight: 600; margin-top: 0.125rem; }
.rd-small-extra { font-size: 0.5rem; color: var(--cf-muted); margin-top: 0.0625rem; }
.rd-small-link {
  display: inline-flex; align-items: center; gap: 0.25rem;
  font-size: 0.5rem; color: var(--cf-active-text); font-weight: 600;
  margin-top: 0.25rem;
  cursor: pointer;
}

.rd-tone-fg { color: var(--cf-text); }
.rd-tone-fg-muted { color: var(--cf-muted); }
.rd-tone-green { color: rgb(74, 222, 128); }
.rd-tone-red { color: rgb(248, 113, 113); }
.rd-tone-blue { color: #d4d4d4; }
.rd-tone-amber { color: rgb(251, 191, 36); }

.rd-forecast-card {
  display: flex; flex-direction: column; gap: 0.125rem;
  padding: 0.875rem;
  background: rgba(255, 255, 255, 0.015);
  border: 1px solid var(--cf-border);
  border-radius: 0.5rem;
}

@media (max-width: 700px) {
  .rd-big-row { grid-template-columns: 1fr; }
  .rd-small-row { grid-template-columns: 1fr 1fr; }
  .rd-small2-row { grid-template-columns: 1fr; }
}
</style>
