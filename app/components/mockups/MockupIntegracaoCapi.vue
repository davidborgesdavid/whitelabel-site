<script setup lang="ts">
import { ChevronDown } from 'lucide-vue-next'
import MockupCrmFrame from './MockupCrmFrame.vue'

const crumbs = [{ label: 'Integrações' }, { label: 'CAPI', active: true }]

const events = [
  { label: 'Negócio criado', tag: 'Lead', on: true },
  { label: 'Negócio marcado como ganho', tag: 'Purchase', on: true },
  { label: 'Negócio marcado como perdido', tag: 'CustomEvent', on: false },
]
</script>

<template>
  <MockupCrmFrame theme="dark" active-icon="LayoutGrid" :crumbs="crumbs">
    <header class="cp-page-head">
      <h2 class="cp-title">Editar Integração Facebook Conversions API</h2>
      <p class="cp-sub">CAPI</p>
    </header>

    <div class="cp-row-2-1">
      <div class="cp-field">
        <label>Nome</label>
        <div class="cp-input"><span>CAPI</span></div>
      </div>
      <div class="cp-field">
        <label>Status</label>
        <div class="cp-input"><span>Ativo</span><ChevronDown class="cp-chev" /></div>
      </div>
    </div>

    <div class="cp-row-3">
      <div class="cp-field">
        <label>Emails de notificação</label>
        <div class="cp-input"><span class="cp-muted">Digite um email e pressione Enter</span></div>
        <span class="cp-help">Máximo 3 emails</span>
      </div>
      <div class="cp-field">
        <label>Funis</label>
        <div class="cp-input"><span>Funil Comercial</span><ChevronDown class="cp-chev" /></div>
      </div>
      <div class="cp-field">
        <label>Estágios <span class="cp-opt">(opcional)</span></label>
        <div class="cp-input"><span class="cp-muted">Todos os estágios</span><ChevronDown class="cp-chev" /></div>
      </div>
    </div>

    <section class="cp-section">
      <h3 class="cp-section-title">Configuração Facebook</h3>
      <p class="cp-section-sub">Credenciais da Conversions API</p>

      <div class="cp-row-3">
        <div class="cp-field">
          <label>Access Token</label>
          <div class="cp-input cp-input-with-action">
            <span>•••••••••••••••••</span>
            <button class="cp-disconnect">Desconectar</button>
          </div>
        </div>
        <div class="cp-field">
          <label>Pixel ID (fallback)</label>
          <div class="cp-input"><span class="cp-mono">12345678901234567</span></div>
          <span class="cp-help">Usado quando o negócio não tem landing page (ex: Lead Ads)</span>
        </div>
        <div class="cp-field">
          <label>Test Event Code <span class="cp-opt">(opcional)</span></label>
          <div class="cp-input"><span class="cp-mono">TEST12345</span></div>
        </div>
      </div>

      <div class="cp-toggle-block">
        <span class="cp-toggle cp-toggle-off"><span class="cp-toggle-knob" /></span>
        <div class="cp-toggle-text">
          <span class="cp-toggle-label">Enviar também como evento de website</span>
          <span class="cp-help">Além do envio padrão (system_generated), envia uma cópia do evento com action_source "website" para melhor correlação com o Pixel</span>
        </div>
      </div>
    </section>

    <section class="cp-section">
      <h3 class="cp-section-title">Eventos de Landing Page</h3>
      <p class="cp-section-sub">Nomes dos eventos enviados quando um visitante acessa ou submete a landing page</p>

      <div class="cp-row-2">
        <div class="cp-field">
          <label>Evento de PageView</label>
          <div class="cp-input"><span>PageView</span></div>
        </div>
        <div class="cp-field">
          <label>Evento de Submit</label>
          <div class="cp-input"><span>Lead</span></div>
        </div>
      </div>
    </section>

    <section class="cp-section">
      <h3 class="cp-section-title">Eventos do CRM</h3>
      <p class="cp-section-sub">Configure quais ações do CRM disparam eventos para o Facebook</p>

      <ul class="cp-events">
        <li v-for="(e, i) in events" :key="e.label" :class="['cp-event', `cp-anim-${i}`]">
          <span :class="['cp-toggle', e.on ? 'cp-toggle-on' : 'cp-toggle-off']"><span class="cp-toggle-knob" /></span>
          <span class="cp-event-label">{{ e.label }}</span>
          <span :class="['cp-event-tag', !e.on && 'cp-event-tag-off']">{{ e.tag }}</span>
        </li>
      </ul>
    </section>
  </MockupCrmFrame>
</template>

<style scoped>
.cp-page-head { margin-bottom: 0.875rem; }
.cp-title { font-size: 0.95rem; font-weight: 800; color: var(--cf-text); }
.cp-sub { font-size: 0.625rem; color: var(--cf-muted); margin-top: 0.125rem; }

.cp-field { display: flex; flex-direction: column; gap: 0.25rem; margin-bottom: 0.5rem; min-width: 0; }
.cp-field label { font-size: 0.625rem; font-weight: 600; color: var(--cf-text); }
.cp-opt { color: var(--cf-muted); font-weight: 400; }
.cp-input {
  display: flex; align-items: center; gap: 0.5rem;
  padding: 0.4375rem 0.625rem;
  background: var(--cf-input);
  border: 1px solid var(--cf-border);
  border-radius: 0.375rem;
  color: var(--cf-text);
  height: 1.875rem;
  font-size: 0.6875rem;
  min-width: 0;
}
.cp-input-with-action { padding-right: 0.25rem; }
.cp-chev { width: 0.75rem; height: 0.75rem; margin-left: auto; color: var(--cf-muted); }
.cp-muted { color: var(--cf-muted); }
.cp-mono { font-family: ui-monospace, monospace; font-size: 0.625rem; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.cp-help { font-size: 0.5625rem; color: var(--cf-help); margin-top: 0.125rem; line-height: 1.4; }

.cp-row-2-1 { display: grid; grid-template-columns: 2fr 1fr; gap: 0.625rem; }
.cp-row-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 0.625rem; }
.cp-row-3 { display: grid; grid-template-columns: 1.4fr 1fr 1fr; gap: 0.5rem; }

.cp-disconnect {
  margin-left: auto;
  background: rgba(239, 68, 68, 0.15);
  color: rgb(248, 113, 113);
  border: 1px solid rgba(239, 68, 68, 0.3);
  font-size: 0.5625rem; font-weight: 600;
  padding: 0.25rem 0.5rem;
  border-radius: 0.25rem;
  cursor: pointer;
  flex-shrink: 0;
}

.cp-section {
  margin-top: 0.875rem;
  padding-top: 0.75rem;
  border-top: 1px solid var(--cf-border);
}
.cp-section-title { font-size: 0.75rem; font-weight: 700; color: var(--cf-text); }
.cp-section-sub { font-size: 0.5625rem; color: var(--cf-muted); margin: 0.125rem 0 0.625rem; }

.cp-toggle-block { display: flex; align-items: flex-start; gap: 0.5rem; padding: 0.625rem 0; }
.cp-toggle-text { display: flex; flex-direction: column; gap: 0.125rem; }
.cp-toggle-label { font-size: 0.6875rem; font-weight: 600; color: var(--cf-text); }

.cp-toggle {
  display: inline-flex; align-items: center;
  width: 1.875rem; height: 1rem;
  border-radius: 999px;
  padding: 0.125rem;
  flex-shrink: 0;
  margin-top: 0.125rem;
  transition: background 0.2s ease;
}
.cp-toggle-on { background: var(--cf-primary); justify-content: flex-end; }
.cp-toggle-off { background: var(--cf-border); justify-content: flex-start; }
.cp-toggle-knob {
  width: 0.75rem; height: 0.75rem;
  border-radius: 50%;
  background: white;
}

.cp-events { display: flex; flex-direction: column; gap: 0.375rem; list-style: none; padding: 0; margin: 0; }
.cp-event {
  display: flex; align-items: center; gap: 0.625rem;
  padding: 0.5rem 0.625rem;
  background: rgba(255, 255, 255, 0.015);
  border: 1px solid var(--cf-border);
  border-radius: 0.375rem;
}
.cp-event-label { flex: 1; font-size: 0.6875rem; color: var(--cf-text); }
.cp-event-tag {
  font-size: 0.5625rem; font-weight: 700;
  padding: 0.125rem 0.5rem;
  border-radius: 999px;
  background: var(--cf-primary); color: #1a1500;
}
.cp-event-tag-off {
  background: var(--cf-border); color: var(--cf-muted);
}

.cp-anim-0 { animation: cp-fade 0.4s ease-out 0.1s both; }
.cp-anim-1 { animation: cp-fade 0.4s ease-out 0.25s both; }
.cp-anim-2 { animation: cp-fade 0.4s ease-out 0.4s both; }
@keyframes cp-fade { from { opacity: 0; transform: translateX(-4px); } to { opacity: 1; transform: translateX(0); } }

@media (max-width: 700px) {
  .cp-row-3, .cp-row-2-1, .cp-row-2 { grid-template-columns: 1fr; }
}
</style>
