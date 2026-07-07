<script setup lang="ts">
import { Search, Phone, Video, MoreVertical, Mic, Paperclip, Smile, Send, ChevronDown, Tag, DollarSign, Plus } from 'lucide-vue-next'

const chats = [
  { name: 'Carlos Silva',     msg: 'Show, marquei pra quinta. Obrigado!', time: '14:08', tone: 'violet',  active: true,  unread: 0 },
  { name: 'Mariana Souza',    msg: 'Boa! Vou agendar pra terça.',          time: '13:45', tone: 'fuchsia', active: false, unread: 2 },
  { name: 'Paula Lima',       msg: 'Show, fechado',                         time: '12:30', tone: 'amber',   active: false, unread: 0 },
  { name: 'João Almeida',     msg: 'Posso ver o material agora?',           time: '11:15', tone: 'cyan',    active: false, unread: 1 },
  { name: 'Renata Costa',     msg: 'Acabei de receber, valeu.',             time: 'Ontem', tone: 'green',   active: false, unread: 0 },
]

const messages = [
  { side: 'in',  text: 'Oi! Vi o anúncio de vocês.',  time: '14:02' },
  { side: 'in',  text: 'Pode me explicar como funciona?', time: '14:02' },
  { side: 'out', text: 'Olá, Carlos! Bora marcar 15 minutos pra demo?', time: '14:03' },
  { side: 'in',  text: 'Pode ser quinta às 10h?', time: '14:07' },
  { side: 'out', text: 'Fechado! Mandei o convite pro seu email.', time: '14:08' },
  { side: 'in',  text: 'Show, marquei pra quinta. Obrigado!', time: '14:08' },
]
</script>

<template>
  <div class="mockup-container">
    <div class="conecta-frame">
      <!-- Browser chrome -->
      <header class="cn-browser">
        <div class="cn-dots">
          <span class="cn-dot cn-dot-red" />
          <span class="cn-dot cn-dot-amber" />
          <span class="cn-dot cn-dot-green" />
        </div>
        <div class="cn-url">
          <span class="cn-lock">🔒</span>
          <span>web.whatsapp.com</span>
        </div>
        <div class="cn-ext">
          <span class="cn-ext-badge">
            <span class="cn-ext-logo">▣</span>
            Conecta
          </span>
        </div>
      </header>

      <div class="cn-grid">
        <!-- WhatsApp Web: contacts -->
        <aside class="cn-wa-list">
          <header class="cn-wa-list-head">
            <span class="cn-wa-me">Você</span>
            <div class="cn-wa-icons">
              <div class="cn-wa-icon-btn">≡</div>
              <div class="cn-wa-icon-btn">⋮</div>
            </div>
          </header>
          <div class="cn-wa-search">
            <Search class="cn-tiny-icon" />
            <span>Pesquisar conversa</span>
          </div>
          <div class="cn-wa-chats">
            <div
              v-for="c in chats"
              :key="c.name"
              :class="['cn-wa-chat', c.active && 'cn-wa-chat-active']"
            >
              <span :class="['cn-wa-avatar', `cn-tone-${c.tone}`]">{{ c.name.charAt(0) }}</span>
              <div class="cn-wa-chat-body">
                <div class="cn-wa-chat-r1">
                  <span class="cn-wa-name">{{ c.name }}</span>
                  <span class="cn-wa-time">{{ c.time }}</span>
                </div>
                <div class="cn-wa-chat-r2">
                  <span class="cn-wa-msg">{{ c.msg }}</span>
                  <span v-if="c.unread" class="cn-wa-badge">{{ c.unread }}</span>
                </div>
              </div>
            </div>
          </div>
        </aside>

        <!-- WhatsApp Web: thread -->
        <section class="cn-wa-thread">
          <header class="cn-wa-thread-head">
            <span class="cn-wa-avatar cn-tone-violet">C</span>
            <div class="cn-wa-thread-id">
              <span class="cn-wa-thread-name">Carlos Silva</span>
              <span class="cn-wa-thread-sub">+55 11 99000-0011 · online</span>
            </div>
            <div class="cn-wa-thread-icons">
              <Search class="cn-tiny-icon" />
              <Phone class="cn-tiny-icon" />
              <Video class="cn-tiny-icon" />
              <MoreVertical class="cn-tiny-icon" />
            </div>
          </header>
          <div class="cn-wa-messages">
            <div v-for="(m, i) in messages" :key="i" :class="['cn-wa-bubble', `cn-wa-bubble-${m.side}`, `cn-anim-${i % 3}`]">
              <span>{{ m.text }}</span>
              <span class="cn-wa-msg-time">{{ m.time }}</span>
            </div>
          </div>
          <footer class="cn-wa-composer">
            <Smile class="cn-tiny-icon" />
            <Paperclip class="cn-tiny-icon" />
            <span class="cn-wa-composer-input">Digite uma mensagem</span>
            <Mic class="cn-tiny-icon" />
          </footer>
        </section>

        <!-- Conecta panel -->
        <aside class="cn-conecta-panel">
          <header class="cn-panel-head">
            <span class="cn-panel-logo">▣</span>
            <span class="cn-panel-title">Conecta</span>
          </header>

          <div class="cn-panel-deal">
            <div class="cn-panel-deal-r1">
              <span class="cn-panel-deal-title">Demo Carlos Silva</span>
              <span class="cn-panel-stage"><span class="cn-stage-dot" /> Reunião agendada</span>
            </div>
            <div class="cn-panel-value">
              <DollarSign class="cn-tiny-icon" />
              <span>R$ 4.500,00</span>
            </div>
            <span class="cn-panel-funnel">Funil de Vendas — Outbound</span>
          </div>

          <div class="cn-panel-section">
            <span class="cn-panel-label">CONTATO</span>
            <div class="cn-panel-row"><span>Nome</span><strong>Carlos Silva</strong></div>
            <div class="cn-panel-row"><span>Telefone</span><strong>11 99000-0011</strong></div>
            <div class="cn-panel-row"><span>E-mail</span><strong class="cn-muted">—</strong></div>
            <div class="cn-panel-row"><span>Origem</span><strong>Facebook Lead Ads</strong></div>
          </div>

          <div class="cn-panel-section">
            <span class="cn-panel-label">CAMPOS CUSTOMIZADOS</span>
            <div class="cn-panel-row"><span>Tamanho da empresa</span><strong>10–50</strong></div>
            <div class="cn-panel-row"><span>Setor</span><strong>Serviços</strong></div>
            <div class="cn-panel-row"><span>Cidade</span><strong>São Paulo</strong></div>
          </div>

          <div class="cn-panel-section">
            <span class="cn-panel-label">TAGS</span>
            <div class="cn-panel-tags">
              <span class="cn-tag">VIP</span>
              <span class="cn-tag cn-tag-blue">Demo agendada</span>
              <span class="cn-tag cn-tag-add"><Plus class="cn-tiny-icon" /></span>
            </div>
          </div>

          <div class="cn-panel-actions">
            <button class="cn-btn-primary">Avançar etapa</button>
            <button class="cn-btn-ghost">Nova nota</button>
          </div>
        </aside>
      </div>
    </div>
  </div>
</template>

<style scoped>
.mockup-container { perspective: 1200px; }
.conecta-frame {
  --wa-bg: #0b141a;
  --wa-panel: #111b21;
  --wa-elev: #202c33;
  --wa-border: #2a3942;
  --wa-text: #e9edef;
  --wa-muted: #8696a0;
  --wa-green: #25d366;
  --wa-msg-out: #005c4b;
  --cn-bg: #0a0f1c;
  --cn-border: #1c2333;
  --cn-text: #e2e8f0;
  --cn-muted: #64748b;
  --cn-primary: #d4d4d4;
  background: var(--wa-bg);
  border: 1px solid var(--wa-border);
  border-radius: 0.625rem;
  overflow: hidden;
  width: 100%;
  max-width: 1080px;
  margin: 0 auto;
  font-family: ui-sans-serif, system-ui, sans-serif;
  box-shadow: 0 8px 24px -8px rgba(0, 0, 0, 0.3), 0 24px 48px -12px rgba(0, 0, 0, 0.2);
}

/* Browser chrome */
.cn-browser {
  display: flex; align-items: center; gap: 0.5rem;
  padding: 0.4375rem 0.75rem;
  background: #1f1f1f;
  border-bottom: 1px solid #2a2a2a;
}
.cn-dots { display: flex; gap: 0.25rem; }
.cn-dot { width: 0.625rem; height: 0.625rem; border-radius: 50%; }
.cn-dot-red { background: #ff5f56; }
.cn-dot-amber { background: #ffbd2e; }
.cn-dot-green { background: #27c93f; }
.cn-url {
  display: inline-flex; align-items: center; gap: 0.25rem;
  flex: 1; max-width: 18rem; margin: 0 auto;
  padding: 0.1875rem 0.625rem;
  background: #2a2a2a;
  border-radius: 999px;
  color: #aaa; font-size: 0.5625rem;
}
.cn-lock { font-size: 0.5rem; }
.cn-ext { margin-left: auto; }
.cn-ext-badge {
  display: inline-flex; align-items: center; gap: 0.25rem;
  padding: 0.1875rem 0.5rem;
  background: rgba(212, 212, 212, 0.18);
  border: 1px solid rgba(212, 212, 212, 0.4);
  border-radius: 0.25rem;
  color: rgb(212, 212, 212); font-size: 0.5rem; font-weight: 700;
}
.cn-ext-logo {
  display: inline-flex; align-items: center; justify-content: center;
  width: 0.75rem; height: 0.75rem;
  background: var(--cn-primary);
  color: #171717;
  border-radius: 0.125rem;
  font-size: 0.4375rem;
}

.cn-grid { display: grid; grid-template-columns: 14rem 1fr 13rem; height: 460px; }

.cn-tiny-icon { width: 0.625rem; height: 0.625rem; }

/* WhatsApp list */
.cn-wa-list {
  display: flex; flex-direction: column;
  background: var(--wa-panel);
  border-right: 1px solid var(--wa-border);
  overflow: hidden;
}
.cn-wa-list-head {
  display: flex; align-items: center; justify-content: space-between;
  padding: 0.4375rem 0.625rem;
  background: var(--wa-elev);
}
.cn-wa-me { font-size: 0.6875rem; font-weight: 700; color: var(--wa-text); }
.cn-wa-icons { display: inline-flex; gap: 0.375rem; }
.cn-wa-icon-btn { color: var(--wa-muted); font-size: 0.6875rem; cursor: pointer; }
.cn-wa-search {
  display: flex; align-items: center; gap: 0.375rem;
  margin: 0.375rem;
  padding: 0.3125rem 0.5rem;
  background: var(--wa-elev);
  border-radius: 0.5rem;
  color: var(--wa-muted);
  font-size: 0.5625rem;
}
.cn-wa-chats { flex: 1; overflow-y: auto; }
.cn-wa-chat {
  display: flex; align-items: center; gap: 0.5rem;
  padding: 0.4375rem 0.625rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.03);
  cursor: pointer;
}
.cn-wa-chat:hover { background: rgba(255, 255, 255, 0.025); }
.cn-wa-chat-active { background: rgba(255, 255, 255, 0.04); }
.cn-wa-avatar {
  display: inline-flex; align-items: center; justify-content: center;
  width: 1.625rem; height: 1.625rem;
  border-radius: 50%;
  font-size: 0.625rem; font-weight: 700; color: white;
  flex-shrink: 0;
}
.cn-tone-violet  { background: linear-gradient(135deg, #d4d4d4, #8a8a8a); }
.cn-tone-fuchsia { background: linear-gradient(135deg, #737373, #404040); }
.cn-tone-amber   { background: linear-gradient(135deg, #ababab, #7a7a7a); }
.cn-tone-cyan    { background: linear-gradient(135deg, #7a7a7a, #4d4d4d); }
.cn-tone-green   { background: linear-gradient(135deg, #525252, #262626); }
.cn-wa-chat-body { flex: 1; min-width: 0; }
.cn-wa-chat-r1 { display: flex; justify-content: space-between; gap: 0.375rem; }
.cn-wa-name { font-size: 0.5625rem; font-weight: 600; color: var(--wa-text); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.cn-wa-time { font-size: 0.4375rem; color: var(--wa-muted); }
.cn-wa-chat-r2 { display: flex; justify-content: space-between; gap: 0.25rem; margin-top: 0.0625rem; }
.cn-wa-msg { font-size: 0.5rem; color: var(--wa-muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; flex: 1; min-width: 0; }
.cn-wa-badge {
  display: inline-flex; align-items: center; justify-content: center;
  min-width: 0.875rem; height: 0.875rem; padding: 0 0.25rem;
  background: var(--wa-green); color: var(--wa-bg);
  border-radius: 999px;
  font-size: 0.4375rem; font-weight: 700;
}

/* Thread */
.cn-wa-thread {
  display: flex; flex-direction: column;
  background: var(--wa-bg);
  background-image:
    radial-gradient(circle at 20% 30%, rgba(34, 197, 94, 0.04), transparent 40%),
    radial-gradient(circle at 80% 70%, rgba(212, 212, 212, 0.04), transparent 40%);
  min-width: 0;
}
.cn-wa-thread-head {
  display: flex; align-items: center; gap: 0.5rem;
  padding: 0.4375rem 0.625rem;
  background: var(--wa-elev);
  border-left: 1px solid var(--wa-border);
}
.cn-wa-thread-id { flex: 1; min-width: 0; }
.cn-wa-thread-name { display: block; font-size: 0.625rem; font-weight: 700; color: var(--wa-text); }
.cn-wa-thread-sub { font-size: 0.5rem; color: var(--wa-muted); }
.cn-wa-thread-icons { display: inline-flex; gap: 0.5rem; color: var(--wa-muted); }

.cn-wa-messages {
  flex: 1; overflow-y: auto;
  padding: 0.625rem;
  display: flex; flex-direction: column; gap: 0.3125rem;
}
.cn-wa-bubble {
  max-width: 75%;
  padding: 0.3125rem 0.4375rem 0.4375rem;
  border-radius: 0.5rem;
  font-size: 0.5625rem;
  line-height: 1.35;
  color: var(--wa-text);
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 0.125rem;
}
.cn-wa-bubble-in {
  align-self: flex-start;
  background: var(--wa-elev);
  border-top-left-radius: 0.125rem;
}
.cn-wa-bubble-out {
  align-self: flex-end;
  background: var(--wa-msg-out);
  border-top-right-radius: 0.125rem;
}
.cn-wa-msg-time { font-size: 0.4375rem; opacity: 0.6; align-self: flex-end; }

.cn-anim-0 { animation: cn-fade 0.4s ease-out 0.05s both; }
.cn-anim-1 { animation: cn-fade 0.4s ease-out 0.12s both; }
.cn-anim-2 { animation: cn-fade 0.4s ease-out 0.2s both; }
@keyframes cn-fade { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: translateY(0); } }

.cn-wa-composer {
  display: flex; align-items: center; gap: 0.5rem;
  padding: 0.4375rem 0.625rem;
  background: var(--wa-elev);
  color: var(--wa-muted);
}
.cn-wa-composer-input {
  flex: 1;
  padding: 0.3125rem 0.625rem;
  background: var(--wa-bg);
  border-radius: 0.5rem;
  font-size: 0.5625rem;
}

/* Conecta panel */
.cn-conecta-panel {
  display: flex; flex-direction: column;
  background: var(--cn-bg);
  border-left: 1px solid var(--cn-primary);
  padding: 0.5rem;
  overflow-y: auto;
  gap: 0.5rem;
  color: var(--cn-text);
}
.cn-panel-head {
  display: flex; align-items: center; gap: 0.375rem;
  padding-bottom: 0.375rem;
  border-bottom: 1px solid var(--cn-border);
}
.cn-panel-logo {
  display: inline-flex; align-items: center; justify-content: center;
  width: 1rem; height: 1rem;
  background: var(--cn-primary);
  color: white;
  border-radius: 0.1875rem;
  font-size: 0.625rem;
}
.cn-panel-title { font-size: 0.6875rem; font-weight: 800; }

.cn-panel-deal {
  background: rgba(212, 212, 212, 0.08);
  border: 1px solid rgba(212, 212, 212, 0.3);
  border-radius: 0.375rem;
  padding: 0.4375rem;
}
.cn-panel-deal-r1 { display: flex; flex-direction: column; gap: 0.1875rem; }
.cn-panel-deal-title { font-size: 0.625rem; font-weight: 800; }
.cn-panel-stage {
  display: inline-flex; align-items: center; gap: 0.25rem;
  padding: 0.0625rem 0.3125rem;
  background: rgba(212, 212, 212, 0.18);
  color: #d4d4d4;
  font-size: 0.4375rem; font-weight: 700;
  border-radius: 999px;
  width: fit-content;
}
.cn-stage-dot { width: 0.25rem; height: 0.25rem; border-radius: 50%; background: rgb(212, 212, 212); }
.cn-panel-value {
  display: flex; align-items: center; gap: 0.25rem;
  font-size: 0.75rem; font-weight: 800;
  margin-top: 0.25rem;
}
.cn-panel-funnel { font-size: 0.4375rem; color: var(--cn-muted); margin-top: 0.125rem; }

.cn-panel-section { display: flex; flex-direction: column; gap: 0.1875rem; }
.cn-panel-label { font-size: 0.4375rem; font-weight: 800; color: var(--cn-muted); text-transform: uppercase; letter-spacing: 0.06em; margin-bottom: 0.125rem; }
.cn-panel-row { display: flex; justify-content: space-between; gap: 0.25rem; font-size: 0.5rem; }
.cn-panel-row span { color: var(--cn-muted); }
.cn-panel-row strong { color: var(--cn-text); font-weight: 600; text-align: right; }
.cn-muted { color: var(--cn-muted) !important; }

.cn-panel-tags { display: flex; flex-wrap: wrap; gap: 0.1875rem; }
.cn-tag {
  display: inline-flex; align-items: center;
  padding: 0.0625rem 0.4375rem;
  background: rgba(196, 196, 196, 0.18);
  color: rgb(196, 196, 196);
  font-size: 0.4375rem; font-weight: 700;
  border-radius: 999px;
}
.cn-tag-blue { background: rgba(212, 212, 212, 0.18); color: #d4d4d4; }
.cn-tag-add { background: transparent; border: 1px dashed var(--cn-border); color: var(--cn-muted); }

.cn-panel-actions { display: flex; gap: 0.25rem; margin-top: auto; padding-top: 0.5rem; border-top: 1px solid var(--cn-border); }
.cn-btn-primary {
  flex: 1;
  background: var(--cn-primary); color: #171717;
  border: none;
  padding: 0.3125rem;
  border-radius: 0.25rem;
  font-size: 0.5rem; font-weight: 700;
  cursor: pointer;
}
.cn-btn-ghost {
  flex: 1;
  background: transparent;
  border: 1px solid var(--cn-border);
  padding: 0.3125rem;
  border-radius: 0.25rem;
  color: var(--cn-text);
  font-size: 0.5rem; font-weight: 600;
  cursor: pointer;
}

@media (max-width: 900px) {
  .cn-grid { grid-template-columns: 1fr; height: auto; }
  .cn-wa-list, .cn-wa-thread, .cn-conecta-panel { min-height: 240px; }
}
</style>
