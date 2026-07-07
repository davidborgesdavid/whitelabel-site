<script setup lang="ts">
import { Play, MessageSquare, GitBranch, Send, FormInput, Bot, Save, Search } from 'lucide-vue-next'
import MockupCrmFrame from './MockupCrmFrame.vue'

const crumbs = [{ label: 'Chatbots' }, { label: 'Qualificação de Lead', active: true }]

const components = [
  { group: 'BLOCOS', items: [
    { icon: MessageSquare, label: 'Mensagem' },
    { icon: FormInput, label: 'Pergunta' },
    { icon: GitBranch, label: 'Botões de opção' },
  ]},
  { group: 'LÓGICA', items: [
    { icon: GitBranch, label: 'Ramificação' },
    { icon: Bot, label: 'Agente' },
  ]},
  { group: 'AÇÕES', items: [
    { icon: Send, label: 'Transferir p/ humano' },
    { icon: Send, label: 'Criar negociação' },
  ]},
]
</script>

<template>
  <MockupCrmFrame theme="dark" active-icon="Network" :crumbs="crumbs">
    <header class="cf-head">
      <div>
        <h2 class="cf-title">Qualificação de Lead</h2>
        <span class="cf-sub">3 ramos · 12 blocos · publicado há 1 dia</span>
      </div>
      <div class="cf-actions">
        <button class="cf-btn-ghost">Cancelar</button>
        <button class="cf-btn-primary"><Save class="h-2.5 w-2.5" /> Publicar</button>
      </div>
    </header>

    <div class="cf-grid">
      <aside class="cf-sidebar">
        <div class="cf-side-search">
          <Search class="cf-search-icon" />
          <span>Buscar bloco…</span>
        </div>
        <div v-for="group in components" :key="group.group" class="cf-group">
          <span class="cf-group-l">{{ group.group }}</span>
          <div v-for="item in group.items" :key="item.label" class="cf-comp">
            <component :is="item.icon" class="cf-comp-icon" />
            <span>{{ item.label }}</span>
          </div>
        </div>
      </aside>

      <section class="cf-canvas">
        <!-- Start node -->
        <div class="cf-node cf-node-start cf-node-1">
          <div class="cf-node-head"><Play class="cf-node-icon" /> Início</div>
          <div class="cf-node-body">Quando alguém manda mensagem</div>
        </div>
        <div class="cf-connector cf-conn-1" />

        <!-- Welcome -->
        <div class="cf-node cf-node-msg cf-node-2">
          <div class="cf-node-head"><MessageSquare class="cf-node-icon" /> Mensagem</div>
          <div class="cf-node-body">Oi! Sou o bot da Marca. Como posso ajudar?</div>
        </div>
        <div class="cf-connector cf-conn-2" />

        <!-- Buttons -->
        <div class="cf-node cf-node-buttons cf-node-3">
          <div class="cf-node-head"><GitBranch class="cf-node-icon" /> Botões</div>
          <div class="cf-node-body">Escolha uma opção:</div>
          <div class="cf-btn-list">
            <span class="cf-mini-btn">1. Quero comprar</span>
            <span class="cf-mini-btn">2. Já sou cliente</span>
            <span class="cf-mini-btn">3. Falar com humano</span>
          </div>
        </div>

        <!-- Fork lines -->
        <div class="cf-fork">
          <div class="cf-fork-line cf-fork-l" />
          <div class="cf-fork-line cf-fork-c" />
          <div class="cf-fork-line cf-fork-r" />
        </div>

        <!-- 3 branches -->
        <div class="cf-node cf-node-action cf-node-4a">
          <div class="cf-node-head"><Send class="cf-node-icon" /> Criar negócio</div>
          <div class="cf-node-body">Novo deal no funil Vendas</div>
        </div>
        <div class="cf-node cf-node-ai cf-node-4b">
          <div class="cf-node-head"><Bot class="cf-node-icon" /> Agente IA</div>
          <div class="cf-node-body">Atendimento técnico — base de FAQ</div>
        </div>
        <div class="cf-node cf-node-action cf-node-4c">
          <div class="cf-node-head"><Send class="cf-node-icon" /> Transferir</div>
          <div class="cf-node-body">Inbox humano — Comercial</div>
        </div>

        <div class="cf-minimap">
          <span class="cf-mini-1" />
          <span class="cf-mini-2" />
          <span class="cf-mini-3" />
          <span class="cf-mini-4a" />
          <span class="cf-mini-4b" />
          <span class="cf-mini-4c" />
        </div>
      </section>
    </div>
  </MockupCrmFrame>
</template>

<style scoped>
.cf-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 0.5rem; margin-bottom: 0.625rem; flex-wrap: wrap; }
.cf-title { font-size: 0.95rem; font-weight: 800; color: var(--cf-text); }
.cf-sub { font-size: 0.5625rem; color: var(--cf-muted); }
.cf-actions { display: inline-flex; gap: 0.25rem; }
.cf-btn-ghost {
  padding: 0.3125rem 0.625rem;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid var(--cf-border);
  border-radius: 0.25rem;
  color: var(--cf-text);
  font-size: 0.5625rem; font-weight: 600;
  cursor: pointer;
}
.cf-btn-primary {
  display: inline-flex; align-items: center; gap: 0.1875rem;
  padding: 0.3125rem 0.75rem;
  background: var(--cf-primary); color: #1a1500;
  border: none; border-radius: 0.25rem;
  font-size: 0.5625rem; font-weight: 700;
  cursor: pointer;
}

.cf-grid { display: grid; grid-template-columns: 9rem 1fr; gap: 0.5rem; height: 360px; }
.cf-sidebar {
  display: flex; flex-direction: column;
  background: rgba(255, 255, 255, 0.015);
  border: 1px solid var(--cf-border);
  border-radius: 0.375rem;
  padding: 0.375rem;
  overflow-y: auto;
}
.cf-side-search {
  display: flex; align-items: center; gap: 0.25rem;
  padding: 0.25rem 0.4375rem;
  background: var(--cf-input);
  border: 1px solid var(--cf-border);
  border-radius: 0.25rem;
  color: var(--cf-muted);
  font-size: 0.5rem;
  margin-bottom: 0.375rem;
}
.cf-search-icon { width: 0.5rem; height: 0.5rem; }
.cf-group { display: flex; flex-direction: column; gap: 0.125rem; margin-bottom: 0.5rem; }
.cf-group-l { font-size: 0.4375rem; font-weight: 700; color: var(--cf-muted); text-transform: uppercase; letter-spacing: 0.06em; padding: 0 0.25rem; }
.cf-comp {
  display: flex; align-items: center; gap: 0.25rem;
  padding: 0.25rem 0.375rem;
  background: rgba(255, 255, 255, 0.02);
  border-radius: 0.25rem;
  font-size: 0.5rem;
  color: var(--cf-text);
  cursor: grab;
}
.cf-comp:hover { background: rgba(255, 255, 255, 0.05); }
.cf-comp-icon { width: 0.5625rem; height: 0.5625rem; color: var(--cf-muted); }

.cf-canvas {
  position: relative;
  background: var(--cf-input);
  border: 1px solid var(--cf-border);
  border-radius: 0.375rem;
  background-image: radial-gradient(circle, rgba(255,255,255,0.04) 1px, transparent 1px);
  background-size: 14px 14px;
  overflow: hidden;
}

.cf-node {
  position: absolute;
  width: 9.5rem;
  padding: 0.4375rem 0.5rem;
  background: rgba(15, 23, 42, 0.85);
  border: 1px solid var(--cf-border);
  border-radius: 0.3125rem;
  box-shadow: 0 4px 12px -2px rgba(0, 0, 0, 0.5);
  animation: cf-pop 0.4s ease-out both;
}
@keyframes cf-pop { from { opacity: 0; transform: scale(0.9); } to { opacity: 1; transform: scale(1); } }
.cf-node-head {
  display: flex; align-items: center; gap: 0.25rem;
  font-size: 0.4375rem; font-weight: 700;
  text-transform: uppercase; letter-spacing: 0.04em;
  color: var(--cf-muted);
  margin-bottom: 0.1875rem;
}
.cf-node-icon { width: 0.5rem; height: 0.5rem; }
.cf-node-body { font-size: 0.5rem; color: var(--cf-text); line-height: 1.35; }

.cf-node-start { border-color: rgb(212, 212, 212); box-shadow: 0 0 0 1px rgba(212,212,212,0.3), 0 4px 12px -2px rgba(212,212,212,0.25); }
.cf-node-start .cf-node-head { color: #d4d4d4; }
.cf-node-msg { border-color: rgb(115, 115, 115); }
.cf-node-msg .cf-node-head { color: rgb(212, 212, 212); }
.cf-node-buttons { border-color: rgb(184, 184, 184); }
.cf-node-buttons .cf-node-head { color: rgb(207, 207, 207); }
.cf-node-action { border-color: rgb(171, 171, 171); }
.cf-node-action .cf-node-head { color: rgb(196, 196, 196); }
.cf-node-ai { border-color: rgb(138, 138, 138); }
.cf-node-ai .cf-node-head { color: #d4d4d4; }

.cf-btn-list { display: flex; flex-direction: column; gap: 0.125rem; margin-top: 0.25rem; }
.cf-mini-btn {
  padding: 0.125rem 0.3125rem;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid var(--cf-border);
  border-radius: 0.125rem;
  font-size: 0.4375rem;
  color: var(--cf-text);
}

/* Position */
.cf-node-1 { top: 0.5rem; left: 50%; transform: translateX(-50%); animation-delay: 0.05s; }
.cf-conn-1 { position: absolute; top: 3rem; left: 50%; width: 2px; height: 0.625rem; background: rgba(255,255,255,0.2); transform: translateX(-50%); }
.cf-node-2 { top: 3.625rem; left: 50%; transform: translateX(-50%); animation-delay: 0.15s; }
.cf-conn-2 { position: absolute; top: 6rem; left: 50%; width: 2px; height: 0.625rem; background: rgba(255,255,255,0.2); transform: translateX(-50%); }
.cf-node-3 { top: 6.625rem; left: 50%; transform: translateX(-50%); animation-delay: 0.25s; }

.cf-fork {
  position: absolute; top: 11.5rem; left: 50%; width: 17rem;
  transform: translateX(-50%);
  height: 0.5rem;
}
.cf-fork-line { position: absolute; top: 0; height: 0.5rem; border-top: 2px solid rgba(255,255,255,0.2); }
.cf-fork-l { left: 0; width: 50%; border-left: 2px solid rgba(255,255,255,0.2); border-top-left-radius: 0.375rem; }
.cf-fork-c { left: 50%; transform: translateX(-50%); width: 2px; border-top: 0; border-left: 2px solid rgba(255,255,255,0.2); top: -2px; height: 0.5rem; }
.cf-fork-r { right: 0; width: 50%; border-right: 2px solid rgba(255,255,255,0.2); border-top-right-radius: 0.375rem; }

.cf-node-4a { top: 12rem; left: calc(50% - 13rem); animation-delay: 0.35s; }
.cf-node-4b { top: 12rem; left: 50%; transform: translateX(-50%); animation-delay: 0.4s; }
.cf-node-4c { top: 12rem; left: calc(50% + 3.5rem); animation-delay: 0.45s; }

.cf-minimap {
  position: absolute;
  right: 0.5rem; bottom: 0.5rem;
  width: 4.5rem; height: 3rem;
  background: rgba(15, 23, 42, 0.85);
  border: 1px solid var(--cf-border);
  border-radius: 0.25rem;
}
.cf-minimap span { position: absolute; border-radius: 1px; background: rgba(255,255,255,0.25); }
.cf-mini-1  { top: 8%;  left: 40%; width: 20%; height: 10%; background: rgb(163, 163, 163); }
.cf-mini-2  { top: 24%; left: 40%; width: 20%; height: 10%; background: rgb(163, 163, 163); }
.cf-mini-3  { top: 40%; left: 40%; width: 20%; height: 12%; background: rgb(212, 212, 212); }
.cf-mini-4a { top: 70%; left: 8%;  width: 22%; height: 10%; background: rgb(245, 158, 11); }
.cf-mini-4b { top: 70%; left: 40%; width: 22%; height: 10%; background: rgb(163, 163, 163); }
.cf-mini-4c { top: 70%; left: 72%; width: 22%; height: 10%; background: rgb(245, 158, 11); }

@media (max-width: 700px) {
  .cf-grid { grid-template-columns: 1fr; height: auto; }
  .cf-sidebar { max-height: 10rem; }
  .cf-canvas { height: 360px; }
}
</style>
