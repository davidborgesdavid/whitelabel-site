<script setup lang="ts">
import { Search, ChevronDown, Phone, Mic, Send, Paperclip, MoreVertical, FileText, CheckCircle2, ArrowLeft, MessageSquare, DollarSign } from 'lucide-vue-next'
import MockupCrmFrame from './MockupCrmFrame.vue'

const crumbs = [{ label: 'Conversas' }, { label: 'Carlos Silva', active: true }]

const conversations = [
  { name: 'Mariana Souza',     phone: '11 99000-0010', msg: 'Boa! Vou agendar pra terça.',                  time: '14:21', unread: 2, tone: 'fuchsia', active: false },
  { name: 'Carlos Silva',      phone: '11 99000-0011', msg: 'Áudio recebido',                               time: '14:08', unread: 0, tone: 'violet',  active: true  },
  { name: 'Paula Lima',        phone: '11 99000-0012', msg: 'Show, fechado',                                time: '13:55', unread: 0, tone: 'amber',   active: false },
  { name: 'João Almeida',      phone: '11 99000-0013', msg: 'Posso ver o material agora?',                  time: '13:32', unread: 1, tone: 'cyan',    active: false },
  { name: 'Renata Costa',      phone: '11 99000-0014', msg: 'Acabei de receber, valeu.',                    time: '12:48', unread: 0, tone: 'green',   active: false },
  { name: 'Beatriz Oliveira',  phone: '11 99000-0015', msg: 'Vou conversar com sócio e te retorno.',        time: '11:30', unread: 0, tone: 'rose',    active: false },
]

const thread = [
  { side: 'in',  text: 'Oi! Vi o anúncio de vocês.',                       time: '14:02', kind: 'text' },
  { side: 'in',  text: 'Pode me explicar como funciona?',                   time: '14:02', kind: 'text' },
  { side: 'out', text: 'Olá, Carlos! Bora marcar 15 minutos pra demo?',     time: '14:03', kind: 'text' },
  { side: 'in',  text: '',                                                  time: '14:04', kind: 'audio' },
  { side: 'out', text: 'Anotei aqui. Vou te mandar o link agora.',          time: '14:05', kind: 'text' },
  { side: 'out', text: 'https://agenda.exemplo.com/demo-30min',                  time: '14:05', kind: 'link' },
  { side: 'in',  text: 'Show, marquei pra quinta. Obrigado!',               time: '14:08', kind: 'text' },
]
</script>

<template>
  <MockupCrmFrame theme="dark" active-icon="Headphones" :crumbs="crumbs">
    <div class="lc-grid">
      <!-- Coluna 1: Lista de conversas -->
      <aside class="lc-list">
        <div class="lc-list-head">
          <div class="lc-tabs">
            <span class="lc-tab lc-tab-active">Conversas</span>
            <span class="lc-tab">Recentes</span>
          </div>
          <span class="lc-filter-pill">Atribuídas a mim <ChevronDown class="lc-chev" /></span>
        </div>
        <div class="lc-search">
          <Search class="lc-search-icon" />
          <span>Buscar contato…</span>
        </div>
        <div class="lc-conv-list">
          <div
            v-for="c in conversations"
            :key="c.phone"
            :class="['lc-conv', c.active && 'lc-conv-active']"
          >
            <span :class="['lc-avatar', `lc-tone-${c.tone}`]">{{ c.name.charAt(0) }}</span>
            <div class="lc-conv-body">
              <div class="lc-conv-row1">
                <span class="lc-conv-name">{{ c.name }}</span>
                <span class="lc-conv-time">{{ c.time }}</span>
              </div>
              <div class="lc-conv-row2">
                <span class="lc-conv-msg">{{ c.msg }}</span>
                <span v-if="c.unread" class="lc-badge">{{ c.unread }}</span>
              </div>
            </div>
          </div>
        </div>
      </aside>

      <!-- Coluna 2: Thread aberta -->
      <section class="lc-thread">
        <header class="lc-thread-head">
          <span class="lc-avatar lc-tone-violet">C</span>
          <div class="lc-thread-id">
            <span class="lc-thread-name">Carlos Silva</span>
            <span class="lc-thread-sub"><Phone class="lc-tiny-icon" /> 11 99000-0011 · online agora</span>
          </div>
          <div class="lc-thread-actions">
            <button class="lc-btn-ghost"><ArrowLeft class="lc-tiny-icon" /> Atribuir</button>
            <button class="lc-btn-ghost"><FileText class="lc-tiny-icon" /> Voltar pra fila</button>
            <button class="lc-btn-success"><CheckCircle2 class="lc-tiny-icon" /> Encerrar</button>
          </div>
        </header>

        <div class="lc-note">
          <span class="lc-note-dot" />
          <span>Este contato pode estar duplicado: 2 negócios em aberto no mesmo funil.</span>
        </div>

        <div class="lc-messages">
          <div v-for="(m, i) in thread" :key="i" :class="['lc-bubble', `lc-bubble-${m.side}`, `lc-anim-${i % 3}`]">
            <template v-if="m.kind === 'text'">{{ m.text }}</template>
            <template v-else-if="m.kind === 'audio'">
              <div class="lc-audio">
                <button class="lc-audio-play">▶</button>
                <div class="lc-audio-wave">
                  <span v-for="n in 18" :key="n" :style="{ height: `${30 + ((n * 13) % 60)}%` }" />
                </div>
                <span class="lc-audio-time">0:42</span>
              </div>
            </template>
            <template v-else-if="m.kind === 'link'">
              <a class="lc-link">{{ m.text }}</a>
            </template>
            <span class="lc-bubble-time">{{ m.time }}</span>
          </div>
        </div>

        <div class="lc-composer">
          <Paperclip class="lc-tiny-icon lc-muted" />
          <span class="lc-composer-input">Digite uma mensagem…</span>
          <Mic class="lc-tiny-icon lc-muted" />
          <button class="lc-send"><Send class="h-3 w-3" /></button>
        </div>

        <div class="lc-template-bar">
          <span>A janela de 24 horas expirou. Envie um template para reiniciar.</span>
          <button class="lc-btn-primary">Enviar Template</button>
        </div>
      </section>

      <!-- Coluna 3: Negócio + contato -->
      <aside class="lc-details">
        <div class="lc-details-tabs">
          <span class="lc-detail-tab lc-detail-tab-active">Negociações</span>
          <span class="lc-detail-tab">Notas</span>
        </div>
        <div class="lc-deal-card">
          <div class="lc-deal-row1">
            <span class="lc-deal-title">Demo Carlos Silva</span>
            <MoreVertical class="lc-tiny-icon" />
          </div>
          <span class="lc-deal-stage"><span class="lc-stage-dot" /> Qualificado</span>
          <div class="lc-deal-stat">
            <DollarSign class="lc-tiny-icon" />
            <span>R$ 4.500,00</span>
          </div>
          <div class="lc-deal-meta">Onboarding · criado há 12 min</div>
        </div>
        <div class="lc-contact-card">
          <span class="lc-card-label">Contato</span>
          <div class="lc-contact-row"><span>Nome</span><strong>Carlos Silva</strong></div>
          <div class="lc-contact-row"><span>Telefone</span><strong>11 99000-0011</strong></div>
          <div class="lc-contact-row"><span>E-mail</span><strong class="lc-muted">—</strong></div>
          <div class="lc-contact-row"><span>Origem</span><strong>Facebook Lead Ads</strong></div>
        </div>
        <div class="lc-tag-card">
          <span class="lc-card-label">Tags</span>
          <span class="lc-tag">VIP</span>
          <span class="lc-tag lc-tag-blue">Demo agendada</span>
        </div>
      </aside>
    </div>
  </MockupCrmFrame>
</template>

<style scoped>
.lc-grid { display: grid; grid-template-columns: 0.85fr 1.5fr 0.85fr; gap: 0.5rem; height: 460px; }

/* Avatars */
.lc-avatar {
  display: inline-flex; align-items: center; justify-content: center;
  width: 1.5rem; height: 1.5rem;
  border-radius: 50%;
  font-size: 0.625rem; font-weight: 700; color: white;
  flex-shrink: 0;
}
.lc-tone-violet  { background: linear-gradient(135deg, #d4d4d4, #8a8a8a); }
.lc-tone-fuchsia { background: linear-gradient(135deg, #737373, #404040); }
.lc-tone-amber   { background: linear-gradient(135deg, #ababab, #7a7a7a); }
.lc-tone-cyan    { background: linear-gradient(135deg, #7a7a7a, #4d4d4d); }
.lc-tone-green   { background: linear-gradient(135deg, #525252, #262626); }
.lc-tone-rose    { background: linear-gradient(135deg, #d4d4d4, #7a7a7a); }
.lc-tone-blue    { background: linear-gradient(135deg, #404040, #171717); }

/* Coluna 1: List */
.lc-list {
  display: flex; flex-direction: column;
  background: rgba(255, 255, 255, 0.015);
  border: 1px solid var(--cf-border);
  border-radius: 0.5rem;
  min-width: 0;
  overflow: hidden;
}
.lc-list-head {
  display: flex; align-items: center; justify-content: space-between; gap: 0.375rem;
  padding: 0.5rem 0.5rem 0.375rem;
  border-bottom: 1px solid var(--cf-border);
}
.lc-tabs { display: inline-flex; gap: 0.25rem; padding: 0.125rem; background: rgba(255, 255, 255, 0.02); border-radius: 0.25rem; }
.lc-tab { padding: 0.1875rem 0.4375rem; font-size: 0.5rem; font-weight: 700; color: var(--cf-muted); border-radius: 0.1875rem; }
.lc-tab-active { background: var(--cf-primary); color: #171717; }
.lc-filter-pill { display: inline-flex; align-items: center; gap: 0.25rem; font-size: 0.5rem; color: var(--cf-muted); }
.lc-chev { width: 0.5rem; height: 0.5rem; }
.lc-search {
  display: flex; align-items: center; gap: 0.375rem;
  padding: 0.3125rem 0.5rem;
  margin: 0.375rem;
  background: var(--cf-input);
  border: 1px solid var(--cf-border);
  border-radius: 0.25rem;
  color: var(--cf-muted);
  font-size: 0.5625rem;
}
.lc-search-icon { width: 0.625rem; height: 0.625rem; }
.lc-conv-list { flex: 1; overflow-y: auto; padding: 0.1875rem; display: flex; flex-direction: column; gap: 0.125rem; }
.lc-conv {
  display: flex; align-items: center; gap: 0.5rem;
  padding: 0.4375rem;
  border-radius: 0.375rem;
  cursor: pointer;
  transition: background 0.15s ease;
}
.lc-conv:hover { background: rgba(255, 255, 255, 0.025); }
.lc-conv-active { background: rgba(212, 212, 212, 0.18); }
.lc-conv-body { flex: 1; min-width: 0; }
.lc-conv-row1 { display: flex; justify-content: space-between; gap: 0.375rem; }
.lc-conv-name { font-size: 0.5625rem; font-weight: 700; color: var(--cf-text); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.lc-conv-time { font-size: 0.5rem; color: var(--cf-muted); }
.lc-conv-row2 { display: flex; justify-content: space-between; gap: 0.25rem; margin-top: 0.0625rem; }
.lc-conv-msg { font-size: 0.5rem; color: var(--cf-muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; flex: 1; min-width: 0; }
.lc-badge {
  display: inline-flex; align-items: center; justify-content: center;
  min-width: 0.75rem; height: 0.75rem; padding: 0 0.25rem;
  background: var(--cf-primary); color: #1a1500;
  border-radius: 999px;
  font-size: 0.4375rem; font-weight: 700;
  flex-shrink: 0;
}

/* Coluna 2: Thread */
.lc-thread {
  display: flex; flex-direction: column;
  background: rgba(255, 255, 255, 0.015);
  border: 1px solid var(--cf-border);
  border-radius: 0.5rem;
  min-width: 0;
}
.lc-thread-head {
  display: flex; align-items: center; gap: 0.5rem;
  padding: 0.4375rem 0.625rem;
  border-bottom: 1px solid var(--cf-border);
}
.lc-thread-id { flex: 1; min-width: 0; }
.lc-thread-name { display: block; font-size: 0.6875rem; font-weight: 700; color: var(--cf-text); }
.lc-thread-sub { display: inline-flex; align-items: center; gap: 0.25rem; font-size: 0.5rem; color: var(--cf-muted); }
.lc-thread-actions { display: inline-flex; gap: 0.25rem; }
.lc-btn-ghost {
  display: inline-flex; align-items: center; gap: 0.1875rem;
  padding: 0.25rem 0.4375rem;
  background: rgba(255, 255, 255, 0.025);
  border: 1px solid var(--cf-border);
  border-radius: 0.25rem;
  color: var(--cf-text);
  font-size: 0.5rem; font-weight: 600;
  cursor: pointer;
}
.lc-btn-success {
  display: inline-flex; align-items: center; gap: 0.1875rem;
  padding: 0.25rem 0.4375rem;
  background: rgb(163, 163, 163);
  color: #171717;
  border: none; border-radius: 0.25rem;
  font-size: 0.5rem; font-weight: 700;
  cursor: pointer;
}
.lc-tiny-icon { width: 0.5625rem; height: 0.5625rem; }

.lc-note {
  display: flex; align-items: flex-start; gap: 0.375rem;
  padding: 0.3125rem 0.625rem;
  background: rgba(245, 158, 11, 0.08);
  border-bottom: 1px solid var(--cf-border);
  color: rgb(251, 191, 36);
  font-size: 0.5rem;
}
.lc-note-dot { width: 0.25rem; height: 0.25rem; margin-top: 0.1875rem; border-radius: 50%; background: rgb(245, 158, 11); flex-shrink: 0; }

.lc-messages {
  flex: 1; overflow-y: auto;
  padding: 0.625rem;
  display: flex; flex-direction: column; gap: 0.4375rem;
}
.lc-bubble {
  max-width: 78%;
  padding: 0.375rem 0.5rem;
  border-radius: 0.625rem;
  font-size: 0.5625rem;
  line-height: 1.35;
  position: relative;
}
.lc-bubble-time {
  display: block;
  font-size: 0.4375rem;
  opacity: 0.55;
  margin-top: 0.1875rem;
  text-align: right;
}
.lc-bubble-in {
  align-self: flex-start;
  background: rgba(255, 255, 255, 0.06);
  color: var(--cf-text);
  border-bottom-left-radius: 0.125rem;
}
.lc-bubble-out {
  align-self: flex-end;
  background: var(--cf-primary);
  color: #1a1500;
  border-bottom-right-radius: 0.125rem;
}
.lc-audio { display: flex; align-items: center; gap: 0.375rem; }
.lc-audio-play {
  width: 1.125rem; height: 1.125rem;
  background: rgba(0, 0, 0, 0.25);
  border: none; border-radius: 50%;
  color: white;
  font-size: 0.5rem;
  cursor: pointer;
}
.lc-audio-wave { display: flex; align-items: center; gap: 0.125rem; height: 0.875rem; }
.lc-audio-wave span {
  width: 0.125rem;
  background: rgba(255, 255, 255, 0.7);
  border-radius: 1px;
}
.lc-audio-time { font-size: 0.5rem; opacity: 0.75; }
.lc-link { text-decoration: underline; word-break: break-all; }

.lc-anim-0 { animation: lc-fade 0.4s ease-out 0.05s both; }
.lc-anim-1 { animation: lc-fade 0.4s ease-out 0.12s both; }
.lc-anim-2 { animation: lc-fade 0.4s ease-out 0.2s both; }
@keyframes lc-fade { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: translateY(0); } }

.lc-composer {
  display: flex; align-items: center; gap: 0.375rem;
  padding: 0.375rem 0.5rem;
  border-top: 1px solid var(--cf-border);
}
.lc-composer-input { flex: 1; font-size: 0.5625rem; color: var(--cf-muted); padding: 0.1875rem 0.375rem; background: var(--cf-input); border: 1px solid var(--cf-border); border-radius: 0.25rem; }
.lc-muted { color: var(--cf-muted); }
.lc-send {
  display: inline-flex; align-items: center; justify-content: center;
  width: 1.5rem; height: 1.5rem;
  background: var(--cf-primary); color: #1a1500;
  border: none; border-radius: 50%;
  cursor: pointer;
}

.lc-template-bar {
  display: flex; align-items: center; justify-content: space-between; gap: 0.5rem;
  padding: 0.375rem 0.625rem;
  background: rgba(251, 191, 36, 0.08);
  border-top: 1px solid var(--cf-border);
  font-size: 0.5rem;
  color: rgb(251, 191, 36);
}
.lc-btn-primary {
  background: var(--cf-primary);
  color: #1a1500;
  border: none;
  padding: 0.25rem 0.625rem;
  border-radius: 0.25rem;
  font-size: 0.5rem; font-weight: 700;
  cursor: pointer;
}

/* Coluna 3: Detalhes */
.lc-details {
  display: flex; flex-direction: column; gap: 0.375rem;
  min-width: 0;
}
.lc-details-tabs {
  display: inline-flex; gap: 0.25rem;
  padding: 0.125rem;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid var(--cf-border);
  border-radius: 0.25rem;
}
.lc-detail-tab { flex: 1; padding: 0.25rem; font-size: 0.5rem; font-weight: 700; color: var(--cf-muted); text-align: center; border-radius: 0.1875rem; }
.lc-detail-tab-active { background: var(--cf-primary); color: #1a1500; }

.lc-deal-card, .lc-contact-card, .lc-tag-card {
  padding: 0.5rem;
  background: rgba(255, 255, 255, 0.015);
  border: 1px solid var(--cf-border);
  border-radius: 0.375rem;
}
.lc-deal-row1 { display: flex; justify-content: space-between; align-items: center; }
.lc-deal-title { font-size: 0.625rem; font-weight: 700; color: var(--cf-text); }
.lc-deal-stage {
  display: inline-flex; align-items: center; gap: 0.25rem;
  margin-top: 0.25rem;
  padding: 0.125rem 0.375rem;
  background: rgba(212, 212, 212, 0.18);
  color: #d4d4d4;
  font-size: 0.5rem; font-weight: 700;
  border-radius: 999px;
}
.lc-stage-dot { width: 0.25rem; height: 0.25rem; border-radius: 50%; background: rgb(212, 212, 212); }
.lc-deal-stat { display: flex; align-items: center; gap: 0.25rem; margin-top: 0.375rem; font-size: 0.6875rem; font-weight: 800; color: var(--cf-text); }
.lc-deal-meta { font-size: 0.4375rem; color: var(--cf-muted); margin-top: 0.125rem; }

.lc-card-label { display: block; font-size: 0.5rem; font-weight: 700; color: var(--cf-muted); margin-bottom: 0.25rem; text-transform: uppercase; letter-spacing: 0.04em; }
.lc-contact-row { display: flex; justify-content: space-between; gap: 0.375rem; padding: 0.1875rem 0; font-size: 0.5rem; }
.lc-contact-row span { color: var(--cf-muted); }
.lc-contact-row strong { color: var(--cf-text); font-weight: 600; }

.lc-tag {
  display: inline-flex; align-items: center;
  padding: 0.0625rem 0.4375rem;
  margin-right: 0.25rem;
  background: rgba(196, 196, 196, 0.18);
  color: rgb(196, 196, 196);
  font-size: 0.4375rem; font-weight: 700;
  border-radius: 999px;
}
.lc-tag-blue { background: rgba(212, 212, 212, 0.18); color: #d4d4d4; }

@media (max-width: 900px) {
  .lc-grid { grid-template-columns: 1fr; height: auto; }
  .lc-list, .lc-thread, .lc-details { min-height: 280px; }
}
</style>
