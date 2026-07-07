<script setup lang="ts">
import { ChevronDown, Calendar, Clock, Loader2 } from 'lucide-vue-next'
import MockupCrmFrame from './MockupCrmFrame.vue'

const crumbs = [{ label: 'Filas de Mensagens' }, { label: 'Nova Fila', active: true }]
</script>

<template>
  <MockupCrmFrame theme="dark" active-icon="MessageSquare" :crumbs="crumbs">
    <header class="dm-page-head">
      <h2 class="dm-title">Nova Fila de Mensagens</h2>
      <p class="dm-subtitle">Configure o canal, filtros e template para criar a fila de envio</p>
    </header>

    <div class="dm-field">
      <label>Nome da fila</label>
      <div class="dm-input"><span>Reativação leads frios</span></div>
    </div>

    <div class="dm-grid">
      <!-- Seleção de Alvo -->
      <section class="dm-panel">
        <h3 class="dm-panel-title">Seleção de Alvo</h3>
        <p class="dm-panel-sub">Escolha o funil, etapa e filtros para selecionar as negociações</p>

        <div class="dm-row-2">
          <div class="dm-field">
            <label>Funil</label>
            <div class="dm-input"><span>Funil Comercial</span><ChevronDown class="dm-chev" /></div>
          </div>
          <div class="dm-field">
            <label>Etapa <span class="dm-opt">(opcional)</span></label>
            <div class="dm-input"><span>Todas as etapas</span><ChevronDown class="dm-chev" /></div>
          </div>
        </div>

        <div class="dm-field">
          <label>Tipo de Filtro</label>
          <div class="dm-radios">
            <span class="dm-radio"><span class="dm-radio-dot" /><span>Todos os negócios</span></span>
            <span class="dm-radio"><span class="dm-radio-dot" /><span>Filtro Salvo</span></span>
            <span class="dm-radio dm-radio-active"><span class="dm-radio-dot" /><span>Filtro Rápido</span></span>
          </div>
        </div>

        <div class="dm-row-3">
          <div class="dm-field">
            <label>Status <span class="dm-opt">(opcional)</span></label>
            <div class="dm-input"><span>Em aberto</span><ChevronDown class="dm-chev" /></div>
          </div>
          <div class="dm-field">
            <label>Criado a partir de</label>
            <div class="dm-input"><span class="dm-muted">Selecione a data</span><Calendar class="dm-chev" /></div>
          </div>
          <div class="dm-field">
            <label>Criado até</label>
            <div class="dm-input"><span class="dm-muted">Selecione a data</span><Calendar class="dm-chev" /></div>
          </div>
        </div>

        <button class="dm-verify"><Loader2 class="h-2.5 w-2.5 dm-spin" /> Verificando…</button>
      </section>

      <!-- Opções -->
      <aside class="dm-panel">
        <h3 class="dm-panel-title">Opções</h3>
        <p class="dm-panel-sub">Configure canal e duplicidade</p>

        <div class="dm-field">
          <label>Canal de envio</label>
          <div class="dm-input"><span>WhatsApp Business (API)</span><ChevronDown class="dm-chev" /></div>
          <span class="dm-help">Envio via API oficial da Meta</span>
        </div>

        <div class="dm-field">
          <label>Agendamento <span class="dm-opt">(opcional)</span></label>
          <div class="dm-input"><span class="dm-muted">Enviar agora</span><Clock class="dm-chev" /></div>
          <span class="dm-help">Sem agendamento — inicia imediatamente</span>
        </div>

        <div class="dm-field">
          <label>Duplicidade</label>
          <div class="dm-input"><span>Todos</span><ChevronDown class="dm-chev" /></div>
          <span class="dm-help">Define como tratar negociações com o mesmo telefone</span>
        </div>
      </aside>
    </div>

    <!-- Configuração da Mensagem -->
    <section class="dm-panel dm-panel-full">
      <h3 class="dm-panel-title">Configuração da Mensagem</h3>
      <p class="dm-panel-sub">Selecione a integração e o template aprovado pela Meta</p>

      <div class="dm-row-2">
        <div class="dm-field">
          <label>Integração</label>
          <div class="dm-input"><span>WBA — Marketing — Oficial</span><ChevronDown class="dm-chev" /></div>
        </div>
        <div class="dm-field">
          <label>Template</label>
          <div class="dm-input"><span>Boas-vindas — Aprovado</span><ChevronDown class="dm-chev" /></div>
        </div>
      </div>
    </section>

    <div class="dm-actions">
      <button class="dm-cancel">Cancelar</button>
      <button class="dm-submit">Criar Fila</button>
    </div>
  </MockupCrmFrame>
</template>

<style scoped>
.dm-page-head { margin-bottom: 0.875rem; }
.dm-title { font-size: 0.95rem; font-weight: 800; color: var(--cf-text); }
.dm-subtitle { font-size: 0.625rem; color: var(--cf-muted); margin-top: 0.125rem; }

.dm-field { display: flex; flex-direction: column; gap: 0.25rem; margin-bottom: 0.5rem; }
.dm-field label { font-size: 0.625rem; font-weight: 600; color: var(--cf-text); }
.dm-opt { color: var(--cf-muted); font-weight: 400; }
.dm-input {
  display: flex; align-items: center; gap: 0.5rem;
  padding: 0.4375rem 0.625rem;
  background: var(--cf-input);
  border: 1px solid var(--cf-border);
  border-radius: 0.375rem;
  color: var(--cf-text);
  height: 1.875rem;
  font-size: 0.6875rem;
}
.dm-chev { width: 0.75rem; height: 0.75rem; margin-left: auto; color: var(--cf-muted); }
.dm-muted { color: var(--cf-muted); }
.dm-help { font-size: 0.5625rem; color: var(--cf-help); margin-top: 0.125rem; line-height: 1.4; }

.dm-grid { display: grid; grid-template-columns: 2fr 1fr; gap: 0.625rem; margin-top: 0.625rem; }
.dm-panel {
  background: rgba(255, 255, 255, 0.015);
  border: 1px solid var(--cf-border);
  border-radius: 0.5rem;
  padding: 0.75rem 0.875rem;
}
.dm-panel-full { margin-top: 0.625rem; }
.dm-panel-title { font-size: 0.75rem; font-weight: 700; color: var(--cf-text); }
.dm-panel-sub { font-size: 0.5625rem; color: var(--cf-muted); margin: 0.125rem 0 0.625rem; }

.dm-row-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 0.625rem; }
.dm-row-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.625rem; }

.dm-radios { display: flex; gap: 0.875rem; padding: 0.375rem 0; }
.dm-radio { display: inline-flex; align-items: center; gap: 0.375rem; font-size: 0.625rem; color: var(--cf-muted); }
.dm-radio-dot {
  width: 0.625rem; height: 0.625rem; border-radius: 50%;
  border: 1.5px solid var(--cf-muted); background: transparent;
}
.dm-radio-active { color: var(--cf-text); }
.dm-radio-active .dm-radio-dot {
  border-color: var(--cf-primary);
  background: radial-gradient(circle, var(--cf-primary) 40%, transparent 45%);
}

.dm-verify {
  display: inline-flex; align-items: center; gap: 0.375rem;
  margin-top: 0.5rem;
  padding: 0.375rem 0.75rem;
  background: var(--cf-input);
  border: 1px solid var(--cf-border);
  border-radius: 0.375rem;
  color: var(--cf-muted);
  font-size: 0.625rem;
  cursor: not-allowed;
}
.dm-spin { animation: dm-spin 1s linear infinite; }
@keyframes dm-spin { to { transform: rotate(360deg); } }

.dm-actions {
  display: flex; justify-content: space-between; align-items: center;
  padding-top: 0.875rem; border-top: 1px solid var(--cf-border); margin-top: 0.875rem;
}
.dm-cancel {
  background: transparent;
  color: var(--cf-text);
  border: 1px solid var(--cf-border);
  padding: 0.4375rem 0.875rem;
  border-radius: 0.375rem;
  font-size: 0.625rem;
  font-weight: 600;
  cursor: pointer;
}
.dm-submit {
  background: var(--cf-primary);
  color: #171717;
  border: none;
  padding: 0.5rem 1.5rem;
  border-radius: 0.375rem;
  font-size: 0.6875rem;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 2px 6px -1px rgba(212, 212, 212, 0.5);
}

@media (max-width: 700px) {
  .dm-grid { grid-template-columns: 1fr; }
  .dm-row-3 { grid-template-columns: 1fr; }
  .dm-row-2 { grid-template-columns: 1fr; }
}
</style>
