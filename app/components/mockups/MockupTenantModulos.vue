<script setup lang="ts">
import {
  MessageSquare, Plug, FileText, ClipboardList, Layout, Globe, Database, Radio, Zap,
  Edit3, Package as PackageIcon,
} from 'lucide-vue-next'
import MockupAdminFrame from './MockupAdminFrame.vue'

const crumbs = [{ label: 'Administração' }, { label: 'Modulos', active: true }]

interface Mod {
  l: string
  icon: any
  tone: string
  status: string
  unidade: string
  quota: string
  preco: string
  modalidade: string
  flag: string
}

const modulos: Mod[] = [
  { l: 'Fila de Mensagens', icon: MessageSquare, tone: 'sky',    status: 'Não isento', unidade: 'mensagem', quota: '10000', preco: 'R$ 0,06', modalidade: 'Pagamento diário', flag: 'Recorrente' },
  { l: 'Integrações',       icon: Plug,          tone: 'sky',    status: 'Isento',     unidade: 'integração', quota: '—',    preco: 'R$ 0,00', modalidade: 'Pode ativar grátis', flag: 'Sem custo' },
  { l: 'Propostas',         icon: FileText,      tone: 'violet', status: 'Não isento', unidade: 'proposta', quota: '50',    preco: 'R$ 0,80', modalidade: 'Pagamento diário', flag: 'Recorrente' },
  { l: 'Formulários',       icon: ClipboardList, tone: 'green',  status: 'Não isento', unidade: 'formulário', quota: '5',   preco: 'R$ 9,90', modalidade: 'Pagamento mensal', flag: 'Recorrente' },
  { l: 'Landing Pages',     icon: Layout,        tone: 'amber',  status: 'Não isento', unidade: 'landing page', quota: '3', preco: 'R$ 19,90', modalidade: 'Pagamento mensal', flag: 'Recorrente' },
  { l: 'Domínios',          icon: Globe,         tone: 'pink',   status: 'Não isento', unidade: 'domínio', quota: '1',     preco: 'R$ 14,90', modalidade: 'Pagamento mensal', flag: 'Recorrente' },
  { l: 'Armazenamento',     icon: Database,      tone: 'sky',    status: 'Não isento', unidade: 'GB',      quota: '1',     preco: 'R$ 1,49', modalidade: 'Cada 1 GB de armazenamento.', flag: 'Recorrente' },
  { l: 'Canais',            icon: Radio,         tone: 'red',    status: 'Não isento', unidade: 'canal',   quota: '—',     preco: 'R$ 9,90', modalidade: 'Pagamento mensal', flag: 'Recorrente' },
  { l: 'Automações',        icon: Zap,           tone: 'amber',  status: 'Não isento', unidade: 'automação', quota: '—',   preco: 'R$ 0,02', modalidade: 'Pagamento por execução.', flag: 'Recorrente' },
]
</script>

<template>
  <MockupAdminFrame active-item="Modulos" :crumbs="crumbs">
    <header class="tm-head">
      <div class="tm-head-left">
        <PackageIcon class="h-3.5 w-3.5 text-primary-ink" style="color: var(--cf-active-text);" />
        <h2 class="tm-title">Módulos</h2>
      </div>
      <p class="tm-sub">Gerencie os módulos do tenant e seus preços para as empresas.</p>
    </header>

    <div class="tm-grid">
      <article v-for="(m, i) in modulos" :key="m.l + i" :class="['tm-card', `tm-anim-${i % 3}`]">
        <header class="tm-card-head">
          <span :class="['tm-icon', `tm-tone-${m.tone}`]"><component :is="m.icon" class="h-3 w-3" /></span>
          <span class="tm-card-l">{{ m.l }}</span>
          <span :class="['tm-flag', m.flag === 'Sem custo' && 'tm-flag-free']">{{ m.flag }}</span>
        </header>

        <div class="tm-card-body">
          <div class="tm-stat"><span>Tipo</span><strong>{{ m.unidade }}</strong></div>
          <div class="tm-stat"><span>Unidade</span><strong>{{ m.unidade }}</strong></div>
          <div class="tm-stat"><span>Quota grátis</span><strong>{{ m.quota }}</strong></div>
          <div class="tm-stat"><span>Preço atual</span><strong class="tm-price">{{ m.preco }}</strong></div>
          <div class="tm-stat"><span>Modalidade</span><strong class="tm-modalidade">{{ m.modalidade }}</strong></div>
        </div>

        <div class="tm-card-actions">
          <button class="tm-btn-primary"><Edit3 class="h-2.5 w-2.5" /> Editar</button>
          <button class="tm-btn-ghost"><PackageIcon class="h-2.5 w-2.5" /> Pacotes</button>
        </div>
      </article>
    </div>
  </MockupAdminFrame>
</template>

<style scoped>
.tm-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 0.5rem; flex-wrap: wrap; margin-bottom: 0.75rem; }
.tm-head-left { display: flex; align-items: center; gap: 0.375rem; }
.tm-title { font-size: 0.95rem; font-weight: 800; color: var(--cf-text); }
.tm-sub { font-size: 0.5625rem; color: var(--cf-muted); }

.tm-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.625rem; }
.tm-card {
  display: flex; flex-direction: column; gap: 0.5rem;
  padding: 0.75rem;
  background: rgba(255, 255, 255, 0.015);
  border: 1px solid var(--cf-border);
  border-radius: 0.5rem;
}
.tm-card-head { display: flex; align-items: center; gap: 0.375rem; }
.tm-icon {
  display: inline-flex; align-items: center; justify-content: center;
  width: 1.25rem; height: 1.25rem; border-radius: 0.25rem;
  flex-shrink: 0;
}
.tm-tone-sky { background: rgba(212, 212, 212, 0.15); color: #d4d4d4; }
.tm-tone-violet { background: rgba(163, 163, 163, 0.15); color: rgb(212, 212, 212); }
.tm-tone-green { background: rgba(122, 122, 122, 0.15); color: rgb(171, 171, 171); }
.tm-tone-amber { background: rgba(196, 196, 196, 0.15); color: rgb(196, 196, 196); }
.tm-tone-pink { background: rgba(212, 212, 212, 0.15); color: #d4d4d4; }
.tm-tone-red { background: rgba(163, 163, 163, 0.15); color: rgb(212, 212, 212); }

.tm-card-l { font-weight: 700; color: var(--cf-text); font-size: 0.6875rem; flex: 1; }
.tm-flag {
  font-size: 0.5rem; font-weight: 700;
  padding: 0.0625rem 0.375rem;
  background: rgba(212, 212, 212, 0.18);
  color: var(--cf-active-text);
  border-radius: 999px;
}
.tm-flag-free { background: rgba(34, 197, 94, 0.18); color: rgb(74, 222, 128); }

.tm-card-body {
  display: flex; flex-direction: column; gap: 0.1875rem;
  padding-top: 0.375rem;
  border-top: 1px dashed var(--cf-border);
}
.tm-stat { display: flex; justify-content: space-between; gap: 0.5rem; font-size: 0.5625rem; }
.tm-stat span { color: var(--cf-muted); }
.tm-stat strong { color: var(--cf-text); font-weight: 600; text-align: right; }
.tm-price { color: var(--cf-active-text) !important; font-weight: 700 !important; }
.tm-modalidade { font-size: 0.5rem; color: var(--cf-muted) !important; font-weight: 500 !important; }

.tm-card-actions { display: flex; gap: 0.25rem; padding-top: 0.25rem; border-top: 1px solid var(--cf-border); }
.tm-btn-primary {
  display: inline-flex; align-items: center; justify-content: center; gap: 0.25rem;
  flex: 1;
  padding: 0.3125rem;
  background: var(--cf-primary); color: #1a1500;
  border: none; border-radius: 0.25rem;
  font-size: 0.5625rem; font-weight: 600;
  cursor: pointer;
}
.tm-btn-ghost {
  display: inline-flex; align-items: center; justify-content: center; gap: 0.25rem;
  flex: 1;
  padding: 0.3125rem;
  background: transparent; color: var(--cf-text);
  border: 1px solid var(--cf-border); border-radius: 0.25rem;
  font-size: 0.5625rem; font-weight: 600;
  cursor: pointer;
}

.tm-anim-0 { animation: tm-fade 0.4s ease-out 0.1s both; }
.tm-anim-1 { animation: tm-fade 0.4s ease-out 0.2s both; }
.tm-anim-2 { animation: tm-fade 0.4s ease-out 0.3s both; }
@keyframes tm-fade { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }

@media (max-width: 800px) { .tm-grid { grid-template-columns: 1fr 1fr; } }
@media (max-width: 500px) { .tm-grid { grid-template-columns: 1fr; } }
</style>
