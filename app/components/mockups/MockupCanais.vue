<script setup lang="ts">
import { ChevronDown, Phone, Check } from 'lucide-vue-next'
import MockupCrmFrame from './MockupCrmFrame.vue'

const crumbs = [{ label: 'Canais' }, { label: 'WhatsApp Comercial', active: true }]
</script>

<template>
  <MockupCrmFrame theme="dark" active-icon="Radio" :crumbs="crumbs">
    <h2 class="cn-title">Editar Canal</h2>

    <div class="cn-field">
      <label>Nome</label>
      <div class="cn-input"><span>WhatsApp Comercial</span></div>
    </div>

    <div class="cn-field">
      <label>Integração WhatsApp Business</label>
      <div class="cn-input"><span>WBA</span><ChevronDown class="cn-chev" /></div>
    </div>

    <div class="cn-field">
      <label>Numero de telefone</label>
      <div class="cn-input">
        <Phone class="cn-leading" />
        <span>+55 11 99000-0000</span>
        <ChevronDown class="cn-chev" />
      </div>
    </div>

    <div class="cn-row-2">
      <div class="cn-field">
        <label>Departamento <span class="cn-opt">(opcional)</span></label>
        <div class="cn-input"><span>Marketing</span><ChevronDown class="cn-chev" /></div>
      </div>
      <div class="cn-field">
        <label>Status</label>
        <div class="cn-input"><span>Ativo</span><ChevronDown class="cn-chev" /></div>
      </div>
    </div>

    <div class="cn-field">
      <label>Flow padrão do chatbot <span class="cn-opt">(opcional)</span></label>
      <div class="cn-input"><span>Nenhum (inbox direta)</span><ChevronDown class="cn-chev" /></div>
      <span class="cn-help">Quando um contato novo enviar mensagem, este flow será executado automaticamente.</span>
    </div>

    <div class="cn-field">
      <label>Agente padrão <span class="cn-opt">(opcional)</span></label>
      <div class="cn-input"><span>Atendimento IA — Vendas</span><ChevronDown class="cn-chev" /></div>
      <span class="cn-help">Usado quando NÃO há flow padrão configurado acima. Se ambos estiverem vazios, conversas novas vão direto pra inbox (atendimento humano).</span>
    </div>

    <div class="cn-checkbox-row">
      <span class="cn-checkbox"><Check class="h-2.5 w-2.5 text-white" /></span>
      <div class="cn-checkbox-text">
        <span class="cn-checkbox-label">Enviar nome do atendente nas mensagens</span>
        <span class="cn-help">Quando ativo, o nome do atendente aparece em negrito antes da mensagem enviada ao cliente via WhatsApp.</span>
      </div>
    </div>

    <div class="cn-actions">
      <button class="cn-save">Salvar</button>
    </div>
  </MockupCrmFrame>
</template>

<style scoped>
.cn-title { font-size: 0.95rem; font-weight: 800; margin-bottom: 0.875rem; color: var(--cf-text); }
.cn-field { display: flex; flex-direction: column; gap: 0.25rem; margin-bottom: 0.625rem; }
.cn-field :deep(label), .cn-field label { font-size: 0.625rem; font-weight: 600; color: var(--cf-text); }
.cn-opt { color: var(--cf-muted); font-weight: 400; }
.cn-input {
  display: flex; align-items: center; gap: 0.5rem;
  padding: 0.5rem 0.75rem;
  background: var(--cf-input);
  border: 1px solid var(--cf-border);
  border-radius: 0.375rem;
  color: var(--cf-text);
  height: 2rem;
  font-size: 0.6875rem;
}
.cn-leading { width: 0.75rem; height: 0.75rem; color: var(--cf-muted); }
.cn-chev { width: 0.75rem; height: 0.75rem; margin-left: auto; color: var(--cf-muted); }
.cn-row-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 0.625rem; margin-bottom: 0.625rem; }
.cn-row-2 .cn-field { margin-bottom: 0; }
.cn-help { font-size: 0.5625rem; color: var(--cf-help); margin-top: 0.125rem; line-height: 1.4; }

.cn-checkbox-row { display: flex; align-items: flex-start; gap: 0.5rem; margin: 0.5rem 0 0.875rem; }
.cn-checkbox {
  display: inline-flex; align-items: center; justify-content: center;
  width: 0.875rem; height: 0.875rem;
  background: var(--cf-primary);
  border-radius: 0.1875rem;
  flex-shrink: 0; margin-top: 0.125rem;
}
.cn-checkbox-text { display: flex; flex-direction: column; gap: 0.125rem; }
.cn-checkbox-label { font-size: 0.6875rem; font-weight: 600; color: var(--cf-text); }

.cn-actions { display: flex; justify-content: flex-end; padding-top: 0.875rem; border-top: 1px solid var(--cf-border); margin-top: 0.5rem; }
.cn-save {
  background: var(--cf-primary);
  color: #171717;
  border: none;
  padding: 0.5rem 1.5rem;
  border-radius: 0.375rem;
  font-size: 0.6875rem;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 2px 6px -1px rgba(212, 212, 212, 0.5);
  transition: filter 0.15s ease;
}
.cn-save:hover { filter: brightness(1.1); }

@media (max-width: 600px) { .cn-row-2 { grid-template-columns: 1fr; } }
</style>
