<script setup lang="ts">
import { ChevronsLeft, ChevronLeft, ChevronRight, ChevronsRight, Filter as FilterIcon, ArrowUpDown } from 'lucide-vue-next'
import MockupAdminFrame from './MockupAdminFrame.vue'

const crumbs = [{ label: 'Administração' }, { label: 'Empresas', active: true }]

const rows = [
  { id: '100001', name: 'Empresa Alpha',          sub: 'Em dia',             tone: 'green', users: '3 ativos',  trial: '0',       storage: '0.0 / 1 GB', created: '08/02/2026' },
  { id: '100002', name: 'Beta Studio',            sub: 'Em dia',             tone: 'green', users: '8 ativos',  trial: '2 ativos', storage: '0.1 / 5 GB', created: '07/04/2026' },
  { id: '100003', name: 'Gamma Marketing',        sub: 'Pagamento atrasado', tone: 'amber', users: '4 ativos',  trial: '0',       storage: '0.4 / 1 GB', created: '04/08/2026' },
  { id: '100004', name: 'Delta Comunicação',      sub: 'Sem plano',          tone: 'gray',  users: '4 ativos',  trial: '—',       storage: '0.0 / 0 GB', created: '02/08/2026' },
  { id: '100005', name: 'Epsilon Digital',        sub: 'Em dia',             tone: 'green', users: '12 ativos', trial: '3 ativos', storage: '0.7 / 5 GB', created: '03/05/2026' },
  { id: '100006', name: 'Zeta Agência',           sub: 'Pagamento atrasado', tone: 'amber', users: '2 ativos',  trial: '1 ativo',  storage: '0.1 / 1 GB', created: '01/08/2026' },
  { id: '100007', name: 'Eta Performance',        sub: 'Em dia',             tone: 'green', users: '1 ativo',   trial: '0',       storage: '0.0 / 1 GB', created: '15/04/2026' },
  { id: '100008', name: 'Theta Studio',           sub: 'Em dia',             tone: 'green', users: '5 ativos',  trial: '1 ativo',  storage: '0.3 / 1 GB', created: '08/04/2026' },
  { id: '100009', name: 'Iota Comunicação',       sub: 'Em dia',             tone: 'green', users: '1 ativo',   trial: '0',       storage: '0.0 / 1 GB', created: '14/04/2026' },
  { id: '100010', name: 'Kappa Marketing',        sub: 'Em dia',             tone: 'green', users: '1 ativo',   trial: '0',       storage: '0.1 / 1 GB', created: '04/04/2026' },
  { id: '100011', name: 'Lambda Studio',          sub: 'Em dia',             tone: 'green', users: '1 ativo',   trial: '—',       storage: '0.0 / 1 GB', created: '20/03/2026' },
  { id: '100012', name: 'Mu Tecnologia',          sub: 'Em dia',             tone: 'green', users: '0',         trial: '—',       storage: '0.0 / 1 GB', created: '20/03/2026' },
  { id: '100013', name: 'Nu Agência Digital',     sub: 'Em dia',             tone: 'green', users: '5 ativos',  trial: '0',       storage: '0.5 / 5 GB', created: '20/03/2026' },
  { id: '100014', name: 'Xi Investimentos',       sub: 'Não pago',           tone: 'red',   users: '5 ativos',  trial: '2 ativos', storage: '0.0 / 1 GB', created: '20/03/2026' },
  { id: '100015', name: 'Omicron Comunicação',    sub: 'Em dia',             tone: 'green', users: '4 ativos',  trial: '—',       storage: '0.0 / 1 GB', created: '20/03/2026' },
]
</script>

<template>
  <MockupAdminFrame active-item="Empresas" :crumbs="crumbs">
    <header class="te-head">
      <h2 class="te-title">Empresas</h2>
      <p class="te-sub">Empresas atendidas no seu tenant.</p>
    </header>

    <div class="te-table-wrap">
      <div class="te-table">
        <div class="te-row te-row-head">
          <span><FilterIcon class="te-h-icon" /> ID</span>
          <span><FilterIcon class="te-h-icon" /> Nome <ArrowUpDown class="te-h-icon" /></span>
          <span><FilterIcon class="te-h-icon" /> Assinatura</span>
          <span><FilterIcon class="te-h-icon" /> Usuários</span>
          <span><FilterIcon class="te-h-icon" /> Trial cobrança</span>
          <span><FilterIcon class="te-h-icon" /> Armazenamento</span>
          <span><FilterIcon class="te-h-icon" /> Criado em <ArrowUpDown class="te-h-icon" /></span>
        </div>
        <div v-for="(r, i) in rows" :key="i" :class="['te-row', i % 2 && 'te-row-alt']">
          <span class="te-id">{{ r.id }}</span>
          <span class="te-name">{{ r.name }}</span>
          <span :class="['te-badge', `te-badge-${r.tone}`]">{{ r.sub }}</span>
          <span class="te-cell">{{ r.users }}</span>
          <span class="te-cell te-muted">{{ r.trial }}</span>
          <span class="te-cell te-muted">{{ r.storage }}</span>
          <span class="te-cell te-muted">{{ r.created }}</span>
        </div>
      </div>
    </div>

    <footer class="te-pagination">
      <span class="te-page-l">Linhas por página: <span class="te-page-pill">20</span></span>
      <span class="te-page-info">Mostrando 1 a 15 de 1.873 registros</span>
      <span class="te-page-controls">
        <span class="te-page-l">Página 1 de 94</span>
        <ChevronsLeft class="te-page-btn" />
        <ChevronLeft class="te-page-btn" />
        <ChevronRight class="te-page-btn" />
        <ChevronsRight class="te-page-btn" />
      </span>
    </footer>
  </MockupAdminFrame>
</template>

<style scoped>
.te-head { margin-bottom: 0.625rem; }
.te-title { font-size: 0.95rem; font-weight: 800; color: var(--cf-text); }
.te-sub { font-size: 0.5625rem; color: var(--cf-muted); margin-top: 0.125rem; }

.te-table-wrap { border: 1px solid var(--cf-border); border-radius: 0.5rem; overflow: hidden; }
.te-table { display: flex; flex-direction: column; }
.te-row {
  display: grid; grid-template-columns: 0.5fr 1.4fr 0.9fr 0.7fr 0.7fr 0.8fr 0.7fr;
  gap: 0.5rem; align-items: center;
  padding: 0.4375rem 0.625rem;
  font-size: 0.5625rem;
  border-bottom: 1px solid var(--cf-border);
}
.te-row:last-child { border-bottom: none; }
.te-row-alt { background: rgba(255, 255, 255, 0.012); }
.te-row-head {
  background: rgba(255, 255, 255, 0.03);
  font-size: 0.5rem; font-weight: 700; color: var(--cf-muted);
  text-transform: uppercase; letter-spacing: 0.04em;
}
.te-row-head span { display: inline-flex; align-items: center; gap: 0.25rem; }
.te-h-icon { width: 0.5rem; height: 0.5rem; opacity: 0.5; }
.te-id { font-family: ui-monospace, monospace; font-size: 0.5625rem; color: var(--cf-muted); }
.te-name { font-weight: 600; color: var(--cf-text); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.te-cell { color: var(--cf-text); }
.te-muted { color: var(--cf-muted); }
.te-badge {
  display: inline-flex; align-items: center;
  padding: 0.0625rem 0.4375rem;
  border-radius: 999px;
  font-size: 0.5rem; font-weight: 700;
  width: fit-content;
}
.te-badge-green { background: rgba(34, 197, 94, 0.18); color: rgb(74, 222, 128); }
.te-badge-amber { background: rgba(245, 158, 11, 0.18); color: rgb(251, 191, 36); }
.te-badge-red { background: rgba(239, 68, 68, 0.18); color: rgb(248, 113, 113); }
.te-badge-gray { background: rgba(148, 163, 184, 0.18); color: rgb(148, 163, 184); }

.te-pagination {
  display: flex; align-items: center; justify-content: space-between; gap: 0.5rem;
  margin-top: 0.625rem;
  padding-top: 0.625rem;
  border-top: 1px solid var(--cf-border);
  font-size: 0.5625rem; color: var(--cf-muted);
}
.te-page-pill {
  display: inline-flex; align-items: center;
  padding: 0.0625rem 0.375rem;
  background: var(--cf-input); border: 1px solid var(--cf-border);
  border-radius: 0.25rem; color: var(--cf-text); font-weight: 600;
}
.te-page-controls { display: inline-flex; align-items: center; gap: 0.375rem; }
.te-page-btn { width: 0.875rem; height: 0.875rem; opacity: 0.6; cursor: pointer; }
</style>
