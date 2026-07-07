<script setup lang="ts">
import { Plus, Filter as FilterIcon, Settings, Search, Phone, Star } from 'lucide-vue-next'
import MockupCrmFrame from './MockupCrmFrame.vue'

const crumbs = [{ label: 'Funis' }, { label: 'Funil de Vendas — Outbound', active: true }]

interface Card {
  title: string
  tag?: string
  tone?: string
  phone?: string
  rating?: number
}

interface Column {
  label: string
  count: number
  value: string
  cards: Card[]
}

const columns: Column[] = [
  { label: 'NOVO', count: 0, value: 'R$ 0,00', cards: [] },
  { label: 'TENTATIVA DE CONTATO', count: 0, value: 'R$ 0,00', cards: [] },
  {
    label: '2ª TENTATIVA',
    count: 3, value: 'R$ 9.500,00',
    cards: [
      { title: 'Marketing Digital — Loja Petisco', tag: 'TRÁFEGO', tone: 'amber', phone: '11 99000-0021' },
      { title: 'Enterprise Digital', tag: 'SOCIAL', tone: 'violet', phone: '11 99000-0022' },
      { title: 'Loiteca', tag: 'NOVO', tone: 'sky', phone: '11 99000-0023' },
    ],
  },
  {
    label: 'REUNIÃO AGENDADA',
    count: 1, value: 'R$ 14.200,00',
    cards: [
      { title: 'Agência KCM — SEO + Marketing', tag: 'PROPOSTA', tone: 'green', phone: '11 99000-0024', rating: 4 },
    ],
  },
  {
    label: 'REUNIÃO REALIZADA',
    count: 3, value: 'R$ 22.500,00',
    cards: [
      { title: 'Lead Landing — Alpem Pavão', tag: 'QUENTE', tone: 'red', phone: '11 99000-0025', rating: 5 },
      { title: 'Notarg — Marketing Digital', tag: 'NEGOCIANDO', tone: 'blue', phone: '11 99000-0026', rating: 4 },
      { title: 'Jonathan — Agência 70', tag: 'FECHANDO', tone: 'rose', phone: '11 99000-0027', rating: 5 },
    ],
  },
  { label: 'VENDA EXECUTADA', count: 1, value: 'R$ 8.900,00', cards: [] },
]

const tabs = [
  { l: 'Aberto', active: true },
  { l: 'Ganho', active: false },
  { l: 'Perdido', active: false },
]
</script>

<template>
  <MockupCrmFrame theme="dark" active-icon="Kanban" :crumbs="crumbs">
    <header class="kb-head">
      <div class="kb-title-row">
        <h2 class="kb-title">Funil de Vendas — Outbound</h2>
        <div class="kb-stat-pills">
          <span class="kb-stat-pill">9 negócios</span>
          <span class="kb-stat-pill kb-stat-strong">R$ 55.100,00</span>
        </div>
      </div>
      <div class="kb-toolbar">
        <div class="kb-tabs">
          <span v-for="t in tabs" :key="t.l" :class="['kb-tab', t.active && 'kb-tab-active']">{{ t.l }}</span>
        </div>
        <div class="kb-search">
          <Search class="kb-search-icon" />
          <span>Buscar negócio…</span>
        </div>
        <button class="kb-btn-primary"><Plus class="h-2.5 w-2.5" /> Nova Negociação</button>
        <button class="kb-btn-ghost"><FilterIcon class="h-2.5 w-2.5" /> Filtros</button>
        <button class="kb-btn-ghost"><Settings class="h-2.5 w-2.5" /> Configurações</button>
      </div>
    </header>

    <div class="kb-board">
      <div v-for="col in columns" :key="col.label" class="kb-col">
        <header class="kb-col-head">
          <div class="kb-col-name">
            <span class="kb-col-label">{{ col.label }}</span>
            <span class="kb-col-count">{{ col.count }}</span>
          </div>
          <span class="kb-col-value">{{ col.value }}</span>
        </header>
        <div class="kb-col-body">
          <article v-for="(card, i) in col.cards" :key="card.title + i" :class="['kb-card', `kb-anim-${i % 3}`]">
            <div class="kb-card-row1">
              <span class="kb-card-title">{{ card.title }}</span>
              <span :class="['kb-tag', `kb-tag-${card.tone}`]">{{ card.tag }}</span>
            </div>
            <div v-if="card.phone" class="kb-card-row2">
              <Phone class="kb-tiny-icon" />
              <span>{{ card.phone }}</span>
            </div>
            <div v-if="card.rating" class="kb-card-rating">
              <Star v-for="n in 5" :key="n" :class="['kb-star', n <= (card.rating || 0) && 'kb-star-on']" />
            </div>
          </article>
          <div v-if="!col.cards.length" class="kb-col-empty">Sem dados</div>
        </div>
      </div>
    </div>
  </MockupCrmFrame>
</template>

<style scoped>
.kb-head { margin-bottom: 0.625rem; }
.kb-title-row { display: flex; align-items: center; justify-content: space-between; gap: 0.5rem; flex-wrap: wrap; }
.kb-title { font-size: 0.875rem; font-weight: 800; color: var(--cf-text); }
.kb-stat-pills { display: inline-flex; gap: 0.25rem; }
.kb-stat-pill {
  font-size: 0.5625rem; font-weight: 600;
  padding: 0.125rem 0.5rem;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid var(--cf-border);
  border-radius: 999px;
  color: var(--cf-muted);
}
.kb-stat-strong { color: var(--cf-active-text); font-weight: 800; }

.kb-toolbar { display: flex; align-items: center; gap: 0.375rem; flex-wrap: wrap; margin-top: 0.5rem; }
.kb-tabs { display: inline-flex; padding: 0.125rem; background: rgba(255, 255, 255, 0.02); border: 1px solid var(--cf-border); border-radius: 0.25rem; }
.kb-tab { padding: 0.1875rem 0.5rem; font-size: 0.5625rem; font-weight: 600; color: var(--cf-muted); border-radius: 0.1875rem; }
.kb-tab-active { background: var(--cf-primary); color: #1a1500; }
.kb-search {
  display: inline-flex; align-items: center; gap: 0.25rem;
  padding: 0.25rem 0.5rem;
  background: var(--cf-input);
  border: 1px solid var(--cf-border);
  border-radius: 0.25rem;
  color: var(--cf-muted);
  font-size: 0.5625rem;
  min-width: 8rem;
}
.kb-search-icon { width: 0.625rem; height: 0.625rem; }
.kb-btn-primary {
  display: inline-flex; align-items: center; gap: 0.1875rem;
  padding: 0.3125rem 0.625rem;
  background: var(--cf-primary); color: #1a1500;
  border: none; border-radius: 0.25rem;
  font-size: 0.5625rem; font-weight: 700;
  cursor: pointer;
}
.kb-btn-ghost {
  display: inline-flex; align-items: center; gap: 0.1875rem;
  padding: 0.25rem 0.5rem;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid var(--cf-border);
  border-radius: 0.25rem;
  color: var(--cf-text);
  font-size: 0.5625rem; font-weight: 600;
  cursor: pointer;
}

.kb-board {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: minmax(8.5rem, 1fr);
  gap: 0.375rem;
  overflow-x: auto;
  padding-bottom: 0.25rem;
}
.kb-col {
  display: flex; flex-direction: column;
  background: rgba(255, 255, 255, 0.015);
  border: 1px solid var(--cf-border);
  border-radius: 0.375rem;
  min-height: 320px;
  overflow: hidden;
}
.kb-col-head {
  padding: 0.4375rem 0.5rem;
  border-bottom: 1px solid var(--cf-border);
  background: rgba(255, 255, 255, 0.025);
}
.kb-col-name { display: flex; align-items: center; justify-content: space-between; gap: 0.25rem; }
.kb-col-label {
  font-size: 0.5rem; font-weight: 700;
  color: var(--cf-text);
  text-transform: uppercase; letter-spacing: 0.04em;
  overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
}
.kb-col-count {
  display: inline-flex; align-items: center; justify-content: center;
  min-width: 0.875rem; padding: 0 0.25rem;
  background: rgba(255, 255, 255, 0.06);
  color: var(--cf-text);
  border-radius: 999px;
  font-size: 0.4375rem; font-weight: 700;
}
.kb-col-value { display: block; font-size: 0.5rem; color: var(--cf-active-text); font-weight: 700; margin-top: 0.125rem; }
.kb-col-body { flex: 1; padding: 0.375rem; display: flex; flex-direction: column; gap: 0.375rem; }
.kb-col-empty { font-size: 0.5rem; color: var(--cf-muted); text-align: center; padding: 1rem 0; opacity: 0.5; }

.kb-card {
  padding: 0.4375rem;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid var(--cf-border);
  border-radius: 0.3125rem;
  cursor: grab;
  transition: transform 0.15s ease, box-shadow 0.15s ease;
}
.kb-card:hover { transform: translateY(-1px); box-shadow: 0 4px 8px -2px rgba(0, 0, 0, 0.3); }
.kb-card-row1 { display: flex; justify-content: space-between; gap: 0.25rem; align-items: flex-start; }
.kb-card-title { font-size: 0.5625rem; font-weight: 600; color: var(--cf-text); line-height: 1.3; flex: 1; min-width: 0; }
.kb-tag {
  font-size: 0.4375rem; font-weight: 700;
  padding: 0.0625rem 0.3125rem;
  border-radius: 999px;
  white-space: nowrap;
  flex-shrink: 0;
}
.kb-tag-amber  { background: rgba(196, 196, 196, 0.2); color: rgb(196, 196, 196); }
.kb-tag-violet { background: rgba(163, 163, 163, 0.2); color: rgb(212, 212, 212); }
.kb-tag-sky    { background: rgba(212, 212, 212, 0.2); color: #d4d4d4; }
.kb-tag-green  { background: rgba(122, 122, 122, 0.2); color: rgb(171, 171, 171); }
.kb-tag-red    { background: rgba(239, 68, 68, 0.2); color: rgb(248, 113, 113); }
.kb-tag-blue   { background: rgba(212, 212, 212, 0.2); color: #d4d4d4; }
.kb-tag-rose   { background: rgba(122, 122, 122, 0.2); color: rgb(171, 171, 171); }
.kb-card-row2 { display: flex; align-items: center; gap: 0.25rem; margin-top: 0.3125rem; font-size: 0.4375rem; color: var(--cf-muted); }
.kb-tiny-icon { width: 0.5rem; height: 0.5rem; }
.kb-card-rating { display: flex; gap: 0.0625rem; margin-top: 0.25rem; }
.kb-star { width: 0.4375rem; height: 0.4375rem; color: rgba(255, 255, 255, 0.15); }
.kb-star-on { color: rgb(251, 191, 36); fill: rgb(251, 191, 36); }

.kb-anim-0 { animation: kb-fade 0.4s ease-out 0.05s both; }
.kb-anim-1 { animation: kb-fade 0.4s ease-out 0.15s both; }
.kb-anim-2 { animation: kb-fade 0.4s ease-out 0.25s both; }
@keyframes kb-fade { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: translateY(0); } }
</style>
