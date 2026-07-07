<script setup lang="ts">
import { Zap, Clock, GitBranch, Send, Tag, FileText, Webhook, MessageSquare, Save, Search } from 'lucide-vue-next'
import MockupCrmFrame from './MockupCrmFrame.vue'

const crumbs = [{ label: 'Automações' }, { label: 'Onboarding novo deal', active: true }]

const components = [
  { group: 'GATILHOS', items: [
    { icon: Zap, label: 'Negociação criada' },
    { icon: Zap, label: 'Mudou de etapa' },
    { icon: Zap, label: 'Marcado como ganho' },
  ]},
  { group: 'AÇÕES', items: [
    { icon: Send, label: 'Enviar template WhatsApp' },
    { icon: MessageSquare, label: 'Enviar email' },
    { icon: FileText, label: 'Adicionar observação' },
    { icon: Tag, label: 'Marcar como ganho' },
    { icon: Webhook, label: 'Requisição HTTP' },
  ]},
  { group: 'CONDIÇÕES', items: [
    { icon: GitBranch, label: 'Condição (se/então)' },
    { icon: Clock, label: 'Aguardar' },
  ]},
]
</script>

<template>
  <MockupCrmFrame theme="dark" active-icon="Zap" :crumbs="crumbs">
    <header class="au-head">
      <div>
        <h2 class="au-title">Onboarding novo deal</h2>
        <span class="au-sub">Editado há 2 min · 24 execuções esta semana</span>
      </div>
      <div class="au-actions">
        <button class="au-btn-ghost">Cancelar</button>
        <button class="au-btn-primary"><Save class="h-2.5 w-2.5" /> Publicar</button>
      </div>
    </header>

    <div class="au-grid">
      <aside class="au-sidebar">
        <div class="au-side-search">
          <Search class="au-search-icon" />
          <span>Buscar componente…</span>
        </div>
        <div v-for="group in components" :key="group.group" class="au-group">
          <span class="au-group-l">{{ group.group }}</span>
          <div
            v-for="item in group.items"
            :key="item.label"
            class="au-comp"
          >
            <component :is="item.icon" class="au-comp-icon" />
            <span>{{ item.label }}</span>
          </div>
        </div>
      </aside>

      <section class="au-canvas">
        <!-- nodes -->
        <div class="au-node au-node-trigger au-node-1">
          <div class="au-node-head"><Zap class="au-node-icon" /> Gatilho</div>
          <div class="au-node-body">Negociação criada</div>
        </div>
        <div class="au-connector au-conn-1" />

        <div class="au-node au-node-cond au-node-2">
          <div class="au-node-head"><GitBranch class="au-node-icon" /> Condição</div>
          <div class="au-node-body">Valor &gt; R$ 5.000?</div>
          <div class="au-branch-labels">
            <span class="au-branch-y">Sim</span>
            <span class="au-branch-n">Não</span>
          </div>
        </div>
        <div class="au-fork">
          <div class="au-fork-line au-fork-left" />
          <div class="au-fork-line au-fork-right" />
        </div>

        <div class="au-node au-node-action au-node-3a">
          <div class="au-node-head"><Send class="au-node-icon" /> Enviar template</div>
          <div class="au-node-body">Boas-vindas — VIP</div>
        </div>
        <div class="au-node au-node-action au-node-3b">
          <div class="au-node-head"><FileText class="au-node-icon" /> Adicionar observação</div>
          <div class="au-node-body">"Lead em qualificação"</div>
        </div>

        <div class="au-connector au-conn-3a" />
        <div class="au-connector au-conn-3b" />

        <div class="au-node au-node-wait au-node-4a">
          <div class="au-node-head"><Clock class="au-node-icon" /> Aguardar</div>
          <div class="au-node-body">20 minutos</div>
        </div>
        <div class="au-node au-node-wait au-node-4b">
          <div class="au-node-head"><Clock class="au-node-icon" /> Aguardar</div>
          <div class="au-node-body">2 horas úteis</div>
        </div>

        <!-- minimap -->
        <div class="au-minimap">
          <div class="au-mini-block au-mini-1" />
          <div class="au-mini-block au-mini-2" />
          <div class="au-mini-block au-mini-3a" />
          <div class="au-mini-block au-mini-3b" />
          <div class="au-mini-block au-mini-4a" />
          <div class="au-mini-block au-mini-4b" />
        </div>
      </section>
    </div>
  </MockupCrmFrame>
</template>

<style scoped>
.au-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 0.5rem; margin-bottom: 0.625rem; flex-wrap: wrap; }
.au-title { font-size: 0.95rem; font-weight: 800; color: var(--cf-text); }
.au-sub { font-size: 0.5625rem; color: var(--cf-muted); }
.au-actions { display: inline-flex; gap: 0.25rem; }
.au-btn-ghost {
  padding: 0.3125rem 0.625rem;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid var(--cf-border);
  border-radius: 0.25rem;
  color: var(--cf-text);
  font-size: 0.5625rem; font-weight: 600;
  cursor: pointer;
}
.au-btn-primary {
  display: inline-flex; align-items: center; gap: 0.1875rem;
  padding: 0.3125rem 0.75rem;
  background: var(--cf-primary); color: #1a1500;
  border: none; border-radius: 0.25rem;
  font-size: 0.5625rem; font-weight: 700;
  cursor: pointer;
}

.au-grid { display: grid; grid-template-columns: 9.5rem 1fr; gap: 0.5rem; height: 360px; }

/* Sidebar */
.au-sidebar {
  display: flex; flex-direction: column;
  background: rgba(255, 255, 255, 0.015);
  border: 1px solid var(--cf-border);
  border-radius: 0.375rem;
  padding: 0.375rem;
  overflow-y: auto;
}
.au-side-search {
  display: flex; align-items: center; gap: 0.25rem;
  padding: 0.25rem 0.4375rem;
  background: var(--cf-input);
  border: 1px solid var(--cf-border);
  border-radius: 0.25rem;
  color: var(--cf-muted);
  font-size: 0.5rem;
  margin-bottom: 0.375rem;
}
.au-search-icon { width: 0.5rem; height: 0.5rem; }
.au-group { display: flex; flex-direction: column; gap: 0.125rem; margin-bottom: 0.5rem; }
.au-group-l { font-size: 0.4375rem; font-weight: 700; color: var(--cf-muted); text-transform: uppercase; letter-spacing: 0.06em; padding: 0 0.25rem; margin-bottom: 0.125rem; }
.au-comp {
  display: flex; align-items: center; gap: 0.25rem;
  padding: 0.25rem 0.375rem;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid transparent;
  border-radius: 0.25rem;
  font-size: 0.5rem;
  color: var(--cf-text);
  cursor: grab;
  transition: background 0.15s ease;
}
.au-comp:hover { background: rgba(255, 255, 255, 0.05); border-color: var(--cf-border); }
.au-comp-icon { width: 0.5625rem; height: 0.5625rem; color: var(--cf-muted); }

/* Canvas */
.au-canvas {
  position: relative;
  background: var(--cf-input);
  border: 1px solid var(--cf-border);
  border-radius: 0.375rem;
  background-image: radial-gradient(circle, rgba(255,255,255,0.04) 1px, transparent 1px);
  background-size: 14px 14px;
  overflow: hidden;
}

.au-node {
  position: absolute;
  width: 9rem;
  padding: 0.4375rem 0.5rem;
  border-radius: 0.3125rem;
  border: 1px solid var(--cf-border);
  background: rgba(15, 23, 42, 0.85);
  box-shadow: 0 4px 12px -2px rgba(0, 0, 0, 0.5);
  font-size: 0.5rem;
  animation: au-pop 0.4s ease-out both;
}
@keyframes au-pop { from { opacity: 0; transform: scale(0.9); } to { opacity: 1; transform: scale(1); } }
.au-node-head {
  display: flex; align-items: center; gap: 0.25rem;
  font-size: 0.4375rem; font-weight: 700;
  text-transform: uppercase; letter-spacing: 0.04em;
  margin-bottom: 0.125rem;
  color: var(--cf-muted);
}
.au-node-icon { width: 0.5rem; height: 0.5rem; }
.au-node-body { font-size: 0.5625rem; font-weight: 600; color: var(--cf-text); }

.au-node-trigger {
  border-color: rgb(245, 158, 11);
  box-shadow: 0 0 0 1px rgba(245, 158, 11, 0.3), 0 4px 12px -2px rgba(245, 158, 11, 0.25);
}
.au-node-trigger .au-node-head { color: rgb(251, 191, 36); }
.au-node-cond {
  border-color: rgb(184, 184, 184);
}
.au-node-cond .au-node-head { color: rgb(207, 207, 207); }
.au-node-action {
  border-color: rgb(212, 212, 212);
}
.au-node-action .au-node-head { color: #d4d4d4; }
.au-node-wait {
  border-color: rgb(100, 116, 139);
}

/* Positioning */
.au-node-1 { top: 1rem; left: 50%; transform: translateX(-50%); animation-delay: 0.05s; }
.au-conn-1 { position: absolute; top: 3.75rem; left: 50%; width: 2px; height: 1rem; background: rgba(255,255,255,0.2); transform: translateX(-50%); }
.au-node-2 { top: 4.75rem; left: 50%; transform: translateX(-50%); animation-delay: 0.15s; }
.au-branch-labels { display: flex; justify-content: space-between; margin-top: 0.25rem; font-size: 0.4375rem; font-weight: 700; }
.au-branch-y { color: rgb(74, 222, 128); }
.au-branch-n { color: rgb(248, 113, 113); }

.au-fork {
  position: absolute; top: 8.25rem; left: 50%; width: 12rem; height: 0.625rem;
  transform: translateX(-50%);
}
.au-fork-line { position: absolute; top: 0; width: 50%; height: 0.625rem; border-top: 2px solid rgba(255,255,255,0.2); border-right: 0; border-bottom: 0; border-left: 0; }
.au-fork-left  { left: 0; border-left: 2px solid rgba(255,255,255,0.2); border-top-left-radius: 0.5rem; }
.au-fork-right { right: 0; border-right: 2px solid rgba(255,255,255,0.2); border-top-right-radius: 0.5rem; }

.au-node-3a { top: 9.25rem; left: calc(50% - 7rem); animation-delay: 0.25s; }
.au-node-3b { top: 9.25rem; left: calc(50% + 1rem); animation-delay: 0.28s; }
.au-conn-3a { position: absolute; top: 12rem; left: calc(50% - 2.5rem); width: 2px; height: 0.875rem; background: rgba(255,255,255,0.2); }
.au-conn-3b { position: absolute; top: 12rem; left: calc(50% + 5.5rem); width: 2px; height: 0.875rem; background: rgba(255,255,255,0.2); }
.au-node-4a { top: 12.875rem; left: calc(50% - 7rem); animation-delay: 0.35s; }
.au-node-4b { top: 12.875rem; left: calc(50% + 1rem); animation-delay: 0.38s; }

/* Minimap */
.au-minimap {
  position: absolute;
  right: 0.5rem; bottom: 0.5rem;
  width: 4.5rem; height: 3rem;
  background: rgba(15, 23, 42, 0.85);
  border: 1px solid var(--cf-border);
  border-radius: 0.25rem;
  overflow: hidden;
}
.au-mini-block { position: absolute; background: rgba(255,255,255,0.25); border-radius: 1px; }
.au-mini-1  { top: 8%;  left: 40%; width: 20%; height: 12%; background: rgb(251, 191, 36); }
.au-mini-2  { top: 28%; left: 40%; width: 20%; height: 12%; background: rgb(212, 212, 212); }
.au-mini-3a { top: 48%; left: 18%; width: 20%; height: 12%; background: rgb(163, 163, 163); }
.au-mini-3b { top: 48%; left: 62%; width: 20%; height: 12%; background: rgb(163, 163, 163); }
.au-mini-4a { top: 68%; left: 18%; width: 20%; height: 12%; }
.au-mini-4b { top: 68%; left: 62%; width: 20%; height: 12%; }

@media (max-width: 700px) {
  .au-grid { grid-template-columns: 1fr; height: auto; }
  .au-sidebar { max-height: 12rem; }
  .au-canvas { height: 360px; }
}
</style>
