<script setup lang="ts">
import { CheckCircle2, Trash2, ChevronsLeft, ChevronLeft, ChevronRight, ChevronsRight, ArrowUpDown, Filter as FilterIcon } from 'lucide-vue-next'
import MockupCrmFrame from './MockupCrmFrame.vue'

const { brand } = useAppConfig()

const crumbs = [{ label: 'Filas de Mensagens' }, { label: 'Reativação leads frios', active: true }]

const kpis = [
  { v: 7, l: 'Total', tone: 'fg' },
  { v: 7, l: 'Enviados', tone: 'sky' },
  { v: 2, l: 'Entregues', tone: 'green' },
  { v: 4, l: 'Lidos', tone: 'blue' },
  { v: 0, l: 'Falhos', tone: 'red' },
  { v: 0, l: 'Ignorados', tone: 'amber' },
]

const rows = [
  { id: '#1001', phone: '11 90000-0001', status: 'Entregue', tone: 'green' },
  { id: '#1002', phone: '11 90000-0002', status: 'Lido', tone: 'blue' },
  { id: '#1003', phone: '11 90000-0003', status: 'Entregue', tone: 'green' },
  { id: '#1004', phone: '11 90000-0004', status: 'Lido', tone: 'blue' },
  { id: '#1005', phone: '11 90000-0005', status: 'Enviado', tone: 'sky' },
  { id: '#1006', phone: '11 90000-0006', status: 'Lido', tone: 'blue' },
  { id: '#1007', phone: '11 90000-0007', status: 'Lido', tone: 'blue' },
]
</script>

<template>
  <MockupCrmFrame theme="dark" active-icon="MessageSquare" :crumbs="crumbs">
    <header class="dr-head">
      <div class="dr-title-block">
        <h2 class="dr-title">Reativação leads frios</h2>
        <span class="dr-status"><CheckCircle2 class="h-2.5 w-2.5" /> Finalizado</span>
      </div>
      <button class="dr-delete"><Trash2 class="h-2.5 w-2.5" /> Deletar</button>
    </header>
    <p class="dr-meta">WBA — Marketing — Oficial · Onboarding · por {{ brand.name }} · há 5 minutos</p>

    <div class="dr-progress-block">
      <div class="dr-progress"><div class="dr-progress-fill" /></div>
      <span class="dr-progress-l">7/7 enviados</span>
    </div>

    <div class="dr-kpis">
      <div v-for="k in kpis" :key="k.l" class="dr-kpi">
        <span :class="['dr-kpi-v', `dr-tone-${k.tone}`]">{{ k.v }}</span>
        <span class="dr-kpi-l">{{ k.l }}</span>
      </div>
    </div>

    <div class="dr-table">
      <div class="dr-row dr-row-head">
        <span><FilterIcon class="dr-h-icon" /> Deal <ArrowUpDown class="dr-h-icon" /></span>
        <span><FilterIcon class="dr-h-icon" /> Telefone <ArrowUpDown class="dr-h-icon" /></span>
        <span><FilterIcon class="dr-h-icon" /> Status <ArrowUpDown class="dr-h-icon" /></span>
        <span class="dr-hide-sm"><FilterIcon class="dr-h-icon" /> Detalhe</span>
        <span class="dr-hide-sm"><FilterIcon class="dr-h-icon" /> Enviado em <ArrowUpDown class="dr-h-icon" /></span>
      </div>
      <div v-for="(r, i) in rows" :key="r.id" :class="['dr-row', `dr-anim-${i % 3}`]">
        <span class="dr-id">{{ r.id }}</span>
        <span>{{ r.phone }}</span>
        <span :class="['dr-badge', `dr-badge-${r.tone}`]">{{ r.status }}</span>
        <span class="dr-hide-sm dr-muted">—</span>
        <span class="dr-hide-sm dr-muted">há 5 min</span>
      </div>
    </div>

    <footer class="dr-pagination">
      <span class="dr-page-l">Linhas por página: <span class="dr-page-pill">20</span></span>
      <span class="dr-page-info">Mostrando 1 a 7 de 7 registros</span>
      <span class="dr-page-controls">
        <span class="dr-page-l">Página 1 de 1</span>
        <ChevronsLeft class="dr-page-btn" />
        <ChevronLeft class="dr-page-btn" />
        <ChevronRight class="dr-page-btn" />
        <ChevronsRight class="dr-page-btn" />
      </span>
    </footer>
  </MockupCrmFrame>
</template>

<style scoped>
.dr-head { display: flex; align-items: center; justify-content: space-between; gap: 0.5rem; }
.dr-title-block { display: flex; align-items: center; gap: 0.5rem; }
.dr-title { font-size: 0.95rem; font-weight: 800; color: var(--cf-text); }
.dr-status {
  display: inline-flex; align-items: center; gap: 0.25rem;
  padding: 0.125rem 0.5rem;
  background: rgba(34, 197, 94, 0.18); color: rgb(34, 197, 94);
  border-radius: 999px; font-size: 0.5625rem; font-weight: 700;
}
.dr-delete {
  display: inline-flex; align-items: center; gap: 0.25rem;
  background: rgba(239, 68, 68, 0.15); color: rgb(248, 113, 113);
  border: 1px solid rgba(239, 68, 68, 0.3);
  padding: 0.3125rem 0.625rem;
  border-radius: 0.375rem;
  font-size: 0.625rem; font-weight: 600;
  cursor: pointer;
}
.dr-meta { font-size: 0.5625rem; color: var(--cf-muted); margin-top: 0.125rem; }

.dr-progress-block { margin: 0.625rem 0; }
.dr-progress { height: 0.5rem; background: var(--cf-input); border: 1px solid var(--cf-border); border-radius: 999px; overflow: hidden; }
.dr-progress-fill { height: 100%; width: 100%; background: rgb(34, 197, 94); animation: dr-progress 1.5s ease-out; }
@keyframes dr-progress { from { width: 0; } to { width: 100%; } }
.dr-progress-l { display: block; font-size: 0.5625rem; color: var(--cf-muted); margin-top: 0.25rem; }

.dr-kpis { display: grid; grid-template-columns: repeat(6, 1fr); gap: 0.5rem; margin-bottom: 0.875rem; }
.dr-kpi {
  display: flex; flex-direction: column; align-items: center; gap: 0.125rem;
  padding: 0.625rem 0.25rem;
  background: rgba(255, 255, 255, 0.015);
  border: 1px solid var(--cf-border);
  border-radius: 0.5rem;
}
.dr-kpi-v { font-size: 1rem; font-weight: 800; line-height: 1; }
.dr-kpi-l { font-size: 0.5625rem; color: var(--cf-muted); }
.dr-tone-fg { color: var(--cf-text); }
.dr-tone-sky { color: rgb(212, 212, 212); }
.dr-tone-green { color: rgb(74, 222, 128); }
.dr-tone-blue { color: #d4d4d4; }
.dr-tone-red { color: rgb(248, 113, 113); }
.dr-tone-amber { color: rgb(251, 191, 36); }

.dr-table { display: flex; flex-direction: column; gap: 0; border: 1px solid var(--cf-border); border-radius: 0.5rem; overflow: hidden; }
.dr-row {
  display: grid; grid-template-columns: 0.7fr 1fr 0.8fr 0.6fr 1fr;
  gap: 0.5rem; align-items: center;
  padding: 0.4375rem 0.75rem;
  border-bottom: 1px solid var(--cf-border);
  font-size: 0.6875rem;
}
.dr-row:last-child { border-bottom: none; }
.dr-row-head {
  background: rgba(255, 255, 255, 0.015);
  font-size: 0.5625rem; font-weight: 700; color: var(--cf-muted);
  text-transform: uppercase; letter-spacing: 0.04em;
}
.dr-row-head span { display: inline-flex; align-items: center; gap: 0.25rem; }
.dr-h-icon { width: 0.625rem; height: 0.625rem; opacity: 0.5; }
.dr-id { font-weight: 600; color: var(--cf-text); }
.dr-muted { color: var(--cf-muted); }
.dr-badge {
  display: inline-flex; align-items: center;
  padding: 0.0625rem 0.5rem;
  border-radius: 999px;
  font-size: 0.5625rem; font-weight: 700;
  width: fit-content;
}
.dr-badge-green { background: rgba(34, 197, 94, 0.18); color: rgb(74, 222, 128); }
.dr-badge-blue { background: rgba(212, 212, 212, 0.18); color: #d4d4d4; }
.dr-badge-sky { background: rgba(163, 163, 163, 0.18); color: rgb(212, 212, 212); }

.dr-anim-0 { animation: dr-fade 0.4s ease-out 0.1s both; }
.dr-anim-1 { animation: dr-fade 0.4s ease-out 0.2s both; }
.dr-anim-2 { animation: dr-fade 0.4s ease-out 0.3s both; }
@keyframes dr-fade { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: translateY(0); } }

.dr-pagination {
  display: flex; align-items: center; justify-content: space-between; gap: 0.5rem;
  margin-top: 0.625rem;
  padding-top: 0.625rem;
  border-top: 1px solid var(--cf-border);
  font-size: 0.5625rem; color: var(--cf-muted);
}
.dr-page-pill {
  display: inline-flex; align-items: center;
  padding: 0.0625rem 0.375rem;
  background: var(--cf-input); border: 1px solid var(--cf-border);
  border-radius: 0.25rem; color: var(--cf-text); font-weight: 600;
}
.dr-page-controls { display: inline-flex; align-items: center; gap: 0.375rem; }
.dr-page-btn { width: 0.875rem; height: 0.875rem; opacity: 0.6; cursor: pointer; }

@media (max-width: 700px) {
  .dr-hide-sm { display: none; }
  .dr-row { grid-template-columns: 0.7fr 1fr 0.8fr; }
  .dr-kpis { grid-template-columns: repeat(3, 1fr); }
}
</style>
