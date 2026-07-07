<script setup lang="ts">
import {
  Filter, Headphones, Users, Kanban, Tag, Package, Hand, MessageSquare, BarChart3,
  Settings, Radio, Network, Zap, Briefcase, LayoutGrid, Calendar, Shield, HelpCircle,
  LogOut, Home, ChevronRight, Sun, Moon, Box,
} from 'lucide-vue-next'

type IconName =
  | 'Filter' | 'Headphones' | 'Users' | 'Kanban' | 'Tag' | 'Package' | 'Hand'
  | 'MessageSquare' | 'BarChart3' | 'Settings' | 'Radio' | 'Network' | 'Zap'
  | 'Briefcase' | 'LayoutGrid' | 'Calendar' | 'Shield' | 'HelpCircle'

const { brand } = useAppConfig()

interface Crumb { label: string, active?: boolean }

withDefaults(defineProps<{
  theme?: 'dark' | 'light'
  activeIcon?: IconName
  crumbs?: Crumb[]
}>(), {
  theme: 'dark',
  activeIcon: 'Filter',
  crumbs: () => [],
})

const sidebarItems: { name: IconName, icon: any }[] = [
  { name: 'Filter', icon: Filter },
  { name: 'Headphones', icon: Headphones },
  { name: 'Users', icon: Users },
  { name: 'Kanban', icon: Kanban },
  { name: 'Tag', icon: Tag },
  { name: 'Package', icon: Package },
  { name: 'Hand', icon: Hand },
  { name: 'MessageSquare', icon: MessageSquare },
  { name: 'BarChart3', icon: BarChart3 },
  { name: 'Settings', icon: Settings },
  { name: 'Radio', icon: Radio },
  { name: 'Network', icon: Network },
  { name: 'Zap', icon: Zap },
  { name: 'Briefcase', icon: Briefcase },
  { name: 'LayoutGrid', icon: LayoutGrid },
  { name: 'Calendar', icon: Calendar },
  { name: 'Shield', icon: Shield },
  { name: 'HelpCircle', icon: HelpCircle },
]
</script>

<template>
  <div class="mockup-container">
    <div :class="['crm-frame', `crm-${theme}`]">
      <!-- Topbar -->
      <header class="cf-topbar">
        <div class="cf-logo">
          <span class="cf-logo-icon"><Box class="h-3 w-3 text-white" /></span>
          <span class="cf-logo-text">{{ brand.name.toUpperCase() }}</span>
        </div>
        <div class="cf-top-right">
          <span class="cf-icon-btn">
            <Sun v-if="theme === 'dark'" class="h-3 w-3" />
            <Moon v-else class="h-3 w-3" />
          </span>
          <div class="cf-user">
            <span class="cf-avatar">Y</span>
            <span class="cf-user-name">{{ brand.name }}</span>
          </div>
        </div>
      </header>

      <div class="cf-body">
        <aside class="cf-sidebar">
          <div
            v-for="item in sidebarItems"
            :key="item.name"
            :class="['cf-side-item', activeIcon === item.name && 'cf-side-active']"
          >
            <component :is="item.icon" class="h-3 w-3" />
          </div>
          <div class="cf-side-spacer" />
          <div class="cf-side-item cf-side-bottom"><LogOut class="h-3 w-3" /></div>
        </aside>

        <main class="cf-content">
          <nav v-if="crumbs.length" class="cf-crumbs">
            <Home class="h-2.5 w-2.5" />
            <template v-for="(c, i) in crumbs" :key="i">
              <ChevronRight class="cf-crumb-sep" />
              <span :class="[c.active ? 'cf-crumb-active' : 'cf-crumb']">{{ c.label }}</span>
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
.crm-frame {
  border-radius: 0.625rem;
  overflow: hidden;
  font-size: 0.6875rem;
  font-family: ui-sans-serif, system-ui, sans-serif;
  width: 100%;
  max-width: 1080px;
  margin: 0 auto;
  box-shadow: 0 8px 24px -8px rgba(0, 0, 0, 0.3), 0 24px 48px -12px rgba(0, 0, 0, 0.2);
}
.crm-dark {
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
}
.crm-light {
  --cf-bg: #f8fafc;
  --cf-elev: #ffffff;
  --cf-input: #ffffff;
  --cf-border: #e2e8f0;
  --cf-text: #0f172a;
  --cf-muted: #64748b;
  --cf-help: #94a3b8;
  --cf-primary: #a3a3a3;
  --cf-active-bg: rgba(163, 163, 163, 0.12);
  --cf-active-text: #525252;
  background: var(--cf-bg);
  color: var(--cf-text);
  border: 1px solid var(--cf-border);
}

/* Topbar */
.cf-topbar {
  display: flex; align-items: center; justify-content: space-between;
  padding: 0.5rem 0.875rem;
  border-bottom: 1px solid var(--cf-border);
  background: var(--cf-bg);
  height: 2.25rem;
}
.cf-logo { display: flex; align-items: center; gap: 0.375rem; }
.cf-logo-icon {
  display: inline-flex; align-items: center; justify-content: center;
  width: 1.125rem; height: 1.125rem;
  background: var(--cf-primary);
  border-radius: 0.25rem;
}
.cf-logo-text { font-weight: 800; font-size: 0.75rem; letter-spacing: 0.05em; }
.cf-logo-badge {
  font-size: 0.5rem; font-weight: 700; padding: 0.0625rem 0.25rem;
  background: var(--cf-primary); color: #1a1500; border-radius: 0.1875rem;
  letter-spacing: 0.05em;
}
.cf-top-right { display: flex; align-items: center; gap: 0.625rem; }
.cf-icon-btn {
  display: inline-flex; align-items: center; justify-content: center;
  width: 1.25rem; height: 1.25rem; color: var(--cf-muted); cursor: pointer;
}
.cf-user { display: flex; align-items: center; gap: 0.375rem; }
.cf-avatar {
  display: inline-flex; align-items: center; justify-content: center;
  width: 1.25rem; height: 1.25rem;
  background: var(--cf-primary); color: #1a1500;
  border-radius: 50%; font-size: 0.625rem; font-weight: 700;
}
.cf-user-name { font-size: 0.6875rem; font-weight: 600; }

/* Body */
.cf-body { display: grid; grid-template-columns: 2.25rem 1fr; min-height: 380px; }

/* Sidebar */
.cf-sidebar {
  display: flex; flex-direction: column; align-items: center;
  padding: 0.5rem 0;
  background: var(--cf-bg);
  border-right: 1px solid var(--cf-border);
  gap: 0.125rem;
}
.cf-side-item {
  display: flex; align-items: center; justify-content: center;
  width: 1.625rem; height: 1.625rem;
  border-radius: 0.375rem;
  color: var(--cf-muted);
  cursor: pointer;
  transition: background 0.15s ease, color 0.15s ease;
}
.cf-side-item:hover { background: rgba(127, 127, 127, 0.08); color: var(--cf-text); }
.cf-side-active { background: var(--cf-active-bg); color: var(--cf-active-text); }
.cf-side-spacer { flex: 1; }
.cf-side-bottom { margin-bottom: 0.25rem; }

/* Content */
.cf-content { padding: 0.875rem 1.25rem 1.5rem; min-width: 0; }
.cf-crumbs { display: flex; align-items: center; gap: 0.375rem; padding-bottom: 0.5rem; border-bottom: 1px solid var(--cf-border); margin-bottom: 0.875rem; color: var(--cf-muted); font-size: 0.625rem; }
.cf-crumb-sep { width: 0.625rem; height: 0.625rem; opacity: 0.5; }
.cf-crumb { color: var(--cf-text); }
.cf-crumb-active { color: var(--cf-active-text); font-weight: 500; }
</style>
