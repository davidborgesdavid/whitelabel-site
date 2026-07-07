<script setup lang="ts">
import { ChevronDown, Check, ArrowRight, Plus, Trash2 } from 'lucide-vue-next'
import MockupCrmFrame from './MockupCrmFrame.vue'

const crumbs = [{ label: 'Integrações' }, { label: 'FB', active: true }]

const fields = [
  { fb: 'full_name', crm: 'Título da negociação' },
  { fb: 'email', crm: 'E-mail' },
  { fb: 'phone_number', crm: 'Telefone da pessoa' },
  { fb: 'Campaign Name', crm: 'UTM Campaign' },
  { fb: 'Ad Set Name', crm: 'UTM Medium' },
  { fb: 'Ad Name', crm: 'UTM Source' },
]
</script>

<template>
  <MockupCrmFrame theme="dark" active-icon="LayoutGrid" :crumbs="crumbs">
    <header class="la-page-head">
      <h2 class="la-title">Editar Integração Facebook Lead Ads</h2>
      <p class="la-sub">FB</p>
    </header>

    <div class="la-banner">
      <span class="la-banner-icon"><Check class="h-2.5 w-2.5 text-white" /></span>
      <div class="la-banner-text">
        <strong>Conta Facebook conectada</strong>
        <span>O acesso OAuth está configurado e ativo</span>
      </div>
      <button class="la-disconnect">Desconectar</button>
    </div>

    <div class="la-row-2-1">
      <div class="la-field">
        <label>Nome</label>
        <div class="la-input"><span>FB</span></div>
      </div>
      <div class="la-field">
        <label>Status</label>
        <div class="la-input"><span>Ativo</span><ChevronDown class="la-chev" /></div>
      </div>
    </div>

    <div class="la-row-3">
      <div class="la-field">
        <label>Emails de notificação</label>
        <div class="la-input"><span class="la-muted">Digite um email e pressione Enter</span></div>
        <span class="la-help">Máximo 3 emails</span>
      </div>
      <div class="la-field">
        <label>Funil</label>
        <div class="la-input"><span>Funil Comercial</span><ChevronDown class="la-chev" /></div>
      </div>
      <div class="la-field">
        <label>Estágio inicial</label>
        <div class="la-input"><span class="la-muted">Primeiro estágio do funil</span><ChevronDown class="la-chev" /></div>
      </div>
    </div>

    <section class="la-section">
      <h3 class="la-section-title">Configuração da Página</h3>
      <p class="la-section-sub">Selecione a página e formulário do Facebook</p>

      <div class="la-field">
        <label>Página do Facebook</label>
        <div class="la-input la-input-half"><span class="la-muted">Selecione uma página</span><ChevronDown class="la-chev" /></div>
      </div>
    </section>

    <section class="la-section">
      <h3 class="la-section-title">Mapeamento de Campos</h3>
      <p class="la-section-sub">Associe os campos do formulário Facebook aos campos do CRM.</p>

      <div class="la-map-head">
        <span>Campo Facebook</span>
        <span />
        <span>Campo CRM</span>
        <span />
      </div>
      <ul class="la-map-list">
        <li v-for="(f, i) in fields" :key="f.fb" :class="['la-map-row', `la-anim-${i % 3}`]">
          <div class="la-input"><span class="la-mono">{{ f.fb }}</span><ChevronDown class="la-chev" /></div>
          <ArrowRight class="la-arrow" />
          <div class="la-input"><span>{{ f.crm }}</span><ChevronDown class="la-chev" /></div>
          <Trash2 class="la-trash" />
        </li>
      </ul>

      <button class="la-add"><Plus class="h-2.5 w-2.5" /> Adicionar mapeamento</button>
    </section>
  </MockupCrmFrame>
</template>

<style scoped>
.la-page-head { margin-bottom: 0.625rem; }
.la-title { font-size: 0.95rem; font-weight: 800; color: var(--cf-text); }
.la-sub { font-size: 0.625rem; color: var(--cf-muted); margin-top: 0.125rem; }

.la-banner {
  display: flex; align-items: center; gap: 0.625rem;
  padding: 0.5rem 0.75rem;
  background: rgba(34, 197, 94, 0.08);
  border: 1px solid rgba(34, 197, 94, 0.3);
  border-radius: 0.5rem;
  margin-bottom: 0.875rem;
}
.la-banner-icon {
  display: inline-flex; align-items: center; justify-content: center;
  width: 1.125rem; height: 1.125rem;
  border-radius: 50%;
  background: rgb(34, 197, 94);
  flex-shrink: 0;
}
.la-banner-text { display: flex; flex-direction: column; flex: 1; }
.la-banner-text strong { font-size: 0.6875rem; font-weight: 700; color: var(--cf-text); }
.la-banner-text span { font-size: 0.5625rem; color: var(--cf-muted); }
.la-disconnect {
  background: rgba(239, 68, 68, 0.15);
  color: rgb(248, 113, 113);
  border: 1px solid rgba(239, 68, 68, 0.3);
  font-size: 0.5625rem; font-weight: 600;
  padding: 0.25rem 0.5rem;
  border-radius: 0.25rem;
  cursor: pointer;
}

.la-field { display: flex; flex-direction: column; gap: 0.25rem; margin-bottom: 0.5rem; min-width: 0; }
.la-field label { font-size: 0.625rem; font-weight: 600; color: var(--cf-text); }
.la-input {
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
.la-input-half { max-width: 50%; }
.la-chev { width: 0.75rem; height: 0.75rem; margin-left: auto; color: var(--cf-muted); flex-shrink: 0; }
.la-muted { color: var(--cf-muted); }
.la-mono { font-family: ui-monospace, monospace; font-size: 0.625rem; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.la-help { font-size: 0.5625rem; color: var(--cf-help); margin-top: 0.125rem; line-height: 1.4; }

.la-row-2-1 { display: grid; grid-template-columns: 2fr 1fr; gap: 0.625rem; }
.la-row-3 { display: grid; grid-template-columns: 1.4fr 1fr 1fr; gap: 0.5rem; }

.la-section { margin-top: 0.875rem; padding-top: 0.75rem; border-top: 1px solid var(--cf-border); }
.la-section-title { font-size: 0.75rem; font-weight: 700; color: var(--cf-text); }
.la-section-sub { font-size: 0.5625rem; color: var(--cf-muted); margin: 0.125rem 0 0.625rem; }

.la-map-head {
  display: grid; grid-template-columns: 1fr 1.25rem 1fr 1.5rem;
  gap: 0.5rem;
  padding: 0.25rem 0.125rem;
  font-size: 0.5625rem; font-weight: 700; color: var(--cf-muted);
  text-transform: uppercase; letter-spacing: 0.04em;
  margin-bottom: 0.25rem;
}
.la-map-list { display: flex; flex-direction: column; gap: 0.375rem; list-style: none; padding: 0; margin: 0; }
.la-map-row {
  display: grid; grid-template-columns: 1fr 1.25rem 1fr 1.5rem;
  gap: 0.5rem; align-items: center;
}
.la-arrow { width: 0.875rem; height: 0.875rem; color: var(--cf-muted); justify-self: center; }
.la-trash {
  width: 0.875rem; height: 0.875rem;
  color: rgb(248, 113, 113);
  cursor: pointer;
  justify-self: center;
}

.la-add {
  display: inline-flex; align-items: center; gap: 0.375rem;
  margin-top: 0.625rem;
  padding: 0.4375rem 0.75rem;
  background: transparent;
  border: 1px dashed var(--cf-border);
  border-radius: 0.375rem;
  color: var(--cf-muted);
  font-size: 0.625rem; font-weight: 600;
  cursor: pointer;
}
.la-add:hover { color: var(--cf-text); border-color: var(--cf-primary); }

.la-anim-0 { animation: la-fade 0.4s ease-out 0.1s both; }
.la-anim-1 { animation: la-fade 0.4s ease-out 0.2s both; }
.la-anim-2 { animation: la-fade 0.4s ease-out 0.3s both; }
@keyframes la-fade { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: translateY(0); } }

@media (max-width: 700px) {
  .la-row-3, .la-row-2-1 { grid-template-columns: 1fr; }
}
</style>
