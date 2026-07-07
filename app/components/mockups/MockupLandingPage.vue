<script setup lang="ts">
import { Monitor, Tablet, Smartphone, Eye, Save, Layers, Palette, Settings, ChevronRight, FormInput, Box, Image as ImageIcon, MousePointer2 } from 'lucide-vue-next'
import MockupCrmFrame from './MockupCrmFrame.vue'

const crumbs = [{ label: 'Landing Pages' }, { label: 'Consultoria Jurídica — V2', active: true }]

const layers = [
  { name: 'Início', depth: 0, icon: Box, active: false },
  { name: 'Seção Hero', depth: 1, icon: Layers, active: true },
  { name: 'Container Coluna', depth: 2, icon: Box, active: false },
  { name: 'Texto principal', depth: 3, icon: FormInput, active: false },
  { name: 'Botão CTA', depth: 3, icon: MousePointer2, active: false },
  { name: 'Imagem hero', depth: 2, icon: ImageIcon, active: false },
  { name: 'Seção Especialidades', depth: 1, icon: Layers, active: false },
  { name: 'Seção Sobre', depth: 1, icon: Layers, active: false },
  { name: 'Seção Formulário', depth: 1, icon: Layers, active: false },
]
</script>

<template>
  <MockupCrmFrame theme="dark" active-icon="LayoutGrid" :crumbs="crumbs">
    <header class="lp-head">
      <div class="lp-title-row">
        <h2 class="lp-title">Consultoria Jurídica — V2</h2>
        <div class="lp-device-tabs">
          <span class="lp-device-tab lp-device-active"><Monitor class="h-2.5 w-2.5" /></span>
          <span class="lp-device-tab"><Tablet class="h-2.5 w-2.5" /></span>
          <span class="lp-device-tab"><Smartphone class="h-2.5 w-2.5" /></span>
        </div>
        <div class="lp-actions">
          <button class="lp-btn-ghost"><Eye class="h-2.5 w-2.5" /> Visualizar</button>
          <button class="lp-btn-primary"><Save class="h-2.5 w-2.5" /> Salvar</button>
        </div>
      </div>
    </header>

    <div class="lp-grid">
      <!-- Coluna 1: Camadas -->
      <aside class="lp-sidebar">
        <div class="lp-side-tabs">
          <span class="lp-side-tab lp-side-tab-active"><Layers class="h-2.5 w-2.5" /> Camadas</span>
          <span class="lp-side-tab"><Palette class="h-2.5 w-2.5" /> Estilo</span>
          <span class="lp-side-tab"><Settings class="h-2.5 w-2.5" /></span>
        </div>
        <div class="lp-layers">
          <div
            v-for="layer in layers"
            :key="layer.name"
            :class="['lp-layer', layer.active && 'lp-layer-active']"
            :style="{ paddingLeft: `${0.375 + layer.depth * 0.625}rem` }"
          >
            <ChevronRight v-if="layer.depth === 0" class="lp-layer-chev" />
            <component :is="layer.icon" class="lp-layer-icon" />
            <span>{{ layer.name }}</span>
          </div>
        </div>
      </aside>

      <!-- Coluna 2: Canvas -->
      <section class="lp-canvas">
        <div class="lp-canvas-frame">
          <!-- Hero section render -->
          <div class="lp-hero">
            <div class="lp-hero-left">
              <span class="lp-hero-logo">[ SUA LOGO ]</span>
              <h3 class="lp-hero-headline">Precisa de orientação jurídica? Ajudamos você a tomar decisões seguras e rápidas.</h3>
              <p class="lp-hero-sub">Atuação em Direito Empresarial, Trabalhista, Civil e Tributário, com foco em consultoria preventiva e suporte contínuo a empresas.</p>
              <button class="lp-hero-cta">Saiba mais →</button>
            </div>
            <div class="lp-hero-form">
              <span class="lp-form-title">FALE AGORA COM UM ADVOGADO</span>
              <div class="lp-form-input"><span>Nome</span></div>
              <div class="lp-form-input"><span>seu@email.com</span></div>
              <div class="lp-form-input"><span>(11) 99000-0000</span></div>
              <button class="lp-form-submit">Enviar</button>
            </div>
          </div>
          <!-- Below the fold placeholder -->
          <div class="lp-below-fold">
            <div class="lp-fold-block lp-fold-block-1" />
            <div class="lp-fold-block lp-fold-block-2" />
          </div>
        </div>
      </section>

      <!-- Coluna 3: Propriedades -->
      <aside class="lp-props">
        <span class="lp-props-title">CONFIGURAÇÕES DA SEÇÃO</span>
        <div class="lp-prop">
          <label>Padding</label>
          <div class="lp-prop-inputs">
            <span class="lp-prop-input">80</span>
            <span class="lp-prop-input">120</span>
            <span class="lp-prop-input">80</span>
            <span class="lp-prop-input">120</span>
          </div>
        </div>
        <div class="lp-prop">
          <label>Background</label>
          <div class="lp-prop-input lp-prop-color"><span class="lp-color-dot" /><span>linear-gradient</span></div>
        </div>
        <div class="lp-prop">
          <label>Altura</label>
          <div class="lp-prop-input">Auto</div>
        </div>
        <div class="lp-prop">
          <label>Alinhamento</label>
          <div class="lp-prop-toggle">
            <span class="lp-prop-tog">←</span>
            <span class="lp-prop-tog lp-prop-tog-on">↔</span>
            <span class="lp-prop-tog">→</span>
          </div>
        </div>
        <div class="lp-prop">
          <label>Visível em</label>
          <div class="lp-prop-chips">
            <span class="lp-chip lp-chip-on">Desktop</span>
            <span class="lp-chip lp-chip-on">Tablet</span>
            <span class="lp-chip lp-chip-on">Mobile</span>
          </div>
        </div>
      </aside>
    </div>
  </MockupCrmFrame>
</template>

<style scoped>
.lp-head { margin-bottom: 0.625rem; }
.lp-title-row { display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap; }
.lp-title { font-size: 0.875rem; font-weight: 800; color: var(--cf-text); flex: 1; min-width: 0; }
.lp-device-tabs { display: inline-flex; gap: 0; padding: 0.125rem; background: rgba(255, 255, 255, 0.02); border: 1px solid var(--cf-border); border-radius: 0.25rem; }
.lp-device-tab {
  display: inline-flex; align-items: center; justify-content: center;
  padding: 0.25rem 0.4375rem;
  color: var(--cf-muted);
  border-radius: 0.1875rem;
}
.lp-device-active { background: var(--cf-primary); color: #1a1500; }
.lp-actions { display: inline-flex; gap: 0.25rem; }
.lp-btn-ghost {
  display: inline-flex; align-items: center; gap: 0.1875rem;
  padding: 0.25rem 0.5rem;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid var(--cf-border);
  border-radius: 0.25rem;
  color: var(--cf-text);
  font-size: 0.5625rem; font-weight: 600;
  cursor: pointer;
}
.lp-btn-primary {
  display: inline-flex; align-items: center; gap: 0.1875rem;
  padding: 0.3125rem 0.75rem;
  background: var(--cf-primary); color: #1a1500;
  border: none; border-radius: 0.25rem;
  font-size: 0.5625rem; font-weight: 700;
  cursor: pointer;
}

.lp-grid { display: grid; grid-template-columns: 8rem 1fr 8.5rem; gap: 0.5rem; height: 360px; }

/* Sidebar */
.lp-sidebar {
  display: flex; flex-direction: column;
  background: rgba(255, 255, 255, 0.015);
  border: 1px solid var(--cf-border);
  border-radius: 0.375rem;
  overflow: hidden;
}
.lp-side-tabs { display: flex; gap: 0.125rem; padding: 0.1875rem; border-bottom: 1px solid var(--cf-border); }
.lp-side-tab {
  display: inline-flex; align-items: center; gap: 0.1875rem;
  flex: 1;
  padding: 0.25rem;
  font-size: 0.4375rem; font-weight: 700;
  color: var(--cf-muted);
  border-radius: 0.1875rem;
  justify-content: center;
}
.lp-side-tab-active { background: var(--cf-primary); color: #1a1500; }
.lp-layers { padding: 0.25rem; display: flex; flex-direction: column; gap: 0.0625rem; overflow-y: auto; }
.lp-layer {
  display: flex; align-items: center; gap: 0.25rem;
  padding: 0.25rem 0.375rem;
  font-size: 0.5rem;
  color: var(--cf-muted);
  border-radius: 0.1875rem;
  cursor: pointer;
}
.lp-layer-active { background: rgba(212, 212, 212, 0.15); color: var(--cf-active-text); }
.lp-layer:hover { background: rgba(255, 255, 255, 0.03); color: var(--cf-text); }
.lp-layer-icon { width: 0.5rem; height: 0.5rem; flex-shrink: 0; }
.lp-layer-chev { width: 0.4375rem; height: 0.4375rem; flex-shrink: 0; }

/* Canvas */
.lp-canvas {
  background: var(--cf-input);
  border: 1px solid var(--cf-border);
  border-radius: 0.375rem;
  padding: 0.5rem;
  overflow: hidden;
}
.lp-canvas-frame {
  background: #ffffff;
  border-radius: 0.25rem;
  height: 100%;
  overflow: hidden;
  display: flex; flex-direction: column;
}
.lp-hero {
  display: grid; grid-template-columns: 1.4fr 1fr;
  gap: 0.625rem;
  padding: 0.625rem;
  background: linear-gradient(135deg, #0a0e1a 0%, #1a1a3e 50%, #2d1b4e 100%);
  flex: 1;
  min-height: 0;
}
.lp-hero-left { display: flex; flex-direction: column; justify-content: center; gap: 0.25rem; min-width: 0; }
.lp-hero-logo {
  font-size: 0.4375rem;
  padding: 0.0625rem 0.3125rem;
  background: rgba(255, 255, 255, 0.1);
  color: rgba(255, 255, 255, 0.7);
  border-radius: 0.125rem;
  width: fit-content;
}
.lp-hero-headline { font-size: 0.625rem; font-weight: 800; color: white; line-height: 1.15; }
.lp-hero-sub { font-size: 0.4375rem; color: rgba(255, 255, 255, 0.6); line-height: 1.3; }
.lp-hero-cta {
  background: white; color: #1a1a3e;
  border: none;
  padding: 0.25rem 0.625rem;
  border-radius: 0.125rem;
  font-size: 0.4375rem; font-weight: 700;
  width: fit-content;
  margin-top: 0.125rem;
  cursor: pointer;
}
.lp-hero-form {
  display: flex; flex-direction: column; gap: 0.1875rem;
  background: rgba(15, 23, 42, 0.85);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 0.25rem;
  padding: 0.4375rem;
}
.lp-form-title { font-size: 0.4375rem; font-weight: 800; color: white; text-align: center; margin-bottom: 0.0625rem; }
.lp-form-input {
  padding: 0.25rem 0.4375rem;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 0.125rem;
  font-size: 0.4375rem;
  color: rgba(255, 255, 255, 0.7);
}
.lp-form-submit {
  background: rgb(163, 163, 163); color: #171717;
  border: none;
  padding: 0.3125rem;
  border-radius: 0.125rem;
  font-size: 0.5rem; font-weight: 700;
  cursor: pointer;
  margin-top: 0.125rem;
}
.lp-below-fold {
  display: grid; grid-template-columns: 1fr 1fr; gap: 0.375rem;
  padding: 0.5rem;
  background: #f8fafc;
  flex-shrink: 0;
}
.lp-fold-block { height: 1.5rem; background: #e2e8f0; border-radius: 0.125rem; }
.lp-fold-block-1 { background: linear-gradient(90deg, #e2e8f0 0%, #cbd5e1 100%); }
.lp-fold-block-2 { background: #e2e8f0; }

/* Props */
.lp-props {
  display: flex; flex-direction: column; gap: 0.4375rem;
  padding: 0.5rem;
  background: rgba(255, 255, 255, 0.015);
  border: 1px solid var(--cf-border);
  border-radius: 0.375rem;
  overflow-y: auto;
}
.lp-props-title { font-size: 0.4375rem; font-weight: 800; color: var(--cf-muted); text-transform: uppercase; letter-spacing: 0.06em; padding-bottom: 0.25rem; border-bottom: 1px solid var(--cf-border); }
.lp-prop { display: flex; flex-direction: column; gap: 0.1875rem; }
.lp-prop label { font-size: 0.4375rem; font-weight: 600; color: var(--cf-text); }
.lp-prop-inputs { display: grid; grid-template-columns: repeat(4, 1fr); gap: 0.125rem; }
.lp-prop-input {
  padding: 0.1875rem 0.3125rem;
  background: var(--cf-input);
  border: 1px solid var(--cf-border);
  border-radius: 0.1875rem;
  color: var(--cf-text);
  font-size: 0.4375rem;
  text-align: center;
}
.lp-prop-color { display: flex; align-items: center; gap: 0.25rem; }
.lp-color-dot { width: 0.5rem; height: 0.5rem; border-radius: 0.125rem; background: linear-gradient(135deg, #1a1a3e, #2d1b4e); flex-shrink: 0; }
.lp-prop-toggle { display: inline-flex; gap: 0.0625rem; padding: 0.0625rem; background: rgba(255, 255, 255, 0.02); border: 1px solid var(--cf-border); border-radius: 0.1875rem; }
.lp-prop-tog {
  padding: 0.125rem 0.4375rem;
  font-size: 0.5rem; font-weight: 700;
  color: var(--cf-muted);
  border-radius: 0.125rem;
}
.lp-prop-tog-on { background: var(--cf-primary); color: #1a1500; }
.lp-prop-chips { display: flex; gap: 0.125rem; flex-wrap: wrap; }
.lp-chip {
  padding: 0.0625rem 0.375rem;
  border: 1px solid var(--cf-border);
  border-radius: 999px;
  font-size: 0.4375rem;
  color: var(--cf-muted);
}
.lp-chip-on { background: rgba(212, 212, 212, 0.15); color: var(--cf-active-text); border-color: rgba(212, 212, 212, 0.3); }

@media (max-width: 800px) {
  .lp-grid { grid-template-columns: 1fr; height: auto; }
  .lp-sidebar { max-height: 10rem; }
  .lp-canvas { height: 280px; }
}
</style>
