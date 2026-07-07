<script setup lang="ts">
import { ChevronDown, Calendar, Filter as FilterIcon, Layers, User as UserIcon, ExternalLink } from 'lucide-vue-next'
import MockupCrmFrame from './MockupCrmFrame.vue'

const crumbs = [{ label: 'Relatórios' }, { label: 'Funil' }, { label: 'Resumo', active: true }]

const big = [
  { l: 'Taxa de Conversão', v: '18.2%', sub: 'Ganhas / Criadas no período', tone: 'fg', link: true },
  { l: 'Ticket Médio', v: 'R$ 500,00', sub: 'Valor médio das ganhas', tone: 'fg', link: true },
  { l: 'Ciclo Médio', v: '9 dias', sub: 'Tempo médio até o ganho', tone: 'fg', link: false },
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
  <MockupCrmFrame theme="light" active-icon="BarChart3" :crumbs="crumbs">
    <h2 class="rl-title">Resumo do Funil</h2>

    <div class="rl-filters">
      <span class="rl-pill"><Calendar class="rl-pill-icon" /> 01/04/2026 — 31/05/2026</span>
      <span class="rl-pill"><span class="rl-checkbox" /> Fechamento</span>
      <span class="rl-pill"><FilterIcon class="rl-pill-icon" /> Funil <span class="rl-pill-count">1</span></span>
      <span class="rl-pill"><Layers class="rl-pill-icon" /> Estágio <span class="rl-pill-count">4</span></span>
      <span class="rl-pill"><UserIcon class="rl-pill-icon" /> Usuário</span>
      <span class="rl-pill"><span class="rl-toggle"><span class="rl-toggle-knob" /></span> Auto</span>
      <button class="rl-filter-btn"><FilterIcon class="rl-pill-icon" /> Filtrar</button>
    </div>

    <div class="rl-big-row">
      <article v-for="k in big" :key="k.l" class="rl-big-card">
        <span class="rl-big-l">{{ k.l }}</span>
        <span class="rl-big-v">{{ k.v }}</span>
        <div class="rl-big-foot">
          <span class="rl-big-sub">{{ k.sub }}</span>
          <span v-if="k.link" class="rl-big-link">Ver no funil <ExternalLink class="rl-link-icon" /></span>
        </div>
      </article>
    </div>

    <div class="rl-small-row">
      <article v-for="k in small" :key="k.l" :class="['rl-small-card', `rl-tone-${k.tone}`]">
        <span class="rl-small-l">{{ k.l }}</span>
        <span :class="['rl-small-v', `rl-tone-${k.tone}`]">{{ k.v }}</span>
        <span class="rl-small-sub">{{ k.sub }}</span>
        <span class="rl-small-extra">{{ k.extra }}</span>
        <span class="rl-small-link">Ver no funil <ExternalLink class="rl-link-icon" /></span>
      </article>
    </div>

    <div class="rl-small2-row">
      <article v-for="k in small2" :key="k.l" class="rl-small-card">
        <span class="rl-small-l">{{ k.l }}</span>
        <span :class="['rl-small-v', `rl-tone-${k.tone}`]">{{ k.v }}</span>
        <span class="rl-small-sub">{{ k.sub }}</span>
        <span class="rl-small-link">Ver no funil <ExternalLink class="rl-link-icon" /></span>
      </article>
    </div>

    <article class="rl-forecast-card">
      <span class="rl-small-l">Previsão — Próximos 7 dias</span>
      <span class="rl-small-v rl-tone-fg">0 negociações</span>
      <span class="rl-small-sub">R$ 0,00 previsto</span>
    </article>
  </MockupCrmFrame>
</template>

<style scoped>
.rl-title { font-size: 1.0625rem; font-weight: 800; color: var(--cf-text); margin-bottom: 0.625rem; }

.rl-filters { display: flex; flex-wrap: wrap; gap: 0.375rem; margin-bottom: 0.875rem; }
.rl-pill {
  display: inline-flex; align-items: center; gap: 0.25rem;
  padding: 0.3125rem 0.5rem;
  background: var(--cf-elev);
  border: 1px solid var(--cf-border);
  border-radius: 0.375rem;
  font-size: 0.625rem;
  color: var(--cf-text);
}
.rl-pill-icon { width: 0.625rem; height: 0.625rem; color: var(--cf-muted); }
.rl-pill-count {
  display: inline-flex; align-items: center; justify-content: center;
  min-width: 0.875rem; height: 0.875rem;
  padding: 0 0.25rem;
  background: rgba(163, 163, 163, 0.15);
  color: #525252;
  border-radius: 999px;
  font-size: 0.5rem; font-weight: 700;
}
.rl-checkbox { width: 0.625rem; height: 0.625rem; border: 1.5px solid var(--cf-muted); border-radius: 2px; }
.rl-toggle {
  display: inline-flex; align-items: center;
  width: 1.125rem; height: 0.625rem;
  border-radius: 999px;
  background: var(--cf-border);
  padding: 0.0625rem;
}
.rl-toggle-knob { width: 0.5rem; height: 0.5rem; border-radius: 50%; background: white; }
.rl-filter-btn {
  display: inline-flex; align-items: center; gap: 0.25rem;
  padding: 0.3125rem 0.625rem;
  background: var(--cf-primary); color: #1a1500;
  border: none; border-radius: 0.375rem;
  font-size: 0.625rem; font-weight: 700;
  cursor: pointer;
}

.rl-big-row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.625rem; margin-bottom: 0.625rem; }
.rl-big-card {
  display: flex; flex-direction: column; gap: 0.25rem;
  padding: 0.875rem;
  background: var(--cf-elev);
  border: 1px solid var(--cf-border);
  border-radius: 0.5rem;
}
.rl-big-l { font-size: 0.625rem; font-weight: 600; color: var(--cf-muted); }
.rl-big-v { font-size: 1.375rem; font-weight: 800; color: var(--cf-text); line-height: 1.1; }
.rl-big-foot { display: flex; align-items: center; justify-content: space-between; gap: 0.5rem; margin-top: 0.5rem; padding-top: 0.5rem; border-top: 1px solid var(--cf-border); }
.rl-big-sub { font-size: 0.5625rem; color: var(--cf-muted); }
.rl-big-link {
  display: inline-flex; align-items: center; gap: 0.25rem;
  font-size: 0.5625rem; color: var(--cf-primary); font-weight: 600;
  cursor: pointer;
}
.rl-link-icon { width: 0.625rem; height: 0.625rem; }

.rl-small-row { display: grid; grid-template-columns: repeat(4, 1fr); gap: 0.5rem; margin-bottom: 0.5rem; }
.rl-small2-row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.5rem; margin-bottom: 0.5rem; }
.rl-small-card {
  display: flex; flex-direction: column; gap: 0.125rem;
  padding: 0.625rem 0.75rem;
  background: var(--cf-elev);
  border: 1px solid var(--cf-border);
  border-radius: 0.375rem;
}
.rl-small-l { font-size: 0.5625rem; font-weight: 600; color: var(--cf-muted); }
.rl-small-v { font-size: 1.0625rem; font-weight: 800; line-height: 1.1; }
.rl-small-sub { font-size: 0.5625rem; font-weight: 600; margin-top: 0.125rem; }
.rl-small-extra { font-size: 0.5rem; color: var(--cf-muted); margin-top: 0.0625rem; }
.rl-small-link {
  display: inline-flex; align-items: center; gap: 0.25rem;
  font-size: 0.5rem; color: var(--cf-primary); font-weight: 600;
  margin-top: 0.25rem;
  cursor: pointer;
}

.rl-tone-fg { color: var(--cf-text); }
.rl-tone-fg.rl-small-card .rl-small-sub { color: var(--cf-text); }
.rl-tone-green { color: rgb(22, 163, 74); }
.rl-tone-green .rl-small-sub { color: rgb(22, 163, 74); }
.rl-tone-red { color: rgb(220, 38, 38); }
.rl-tone-red .rl-small-sub { color: rgb(220, 38, 38); }
.rl-tone-blue { color: #a16207; }
.rl-tone-blue .rl-small-sub { color: #a16207; }
.rl-tone-amber { color: rgb(217, 119, 6); }
.rl-tone-amber .rl-small-sub { color: rgb(217, 119, 6); }

.rl-forecast-card {
  display: flex; flex-direction: column; gap: 0.125rem;
  padding: 0.875rem;
  background: var(--cf-elev);
  border: 1px solid var(--cf-border);
  border-radius: 0.5rem;
}

@media (max-width: 700px) {
  .rl-big-row { grid-template-columns: 1fr; }
  .rl-small-row { grid-template-columns: 1fr 1fr; }
  .rl-small2-row { grid-template-columns: 1fr; }
}
</style>
