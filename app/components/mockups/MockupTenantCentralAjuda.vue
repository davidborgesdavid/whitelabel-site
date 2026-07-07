<script setup lang="ts">
import { ExternalLink, Plus, RotateCw, Trash2 } from 'lucide-vue-next'
import MockupCrmFrame from './MockupCrmFrame.vue'

const crumbs = [{ label: 'Administração' }, { label: 'Central de Ajuda', active: true }]

const articles = [
  { l: 'Máscaras de formatação', d: 'Essas máscaras ajudam a padronizar e validar as entradas de dados, evitando inconsistências e erros' },
  { l: 'Domínios', d: 'Domínios são utilizados para conectar uma URL própria à plataforma, permitindo que você publique suas landing pages com mais profissionalismo e identidade própria.' },
  { l: 'Formulários', d: 'Formulários são usados para capturar informações dos seus leads. Você pode personalizá-los e utilizá-los nas suas landing pages para coletar dados de forma…' },
  { l: 'Usuários', d: 'Como criar, configurar e entender a cobrança de novos usuários' },
  { l: 'Usando o CRM', d: 'Como adicionar e gerenciar leads, como mover leads através do funil de vendas e como usar recursos como lembretes e agendamento de atividades.' },
  { l: 'Automações', d: 'Construa fluxos inteligentes sem escrever uma linha de código.' },
  { l: 'Trilhas de Atividades', d: 'A trilha de atividades funciona como um template de atividades pré-configurado que você cria uma vez e reutiliza sempre que precisar.' },
  { l: 'API Keys', d: 'A API Key é uma chave de autenticação que permite integrar o sistema com outras ferramentas de forma segura.' },
  { l: 'Exportar', d: 'Aprenda a exportar.' },
]
</script>

<template>
  <MockupCrmFrame theme="dark" active-icon="Shield" :crumbs="crumbs">
    <header class="ca-page-head">
      <div>
        <h2 class="ca-title">Central de Ajuda</h2>
        <p class="ca-sub">Gerencie artigos e categorias.</p>
      </div>
      <button class="ca-view"><ExternalLink class="h-2.5 w-2.5" /> Ver Central</button>
    </header>

    <div class="ca-tabs">
      <span class="ca-tab ca-tab-active">Meus Artigos</span>
      <span class="ca-tab">Biblioteca Base</span>
      <span class="ca-tab">Categorias</span>
    </div>

    <div class="ca-toolbar">
      <p class="ca-toolbar-text">Gerencie os artigos da sua central de ajuda.</p>
      <button class="ca-new"><Plus class="h-2.5 w-2.5" /> Novo Artigo</button>
    </div>

    <div class="ca-grid">
      <article v-for="(a, i) in articles" :key="a.l" :class="['ca-card', `ca-anim-${i % 3}`]">
        <header class="ca-card-head">
          <span class="ca-checkbox" />
          <div class="ca-card-actions">
            <RotateCw class="ca-card-icon" />
            <Trash2 class="ca-card-icon ca-card-icon-danger" />
          </div>
        </header>
        <h3 class="ca-card-l">{{ a.l }}</h3>
        <span class="ca-status">Publicado</span>
        <p class="ca-card-d">{{ a.d }}</p>
      </article>
    </div>
  </MockupCrmFrame>
</template>

<style scoped>
.ca-page-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 0.5rem; margin-bottom: 0.75rem; }
.ca-title { font-size: 0.95rem; font-weight: 800; color: var(--cf-text); }
.ca-sub { font-size: 0.625rem; color: var(--cf-muted); margin-top: 0.125rem; }
.ca-view {
  display: inline-flex; align-items: center; gap: 0.25rem;
  padding: 0.375rem 0.625rem;
  background: rgba(255, 255, 255, 0.015);
  border: 1px solid var(--cf-border);
  border-radius: 0.375rem;
  color: var(--cf-text);
  font-size: 0.625rem; font-weight: 600;
  cursor: pointer;
}

.ca-tabs {
  display: inline-flex;
  padding: 0.1875rem;
  background: rgba(255, 255, 255, 0.015);
  border: 1px solid var(--cf-border);
  border-radius: 0.375rem;
  margin-bottom: 0.625rem;
}
.ca-tab {
  padding: 0.25rem 0.625rem;
  font-size: 0.625rem; font-weight: 600;
  color: var(--cf-muted);
  border-radius: 0.25rem;
  cursor: pointer;
}
.ca-tab-active {
  background: var(--cf-input);
  color: var(--cf-text);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
}

.ca-toolbar { display: flex; align-items: center; justify-content: space-between; gap: 0.5rem; margin-bottom: 0.5rem; }
.ca-toolbar-text { font-size: 0.625rem; color: var(--cf-muted); }
.ca-new {
  display: inline-flex; align-items: center; gap: 0.25rem;
  padding: 0.375rem 0.75rem;
  background: var(--cf-primary); color: #1a1500;
  border: none; border-radius: 0.375rem;
  font-size: 0.625rem; font-weight: 600;
  cursor: pointer;
}

.ca-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.625rem; }
.ca-card {
  display: flex; flex-direction: column; gap: 0.25rem;
  padding: 0.625rem 0.75rem;
  background: rgba(255, 255, 255, 0.015);
  border: 1px solid var(--cf-border);
  border-radius: 0.5rem;
  min-height: 7rem;
}
.ca-card-head { display: flex; align-items: center; justify-content: space-between; }
.ca-checkbox {
  width: 0.75rem; height: 0.75rem;
  border: 1.5px solid var(--cf-muted);
  border-radius: 2px;
}
.ca-card-actions { display: inline-flex; gap: 0.25rem; opacity: 0.5; }
.ca-card-icon { width: 0.75rem; height: 0.75rem; color: var(--cf-muted); }
.ca-card-icon-danger { color: rgb(248, 113, 113); }
.ca-card-l { font-size: 0.6875rem; font-weight: 700; color: var(--cf-text); margin-top: 0.125rem; }
.ca-status {
  display: inline-flex; align-items: center;
  padding: 0.0625rem 0.4375rem;
  background: var(--cf-primary); color: #1a1500;
  font-size: 0.5rem; font-weight: 700;
  border-radius: 999px;
  width: fit-content;
}
.ca-card-d {
  font-size: 0.5625rem;
  color: var(--cf-muted);
  line-height: 1.4;
  margin-top: 0.25rem;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.ca-anim-0 { animation: ca-fade 0.4s ease-out 0.1s both; }
.ca-anim-1 { animation: ca-fade 0.4s ease-out 0.2s both; }
.ca-anim-2 { animation: ca-fade 0.4s ease-out 0.3s both; }
@keyframes ca-fade { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }

@media (max-width: 700px) { .ca-grid { grid-template-columns: 1fr 1fr; } }
@media (max-width: 480px) { .ca-grid { grid-template-columns: 1fr; } }
</style>
