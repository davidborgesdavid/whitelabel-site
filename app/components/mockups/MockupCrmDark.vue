<script setup lang="ts">
import {
  LayoutDashboard,
  TrendingUp,
  Megaphone,
  MessageSquare,
  Plug,
  Users,
  Building2,
  ListTodo,
  Tag,
  Bell,
  Settings,
  Search,
  Phone,
  Video,
  Paperclip,
  Smile,
  Send,
  Image as ImageIcon,
  ChevronDown,
} from 'lucide-vue-next'

const { brand } = useAppConfig()

const navItems = [
  { icon: LayoutDashboard, label: 'Painel' },
  { icon: TrendingUp, label: 'Vendas' },
  { icon: Megaphone, label: 'Marketing' },
  { icon: MessageSquare, label: 'Conversas', active: true },
  { icon: Plug, label: 'Conexões' },
  { icon: Users, label: 'Contatos' },
  { icon: Building2, label: 'Empresas' },
  { icon: ListTodo, label: 'Tarefas' },
  { icon: Tag, label: 'Tags' },
  { icon: Bell, label: 'Notificações' },
  { icon: Settings, label: 'Configurações' },
]

const conversations = [
  { initials: 'MC', name: 'Mateus Conde', preview: 'Acabei de enviar o documento, p…', time: 'agora', color: 'blue', unread: 2, active: true },
  { initials: 'GR', name: 'Gabriel Reis', preview: 'Show, vou aguardar o retorno', time: '2m', color: 'green' },
  { initials: 'CB', name: 'Cassi Baptista', preview: 'Fechado então pra essa quarta', time: '14m', color: 'purple' },
  { initials: 'RH', name: '11 9402 4583', preview: 'Áudio · 0:24', time: '32m', color: 'orange' },
  { initials: 'PV', name: 'Patrícia Vargas', preview: 'Vocês têm plano white-label?', time: '1h', color: 'pink' },
  { initials: 'MR', name: 'Marcos R.', preview: 'Boa tarde, gostaria de saber…', time: '2h', color: 'teal' },
  { initials: 'LM', name: 'Letícia M.', preview: 'Perfeito, obrigada!', time: '3h', color: 'amber' },
]

const tags = ['Lead Qualificado', 'WhatsApp', 'Plano Pro']
</script>

<template>
  <!-- Mockup decorativo do produto: oculto para tecnologias assistivas (botões/labels são ilustrativos) -->
  <div class="crm-dark" aria-hidden="true">
    <!-- Sidebar fina com ícones -->
    <aside class="crm-sidebar">
      <div class="crm-brand">
        <div class="crm-brand-mark">{{ brand.name.charAt(0).toUpperCase() }}</div>
        <span class="crm-brand-text">{{ brand.name.toUpperCase() }}</span>
      </div>
      <nav class="crm-nav">
        <button
          v-for="item in navItems"
          :key="item.label"
          type="button"
          class="crm-nav-item"
          :class="{ 'is-active': item.active }"
          tabindex="-1"
        >
          <component :is="item.icon" class="crm-nav-icon" />
          <span class="crm-nav-label">{{ item.label }}</span>
        </button>
      </nav>
    </aside>

    <!-- Lista de conversas -->
    <section class="crm-conv-list">
      <header class="crm-conv-header">
        <h3 class="crm-col-title">Conversas</h3>
        <div class="crm-conv-tabs">
          <button class="crm-tab is-active" tabindex="-1">Abertas</button>
          <button class="crm-tab" tabindex="-1">Bot</button>
          <button class="crm-tab" tabindex="-1">Resolvidas</button>
        </div>
        <div class="crm-search">
          <Search class="crm-search-icon" />
          <span class="crm-search-placeholder">Buscar conversas…</span>
        </div>
      </header>
      <ul class="crm-conv-items">
        <li
          v-for="(c, i) in conversations"
          :key="c.name"
          class="crm-conv-item"
          :class="[{ 'is-active': c.active }, `delay-${i}`]"
        >
          <div class="crm-avatar" :data-color="c.color">{{ c.initials }}</div>
          <div class="crm-conv-meta">
            <div class="crm-conv-row">
              <span class="crm-conv-name">{{ c.name }}</span>
              <span class="crm-conv-time">{{ c.time }}</span>
            </div>
            <div class="crm-conv-row">
              <span class="crm-conv-preview">{{ c.preview }}</span>
              <span v-if="c.unread" class="crm-conv-badge">{{ c.unread }}</span>
            </div>
          </div>
        </li>
      </ul>
    </section>

    <!-- Chat aberto -->
    <section class="crm-chat">
      <header class="crm-chat-header">
        <div class="crm-chat-peer">
          <div class="crm-avatar crm-avatar-md" data-color="blue">MC</div>
          <div>
            <div class="crm-chat-name">Mateus Conde</div>
            <div class="crm-chat-status">
              <span class="crm-status-dot" />
              online — visto agora
            </div>
          </div>
        </div>
        <div class="crm-chat-actions">
          <button class="crm-icon-btn" tabindex="-1"><Phone /></button>
          <button class="crm-icon-btn" tabindex="-1"><Video /></button>
          <button class="crm-icon-btn crm-icon-btn-primary" tabindex="-1">
            <span>Resolver</span>
          </button>
        </div>
      </header>

      <div class="crm-chat-tabs">
        <button class="crm-chat-tab is-active" tabindex="-1">Trabalho</button>
        <button class="crm-chat-tab" tabindex="-1">Mensagens</button>
        <button class="crm-chat-tab" tabindex="-1">Notas</button>
      </div>

      <div class="crm-messages">
        <div class="crm-day-divider"><span>hoje</span></div>

        <div class="crm-msg crm-msg-them anim-msg-1">
          <div class="crm-bubble crm-bubble-them">
            Boa tarde! Recebi sua proposta, podemos marcar uma call essa semana?
          </div>
        </div>

        <div class="crm-msg crm-msg-me anim-msg-2">
          <div class="crm-bubble crm-bubble-me">
            Perfeito! Te mando uma agenda agora mesmo.
          </div>
        </div>

        <div class="crm-msg crm-msg-them anim-msg-3">
          <div class="crm-attachment">
            <div class="crm-attachment-thumb"><ImageIcon /></div>
            <div class="crm-attachment-meta">
              <div class="crm-attachment-name">briefing-cliente.pdf</div>
              <div class="crm-attachment-size">312 KB</div>
            </div>
          </div>
        </div>

        <div class="crm-msg crm-msg-me anim-msg-4">
          <div class="crm-bubble crm-bubble-me">
            Recebido. Te confirmo até as 18h, ok?
          </div>
        </div>

        <div class="crm-msg crm-msg-them anim-msg-5">
          <div class="crm-bubble crm-bubble-them crm-typing">
            <span class="crm-typing-dot" />
            <span class="crm-typing-dot" />
            <span class="crm-typing-dot" />
          </div>
        </div>
      </div>

      <div class="crm-input">
        <button class="crm-input-icon" tabindex="-1"><Paperclip /></button>
        <span class="crm-input-placeholder">Digite uma mensagem…</span>
        <button class="crm-input-icon" tabindex="-1"><Smile /></button>
        <button class="crm-input-send" tabindex="-1"><Send /></button>
      </div>
    </section>

    <!-- Painel direito do contato -->
    <aside class="crm-contact">
      <header class="crm-contact-header">
        <div class="crm-avatar crm-avatar-lg" data-color="blue">MC</div>
        <div class="crm-contact-name">Mateus Conde</div>
        <div class="crm-contact-phone">+55 11 90234-5293</div>
      </header>
      <div class="crm-contact-section">
        <div class="crm-contact-label">Tags</div>
        <div class="crm-tags">
          <span v-for="tag in tags" :key="tag" class="crm-tag">{{ tag }}</span>
          <button class="crm-tag-add" tabindex="-1">+ Adicionar</button>
        </div>
      </div>
      <div class="crm-contact-section">
        <div class="crm-contact-label">Pipeline</div>
        <div class="crm-stage">
          <div class="crm-stage-row">
            <span class="crm-stage-name">Demonstração agendada</span>
            <ChevronDown class="crm-stage-chev" />
          </div>
          <div class="crm-stage-meta">
            <span>R$ 8.400/ano</span>
            <span class="crm-stage-bar"><span class="crm-stage-bar-fill" /></span>
          </div>
        </div>
      </div>
      <div class="crm-contact-section">
        <div class="crm-contact-label">Histórico</div>
        <ul class="crm-history">
          <li><span class="crm-history-dot" /> Lead criado · 2h</li>
          <li><span class="crm-history-dot" /> Mensagem enviada · 1h</li>
          <li><span class="crm-history-dot crm-history-dot-active" /> Conversa em andamento</li>
        </ul>
      </div>
    </aside>
  </div>
</template>

<style scoped>
.crm-dark {
  display: grid;
  grid-template-columns: 64px 220px 1fr 200px;
  width: 100%;
  height: 100%;
  min-height: 480px;
  background: #0b1220;
  color: #e5edf7;
  font-size: 11px;
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow:
    0 30px 80px -20px rgba(0, 0, 0, 0.6),
    0 8px 24px -8px rgba(0, 0, 0, 0.4);
}

/* ───── Sidebar ───── */
.crm-sidebar {
  background: #070d18;
  border-right: 1px solid rgba(255, 255, 255, 0.05);
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 12px 0;
  gap: 6px;
}

.crm-brand {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  padding: 6px 0 10px;
}

.crm-brand-mark {
  width: 28px;
  height: 28px;
  border-radius: 8px;
  background: linear-gradient(135deg, #e0e0e0, #d4d4d4);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 900;
  font-size: 13px;
  color: #171717;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
}

.crm-brand-text {
  font-size: 8px;
  font-weight: 700;
  letter-spacing: 1px;
  color: rgba(255, 255, 255, 0.5);
}

.crm-nav {
  display: flex;
  flex-direction: column;
  gap: 2px;
  width: 100%;
  padding: 0 8px;
}

.crm-nav-item {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  padding: 8px 4px;
  border-radius: 8px;
  color: rgba(229, 237, 247, 0.55);
  border: 1px solid transparent;
  background: transparent;
  cursor: default;
  transition: background 200ms, color 200ms;
}

.crm-nav-item.is-active {
  background: rgba(255, 255, 255, 0.08);
  color: #e0e0e0;
  border-color: rgba(255, 255, 255, 0.18);
}

.crm-nav-icon {
  width: 14px;
  height: 14px;
  stroke-width: 1.75;
}

.crm-nav-label {
  font-size: 7px;
  letter-spacing: 0.3px;
}

/* ───── Lista de conversas ───── */
.crm-conv-list {
  background: #0e1729;
  border-right: 1px solid rgba(255, 255, 255, 0.05);
  display: flex;
  flex-direction: column;
  min-width: 0;
  overflow: hidden;
}

.crm-conv-header {
  padding: 12px 12px 10px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.crm-col-title {
  font-size: 12px;
  font-weight: 700;
  color: white;
  margin: 0;
}

.crm-conv-tabs {
  display: flex;
  gap: 4px;
  background: rgba(255, 255, 255, 0.04);
  padding: 2px;
  border-radius: 6px;
}

.crm-tab {
  flex: 1;
  font-size: 9px;
  padding: 4px 6px;
  border-radius: 4px;
  background: transparent;
  color: rgba(229, 237, 247, 0.6);
  border: none;
  cursor: default;
  font-weight: 500;
}

.crm-tab.is-active {
  background: rgba(255, 255, 255, 0.12);
  color: white;
}

.crm-search {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 5px 8px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 6px;
}

.crm-search-icon {
  width: 11px;
  height: 11px;
  color: rgba(229, 237, 247, 0.4);
  stroke-width: 2;
}

.crm-search-placeholder {
  font-size: 9px;
  color: rgba(229, 237, 247, 0.4);
}

.crm-conv-items {
  flex: 1;
  overflow: hidden;
  list-style: none;
  margin: 0;
  padding: 6px;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.crm-conv-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 7px 8px;
  border-radius: 8px;
  border: 1px solid transparent;
  min-width: 0;
  opacity: 0;
  animation: crm-fade-in 400ms ease-out forwards;
}

.crm-conv-item.delay-0 { animation-delay: 80ms; }
.crm-conv-item.delay-1 { animation-delay: 140ms; }
.crm-conv-item.delay-2 { animation-delay: 200ms; }
.crm-conv-item.delay-3 { animation-delay: 260ms; }
.crm-conv-item.delay-4 { animation-delay: 320ms; }
.crm-conv-item.delay-5 { animation-delay: 380ms; }
.crm-conv-item.delay-6 { animation-delay: 440ms; }

.crm-conv-item.is-active {
  background: rgba(255, 255, 255, 0.08);
  border-color: rgba(255, 255, 255, 0.2);
}

.crm-conv-meta {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.crm-conv-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  min-width: 0;
}

.crm-conv-name {
  font-size: 10px;
  font-weight: 600;
  color: white;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.crm-conv-time {
  font-size: 8px;
  color: rgba(229, 237, 247, 0.45);
  flex-shrink: 0;
}

.crm-conv-preview {
  font-size: 9px;
  color: rgba(229, 237, 247, 0.55);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.crm-conv-badge {
  font-size: 8px;
  font-weight: 700;
  background: #e0e0e0;
  color: #171717;
  padding: 1px 5px;
  border-radius: 999px;
  min-width: 14px;
  text-align: center;
  flex-shrink: 0;
}

/* ───── Avatares ───── */
.crm-avatar {
  width: 26px;
  height: 26px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 9px;
  font-weight: 700;
  color: white;
  flex-shrink: 0;
}

.crm-avatar-md { width: 32px; height: 32px; font-size: 11px; }
.crm-avatar-lg { width: 56px; height: 56px; font-size: 18px; }

.crm-avatar[data-color="blue"]   { background: linear-gradient(135deg, #e0e0e0, #d4d4d4); }
.crm-avatar[data-color="green"]  { background: linear-gradient(135deg, #525252, #262626); }
.crm-avatar[data-color="purple"] { background: linear-gradient(135deg, #737373, #404040); }
.crm-avatar[data-color="orange"] { background: linear-gradient(135deg, #ababab, #7a7a7a); }
.crm-avatar[data-color="pink"]   { background: linear-gradient(135deg, #d4d4d4, #8a8a8a); }
.crm-avatar[data-color="teal"]   { background: linear-gradient(135deg, #8a8a8a, #5e5e5e); }
.crm-avatar[data-color="amber"]  { background: linear-gradient(135deg, #c4c4c4, #949494); }

/* ───── Chat principal ───── */
.crm-chat {
  background: #0b1220;
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.crm-chat-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 16px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  background: rgba(255, 255, 255, 0.02);
}

.crm-chat-peer {
  display: flex;
  align-items: center;
  gap: 10px;
}

.crm-chat-name {
  font-size: 12px;
  font-weight: 700;
  color: white;
}

.crm-chat-status {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 9px;
  color: rgba(229, 237, 247, 0.55);
}

.crm-status-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #22c55e;
  box-shadow: 0 0 6px rgba(34, 197, 94, 0.6);
}

.crm-chat-actions {
  display: flex;
  align-items: center;
  gap: 6px;
}

.crm-icon-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.06);
  color: rgba(229, 237, 247, 0.7);
  cursor: default;
}

.crm-icon-btn :deep(svg) { width: 12px; height: 12px; stroke-width: 2; }

.crm-icon-btn-primary {
  width: auto;
  padding: 0 10px;
  font-size: 10px;
  font-weight: 600;
  color: #171717;
  background: linear-gradient(180deg, #d4d4d4, #b3b3b3);
  border-color: rgba(212, 212, 212, 0.4);
}

.crm-chat-tabs {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 0 16px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}

.crm-chat-tab {
  font-size: 10px;
  font-weight: 600;
  padding: 8px 0;
  background: transparent;
  border: none;
  color: rgba(229, 237, 247, 0.5);
  border-bottom: 2px solid transparent;
  cursor: default;
}

.crm-chat-tab.is-active {
  color: white;
  border-bottom-color: #e0e0e0;
}

/* ───── Mensagens ───── */
.crm-messages {
  flex: 1;
  overflow: hidden;
  padding: 12px 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  background:
    radial-gradient(ellipse at top, rgba(255, 255, 255, 0.03), transparent 60%),
    #0b1220;
}

.crm-day-divider {
  text-align: center;
  font-size: 9px;
  color: rgba(229, 237, 247, 0.35);
  position: relative;
  margin: 4px 0;
}

.crm-day-divider span {
  background: #0b1220;
  padding: 0 8px;
  position: relative;
  z-index: 1;
}

.crm-day-divider::before {
  content: '';
  position: absolute;
  inset: 50% 0 auto 0;
  border-top: 1px solid rgba(255, 255, 255, 0.06);
}

.crm-msg {
  display: flex;
  opacity: 0;
}

.crm-msg-them { justify-content: flex-start; }
.crm-msg-me   { justify-content: flex-end; }

.crm-bubble {
  max-width: 70%;
  padding: 7px 11px;
  font-size: 10px;
  line-height: 1.45;
  border-radius: 12px;
}

.crm-bubble-them {
  background: rgba(255, 255, 255, 0.06);
  color: #e5edf7;
  border-bottom-left-radius: 4px;
}

.crm-bubble-me {
  background: linear-gradient(135deg, #e0e0e0, #d4d4d4);
  color: #171717;
  border-bottom-right-radius: 4px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
}

.anim-msg-1 { animation: crm-msg-in-l 350ms ease-out 200ms forwards; }
.anim-msg-2 { animation: crm-msg-in-r 350ms ease-out 500ms forwards; }
.anim-msg-3 { animation: crm-msg-in-l 350ms ease-out 800ms forwards; }
.anim-msg-4 { animation: crm-msg-in-r 350ms ease-out 1100ms forwards; }
.anim-msg-5 { animation: crm-msg-in-l 350ms ease-out 1400ms forwards; }

.crm-attachment {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 10px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.06);
  border-bottom-left-radius: 4px;
  max-width: 70%;
}

.crm-attachment-thumb {
  width: 28px;
  height: 28px;
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.12);
  color: #e0e0e0;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.crm-attachment-thumb :deep(svg) { width: 14px; height: 14px; }

.crm-attachment-name {
  font-size: 10px;
  font-weight: 600;
  color: white;
}

.crm-attachment-size {
  font-size: 8px;
  color: rgba(229, 237, 247, 0.5);
}

.crm-typing {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.crm-typing-dot {
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: rgba(229, 237, 247, 0.6);
}

.crm-typing-dot:nth-child(1) { animation: crm-typing 1.2s ease-in-out 0s infinite; }
.crm-typing-dot:nth-child(2) { animation: crm-typing 1.2s ease-in-out 0.2s infinite; }
.crm-typing-dot:nth-child(3) { animation: crm-typing 1.2s ease-in-out 0.4s infinite; }

/* ───── Input ───── */
.crm-input {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 12px;
  border-top: 1px solid rgba(255, 255, 255, 0.05);
  background: rgba(255, 255, 255, 0.02);
}

.crm-input-icon {
  width: 24px;
  height: 24px;
  border-radius: 6px;
  background: transparent;
  border: none;
  color: rgba(229, 237, 247, 0.55);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: default;
}

.crm-input-icon :deep(svg) { width: 13px; height: 13px; stroke-width: 1.75; }

.crm-input-placeholder {
  flex: 1;
  font-size: 10px;
  color: rgba(229, 237, 247, 0.4);
}

.crm-input-send {
  width: 28px;
  height: 28px;
  border-radius: 8px;
  background: linear-gradient(135deg, #e0e0e0, #d4d4d4);
  border: none;
  color: #171717;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: default;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
}

.crm-input-send :deep(svg) { width: 12px; height: 12px; stroke-width: 2; }

/* ───── Painel direito de contato ───── */
.crm-contact {
  background: #0e1729;
  border-left: 1px solid rgba(255, 255, 255, 0.05);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.crm-contact-header {
  padding: 16px 14px 14px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}

.crm-contact-name {
  font-size: 12px;
  font-weight: 700;
  color: white;
  margin-top: 4px;
}

.crm-contact-phone {
  font-size: 9px;
  color: rgba(229, 237, 247, 0.5);
}

.crm-contact-section {
  padding: 12px 14px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.crm-contact-label {
  font-size: 8px;
  font-weight: 700;
  letter-spacing: 1px;
  text-transform: uppercase;
  color: rgba(229, 237, 247, 0.4);
}

.crm-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.crm-tag {
  font-size: 9px;
  padding: 3px 7px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.08);
  color: #e0e0e0;
  border: 1px solid rgba(255, 255, 255, 0.18);
}

.crm-tag-add {
  font-size: 9px;
  padding: 3px 7px;
  border-radius: 999px;
  background: transparent;
  color: rgba(229, 237, 247, 0.5);
  border: 1px dashed rgba(255, 255, 255, 0.15);
  cursor: default;
}

.crm-stage {
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 8px;
  padding: 8px 10px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.crm-stage-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.crm-stage-name {
  font-size: 10px;
  font-weight: 600;
  color: white;
}

.crm-stage-chev {
  width: 12px;
  height: 12px;
  color: rgba(229, 237, 247, 0.5);
}

.crm-stage-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.crm-stage-meta > span:first-child {
  font-size: 9px;
  color: rgba(229, 237, 247, 0.55);
}

.crm-stage-bar {
  flex: 1;
  height: 4px;
  background: rgba(255, 255, 255, 0.06);
  border-radius: 999px;
  overflow: hidden;
  display: block;
  max-width: 70px;
}

.crm-stage-bar-fill {
  display: block;
  width: 70%;
  height: 100%;
  background: linear-gradient(90deg, #e0e0e0, #d4d4d4);
}

.crm-history {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 9px;
  color: rgba(229, 237, 247, 0.65);
}

.crm-history li {
  display: flex;
  align-items: center;
  gap: 6px;
}

.crm-history-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.2);
  flex-shrink: 0;
}

.crm-history-dot-active {
  background: #e0e0e0;
  box-shadow: 0 0 6px rgba(224, 224, 224, 0.6);
}

/* ───── Animações ───── */
@keyframes crm-fade-in {
  from { opacity: 0; transform: translateY(4px); }
  to   { opacity: 1; transform: translateY(0); }
}

@keyframes crm-msg-in-l {
  from { opacity: 0; transform: translateX(-8px); }
  to   { opacity: 1; transform: translateX(0); }
}

@keyframes crm-msg-in-r {
  from { opacity: 0; transform: translateX(8px); }
  to   { opacity: 1; transform: translateX(0); }
}

@keyframes crm-typing {
  0%, 80%, 100% { transform: translateY(0); opacity: 0.5; }
  40%           { transform: translateY(-3px); opacity: 1; }
}

/* ───── Responsivo ───── */
@media (max-width: 900px) {
  .crm-dark {
    grid-template-columns: 56px 1fr;
    grid-template-rows: 1fr;
  }
  .crm-conv-list,
  .crm-contact { display: none; }
}
</style>
