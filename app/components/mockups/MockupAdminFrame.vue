<script setup lang="ts">
import {
  Filter, Inbox, Users, Briefcase, FolderTree, Tag, Package, Hand, MessageSquare,
  ListChecks, Workflow, BookOpen, Calendar, Activity, Phone, Box, ChevronRight,
  Home, Sun, LogOut, ChevronDown,
} from 'lucide-vue-next'

const { brand } = useAppConfig()

interface Crumb { label: string, active?: boolean }

withDefaults(defineProps<{
  activeItem?: string
  crumbs?: Crumb[]
}>(), {
  activeItem: '',
  crumbs: () => [],
})

interface SidebarItem { type: 'header' | 'item', label: string, icon?: any }

const sections: SidebarItem[] = [
  { type: 'item', label: 'Início', icon: Home },
  { type: 'item', label: 'Inbox', icon: Inbox },
  { type: 'item', label: 'Pessoas', icon: Users },
  { type: 'item', label: 'Organizações', icon: Briefcase },
  { type: 'item', label: 'Categorias', icon: FolderTree },
  { type: 'item', label: 'Produtos', icon: Tag },
  { type: 'item', label: 'Estoque', icon: Package },
  { type: 'item', label: 'Captura', icon: Hand },
  { type: 'item', label: 'Mensagens', icon: MessageSquare },
  { type: 'item', label: 'Filas', icon: ListChecks },
  { type: 'item', label: 'Configurações', icon: Workflow },
  { type: 'item', label: 'Trilha de Atividades', icon: ListChecks },
  { type: 'item', label: 'Automações', icon: Workflow },
  { type: 'item', label: 'Agentes', icon: Activity },
  { type: 'item', label: 'Calendário', icon: Calendar },
  { type: 'header', label: 'Administração' },
  { type: 'item', label: 'Empresas' },
  { type: 'item', label: 'Modulos' },
  { type: 'item', label: 'Pacotes' },
  { type: 'item', label: 'Categorias' },
  { type: 'item', label: 'Empresas' },
  { type: 'item', label: 'Financeiro' },
  { type: 'item', label: 'SMTP' },
  { type: 'item', label: 'WhatsApp Cloud' },
  { type: 'item', label: 'Central de Ajuda' },
  { type: 'item', label: 'Importar' },
]
</script>

<template>
  <div class="mockup-container">
    <div class="admin-frame">
      <!-- Topbar -->
      <header class="af-topbar">
        <div class="af-logo">
          <span class="af-logo-icon"><Box class="h-3 w-3 text-white" /></span>
          <span class="af-logo-text">{{ brand.name.toUpperCase() }}</span>
        </div>
        <div class="af-top-right">
          <span class="af-icon-btn"><Sun class="h-3 w-3" /></span>
          <div class="af-user">
            <span class="af-avatar">Y</span>
            <span class="af-user-name">{{ brand.name }}</span>
          </div>
        </div>
      </header>

      <div class="af-body">
        <aside class="af-sidebar">
          <template v-for="(item, i) in sections" :key="i">
            <span v-if="item.type === 'header'" class="af-section-h">{{ item.label }}</span>
            <div
              v-else
              :class="['af-side-item', activeItem === item.label && 'af-side-active']"
            >
              <component v-if="item.icon" :is="item.icon" class="af-side-icon" />
              <span v-else class="af-side-bullet" />
              <span class="af-side-label">{{ item.label }}</span>
            </div>
          </template>
          <div class="af-side-spacer" />
          <div class="af-side-user">
            <span class="af-avatar af-avatar-sm">L</span>
            <span class="af-side-label">Líder</span>
            <ChevronDown class="af-chev" />
          </div>
          <div class="af-side-bottom"><LogOut class="h-2.5 w-2.5" /></div>
        </aside>

        <main class="af-content">
          <nav v-if="crumbs.length" class="af-crumbs">
            <Home class="h-2.5 w-2.5" />
            <template v-for="(c, i) in crumbs" :key="i">
              <ChevronRight class="af-crumb-sep" />
              <span :class="[c.active ? 'af-crumb-active' : 'af-crumb']">{{ c.label }}</span>
            </template>
          </nav>
          <slot />
        </main>
      </div>
    </div>
  </div>
</template>

<style scoped>
.mockup-container { perspective: 1200px; }
.admin-frame {
  --cf-bg: #0a0f1c;
  --cf-elev: #0e1424;
  --cf-input: #0a0f1c;
  --cf-border: #1c2333;
  --cf-text: #e2e8f0;
  --cf-muted: #64748b;
  --cf-help: #64748b;
  --cf-primary: #d4d4d4;
  --cf-active-bg: rgba(212, 212, 212, 0.15);
  --cf-active-text: #d4d4d4;
  background: var(--cf-bg);
  color: var(--cf-text);
  border: 1px solid var(--cf-border);
  border-radius: 0.625rem;
  overflow: hidden;
  font-size: 0.6875rem;
  font-family: ui-sans-serif, system-ui, sans-serif;
  width: 100%;
  max-width: 1080px;
  margin: 0 auto;
  box-shadow: 0 8px 24px -8px rgba(0, 0, 0, 0.3), 0 24px 48px -12px rgba(0, 0, 0, 0.2);
}

/* Topbar */
.af-topbar {
  display: flex; align-items: center; justify-content: space-between;
  padding: 0.5rem 0.875rem;
  border-bottom: 1px solid var(--cf-border);
  background: var(--cf-bg);
  height: 2.25rem;
}
.af-logo { display: flex; align-items: center; gap: 0.375rem; }
.af-logo-icon {
  display: inline-flex; align-items: center; justify-content: center;
  width: 1.125rem; height: 1.125rem;
  background: var(--cf-primary);
  border-radius: 0.25rem;
}
.af-logo-text { font-weight: 800; font-size: 0.75rem; letter-spacing: 0.05em; }
.af-logo-badge {
  font-size: 0.5rem; font-weight: 700; padding: 0.0625rem 0.25rem;
  background: var(--cf-primary); color: #1a1500; border-radius: 0.1875rem;
  letter-spacing: 0.05em;
}
.af-top-right { display: flex; align-items: center; gap: 0.625rem; }
.af-icon-btn { display: inline-flex; align-items: center; justify-content: center; width: 1.25rem; height: 1.25rem; color: var(--cf-muted); cursor: pointer; }
.af-user { display: flex; align-items: center; gap: 0.375rem; }
.af-avatar {
  display: inline-flex; align-items: center; justify-content: center;
  width: 1.25rem; height: 1.25rem;
  background: var(--cf-primary); color: #1a1500;
  border-radius: 50%; font-size: 0.625rem; font-weight: 700;
}
.af-avatar-sm { width: 1rem; height: 1rem; font-size: 0.5rem; }
.af-user-name { font-size: 0.6875rem; font-weight: 600; }

/* Body */
.af-body { display: grid; grid-template-columns: 9rem 1fr; min-height: 380px; }

/* Sidebar */
.af-sidebar {
  display: flex; flex-direction: column;
  padding: 0.5rem 0.375rem;
  background: var(--cf-bg);
  border-right: 1px solid var(--cf-border);
  gap: 0.0625rem;
  overflow: hidden;
}
.af-section-h {
  font-size: 0.5rem;
  font-weight: 700;
  color: var(--cf-muted);
  text-transform: uppercase;
  letter-spacing: 0.06em;
  padding: 0.5rem 0.375rem 0.25rem;
  margin-top: 0.25rem;
  border-top: 1px solid var(--cf-border);
}
.af-side-item {
  display: flex; align-items: center; gap: 0.4375rem;
  padding: 0.3125rem 0.4375rem;
  border-radius: 0.25rem;
  color: var(--cf-muted);
  cursor: pointer;
  transition: background 0.15s ease, color 0.15s ease;
}
.af-side-item:hover { background: rgba(255, 255, 255, 0.04); color: var(--cf-text); }
.af-side-active { background: var(--cf-active-bg); color: var(--cf-active-text); }
.af-side-icon { width: 0.75rem; height: 0.75rem; flex-shrink: 0; }
.af-side-bullet { width: 0.25rem; height: 0.25rem; border-radius: 50%; background: currentColor; opacity: 0.5; margin: 0 0.25rem; flex-shrink: 0; }
.af-side-label { font-size: 0.5625rem; font-weight: 500; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.af-side-spacer { flex: 1; min-height: 0.5rem; }
.af-side-user {
  display: flex; align-items: center; gap: 0.375rem;
  padding: 0.3125rem 0.4375rem;
  border-top: 1px solid var(--cf-border);
  margin-top: 0.25rem;
}
.af-side-bottom {
  display: flex; align-items: center; justify-content: center;
  padding: 0.25rem;
  color: var(--cf-muted);
}
.af-chev { width: 0.5rem; height: 0.5rem; margin-left: auto; opacity: 0.5; }

/* Content */
.af-content { padding: 0.875rem 1.25rem 1.5rem; min-width: 0; }
.af-crumbs { display: flex; align-items: center; gap: 0.375rem; padding-bottom: 0.5rem; border-bottom: 1px solid var(--cf-border); margin-bottom: 0.875rem; color: var(--cf-muted); font-size: 0.625rem; }
.af-crumb-sep { width: 0.625rem; height: 0.625rem; opacity: 0.5; }
.af-crumb { color: var(--cf-text); }
.af-crumb-active { color: var(--cf-active-text); font-weight: 500; }

@media (max-width: 700px) {
  .af-body { grid-template-columns: 2.5rem 1fr; }
  .af-side-label, .af-section-h { display: none; }
}
</style>
