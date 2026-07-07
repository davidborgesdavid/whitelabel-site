<script setup lang="ts">
import { Building2, User, Settings, Activity, FlaskConical, Target, ChevronDown, Trash2, ImageIcon } from 'lucide-vue-next'
import MockupCrmFrame from './MockupCrmFrame.vue'

const crumbs = [{ label: 'Agentes' }, { label: 'Atendimento — Triagem', active: true }]

const promptLines = [
  'Você é um classificador de intenção da Marca. Sua única tarefa é ler a última mensagem do',
  'usuário (e o histórico breve da conversa) e decidir qual destas 5 categorias melhor descreve.',
  '',
  'CATEGORIAS',
  '',
  '- franquia       → quer abrir/avaliar uma franquia, ser franqueado, investir, ter unidade própria.',
  '- revenda        → quer oferecer a tecnologia para clientes próprios, ser parceiro/integrador.',
  '- uso_proprio    → quer usar a tecnologia em uma operação ou projeto da própria empresa.',
  '- avaliando      → ainda está avaliando entre os modelos da Marca, pede explicação.',
  '- outro          → assunto fora do escopo comercial: financeiro, suporte, RH, "achei sua empresa".',
  '',
  'REGRAS DE CLASSIFICAÇÃO',
  '',
  '- Se a mensagem é genérica ("oi", "tenho interesse"), classifique como avaliando.',
  '- Se a pessoa cita 1, 2, 3 ou 4 (números das opções), mapeie:',
  '    1 → franquia',
  '    2 → revenda',
  '    3 → uso_proprio',
  '    4 → avaliando',
]
</script>

<template>
  <MockupCrmFrame theme="dark" active-icon="Briefcase" :crumbs="crumbs">
    <header class="ai-header">
      <div class="ai-id">
        <span class="ai-avatar"><Target class="h-4 w-4 text-white" /></span>
        <div>
          <h2 class="ai-title">Atendimento — Triagem</h2>
          <span class="ai-model">gemini-2.5-flash</span>
        </div>
      </div>
      <button class="ai-delete"><Trash2 class="h-2.5 w-2.5" /> Excluir agente</button>
    </header>

    <nav class="ai-tabs">
      <span class="ai-tab"><Building2 class="ai-tab-icon" /> Empresa</span>
      <span class="ai-tab ai-tab-active"><User class="ai-tab-icon" /> Perfil</span>
      <span class="ai-tab"><Settings class="ai-tab-icon" /> Configurações</span>
      <span class="ai-tab"><Activity class="ai-tab-icon" /> Execuções</span>
      <span class="ai-tab"><FlaskConical class="ai-tab-icon" /> Teste</span>
    </nav>

    <div class="ai-row-2">
      <div class="ai-field">
        <label>Nome</label>
        <div class="ai-input"><span>Atendimento — Triagem</span></div>
      </div>
      <div class="ai-field">
        <label>Descrição <span class="ai-counter">0 / 500</span></label>
        <div class="ai-input"><span class="ai-muted">Breve descrição do agente…</span></div>
      </div>
    </div>

    <div class="ai-row-5">
      <div class="ai-field">
        <label>Tom de voz</label>
        <div class="ai-input"><span class="ai-muted">Sem preset</span><ChevronDown class="ai-chev" /></div>
      </div>
      <div class="ai-field">
        <label>Ícone</label>
        <div class="ai-input"><Target class="h-3 w-3 text-primary" /><span>Target</span><ChevronDown class="ai-chev" /></div>
      </div>
      <div class="ai-field">
        <label>Cor do ícone</label>
        <div class="ai-input"><span class="ai-color-swatch" /><span class="ai-mono">#d4d4d4</span></div>
      </div>
      <div class="ai-field">
        <label>Integração de IA</label>
        <div class="ai-input"><span>Assistente IA</span><ChevronDown class="ai-chev" /></div>
      </div>
      <div class="ai-field">
        <label>Modelo</label>
        <div class="ai-input"><span>Gemini 2.5 Flash</span><ChevronDown class="ai-chev" /></div>
      </div>
    </div>

    <div class="ai-prompt-block">
      <div class="ai-prompt-head">
        <span class="ai-prompt-label">Prompt do sistema</span>
        <span class="ai-prompt-counter">2.836 / 10.000</span>
      </div>
      <div class="ai-prompt-editor">
        <div v-for="(line, i) in promptLines" :key="i" class="ai-prompt-line">
          <span class="ai-line-num">{{ i + 1 }}</span>
          <span class="ai-line-content">{{ line }}</span>
        </div>
      </div>
    </div>

    <div class="ai-toggle-row">
      <span class="ai-toggle ai-toggle-on"><span class="ai-toggle-knob" /></span>
      <span class="ai-toggle-label"><ImageIcon class="h-2.5 w-2.5" /> Permitir imagens — Agente processa fotos enviadas (requer GPT-4o ou Gemini)</span>
    </div>

    <div class="ai-actions">
      <button class="ai-save">Salvar alterações</button>
    </div>
  </MockupCrmFrame>
</template>

<style scoped>
.ai-header { display: flex; align-items: center; justify-content: space-between; gap: 0.5rem; }
.ai-id { display: flex; align-items: center; gap: 0.625rem; }
.ai-avatar {
  display: inline-flex; align-items: center; justify-content: center;
  width: 2rem; height: 2rem;
  background: linear-gradient(135deg, #d4d4d4, #8a8a8a);
  border-radius: 50%;
  flex-shrink: 0;
}
.ai-title { font-size: 0.95rem; font-weight: 800; color: var(--cf-text); line-height: 1.1; }
.ai-model { font-size: 0.5625rem; color: var(--cf-muted); }
.ai-delete {
  display: inline-flex; align-items: center; gap: 0.25rem;
  background: rgba(239, 68, 68, 0.15);
  color: rgb(248, 113, 113);
  border: 1px solid rgba(239, 68, 68, 0.3);
  padding: 0.3125rem 0.625rem;
  border-radius: 0.375rem;
  font-size: 0.5625rem; font-weight: 600;
  cursor: pointer;
}

.ai-tabs {
  display: grid; grid-template-columns: repeat(5, 1fr);
  gap: 0.25rem;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid var(--cf-border);
  border-radius: 0.375rem;
  padding: 0.1875rem;
  margin: 0.75rem 0 0.875rem;
}
.ai-tab {
  display: inline-flex; align-items: center; justify-content: center; gap: 0.25rem;
  padding: 0.375rem 0.5rem;
  font-size: 0.5625rem; font-weight: 600;
  color: var(--cf-muted);
  border-radius: 0.25rem;
  cursor: pointer;
}
.ai-tab-active {
  background: rgba(212, 212, 212, 0.15);
  color: var(--cf-active-text);
}
.ai-tab-icon { width: 0.625rem; height: 0.625rem; }

.ai-field { display: flex; flex-direction: column; gap: 0.25rem; margin-bottom: 0.625rem; min-width: 0; }
.ai-field label { display: inline-flex; align-items: center; gap: 0.375rem; font-size: 0.5625rem; font-weight: 600; color: var(--cf-text); }
.ai-counter { color: var(--cf-muted); font-weight: 400; }
.ai-input {
  display: flex; align-items: center; gap: 0.375rem;
  padding: 0.4375rem 0.625rem;
  background: var(--cf-input);
  border: 1px solid var(--cf-border);
  border-radius: 0.375rem;
  color: var(--cf-text);
  height: 1.875rem;
  font-size: 0.625rem;
  min-width: 0;
}
.ai-chev { width: 0.625rem; height: 0.625rem; margin-left: auto; color: var(--cf-muted); flex-shrink: 0; }
.ai-muted { color: var(--cf-muted); }
.ai-mono { font-family: ui-monospace, monospace; }
.ai-color-swatch {
  width: 0.75rem; height: 0.75rem;
  border-radius: 0.1875rem;
  background: #d4d4d4;
  flex-shrink: 0;
}

.ai-row-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 0.5rem; }
.ai-row-5 { display: grid; grid-template-columns: repeat(5, 1fr); gap: 0.375rem; }

.ai-prompt-block { margin-top: 0.625rem; border: 1px solid var(--cf-border); border-radius: 0.5rem; overflow: hidden; }
.ai-prompt-head {
  display: flex; align-items: center; justify-content: space-between;
  padding: 0.4375rem 0.75rem;
  background: rgba(255, 255, 255, 0.025);
  border-bottom: 1px solid var(--cf-border);
}
.ai-prompt-label { font-size: 0.625rem; font-weight: 700; color: var(--cf-text); }
.ai-prompt-counter { font-size: 0.5rem; color: var(--cf-muted); }
.ai-prompt-editor {
  background: var(--cf-input);
  padding: 0.5rem 0;
  max-height: 220px;
  overflow: auto;
  font-family: ui-monospace, "Courier New", monospace;
  font-size: 0.5625rem;
  line-height: 1.6;
}
.ai-prompt-line { display: grid; grid-template-columns: 2rem 1fr; gap: 0.5rem; padding: 0 0.5rem; }
.ai-line-num {
  color: var(--cf-muted); opacity: 0.6;
  text-align: right;
  user-select: none;
}
.ai-line-content { color: var(--cf-text); white-space: pre; overflow-x: hidden; text-overflow: ellipsis; }

.ai-toggle-row { display: flex; align-items: center; gap: 0.5rem; margin: 0.75rem 0 0.5rem; }
.ai-toggle {
  display: inline-flex; align-items: center;
  width: 1.875rem; height: 1rem;
  border-radius: 999px;
  padding: 0.125rem;
  flex-shrink: 0;
  transition: background 0.2s ease;
}
.ai-toggle-on { background: var(--cf-primary); justify-content: flex-end; }
.ai-toggle-knob {
  width: 0.75rem; height: 0.75rem;
  border-radius: 50%;
  background: white;
}
.ai-toggle-label { display: inline-flex; align-items: center; gap: 0.25rem; font-size: 0.5625rem; color: var(--cf-text); }

.ai-actions { display: flex; justify-content: flex-end; padding-top: 0.625rem; border-top: 1px solid var(--cf-border); margin-top: 0.625rem; }
.ai-save {
  background: var(--cf-primary);
  color: #171717;
  border: none;
  padding: 0.4375rem 1rem;
  border-radius: 0.375rem;
  font-size: 0.625rem; font-weight: 600;
  cursor: pointer;
  box-shadow: 0 2px 6px -1px rgba(212, 212, 212, 0.5);
}

@media (max-width: 800px) {
  .ai-row-5 { grid-template-columns: 1fr 1fr; }
  .ai-row-2 { grid-template-columns: 1fr; }
  .ai-tabs { grid-template-columns: repeat(3, 1fr); }
}
</style>
