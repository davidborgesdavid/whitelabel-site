# CLAUDE.md — Site White-Label (Home + Calculadora)

## Sobre
Site comercial white-label de uma plataforma de chat, IA, CRM, automações e campanhas.
Parceiros clonam este repositório e colocam a própria marca editando `app/app.config.ts`.

## Páginas (somente duas)
- `/` — home com seções de produto e formulário de captação de leads
- `/calculadora` — calculadora de receita protegida por senha (via `/api/calc-auth`)

## Marca
- Toda identidade (nome, tagline, URL, WhatsApp, e-mail, redes) vem de `app/app.config.ts` (`brand`).
- Placeholder padrão: "Sua Marca" / https://www.suamarca.com.br — o parceiro troca.
- Logo: componente `app/components/layout/BrandLogo.vue` (texto; pode virar imagem).
- Nunca hardcodar nomes de marca em componentes ou copy.
- O produto CRM subjacente é acessado só via API em `server/api/lead.post.ts`,
  configurado pelas envs `NUXT_CUBO_CRM_*` (veja `.env.example`).

## Stack
- Nuxt 4 (SSG via `nuxt generate`)
- Tailwind CSS v4 (tokens em `app/assets/css/tailwind.css`)
- shadcn-vue (via shadcn-nuxt)
- motion-v (animações)
- whatamesh (mesh gradient)
- lucide-vue-next (ícones)
- Deploy: Vercel

## Comandos
- `pnpm dev` — dev server
- `pnpm generate` — build estático
- `pnpm preview` — preview do build
- `pnpm lint` — lint
- `pnpm typecheck` — typecheck

## Design System
- Fonte: Sora (300–800) via @nuxt/fonts — ÚNICA fonte do projeto
- Paleta: 100% grayscale — primary = grafite (neutral-900). Sem cores decorativas;
  vermelho só para erro real; verde só como semântica de status dentro de mockups.
- Border radius: 0.625rem
- Light mode como base + seções dark via `class="dark"` ou `.section-dark`

## Regras
- SEO é CRÍTICO — HTML semântico, meta tags, schema.org, sitemap, performance
- Performance é CRÍTICA — target Lighthouse 95+, SSG, lazy loading, WebP
- Não usar `let` ou `else` (preferir `const` e early returns)
- Sem console.log em produção
- Componentizar cada seção da página em arquivo separado
- Mockups em `app/components/mockups/` — componentes Vue puros (CSS + template)
- Animações com motion-v, SUTIS e profissionais
- O formulário da home é o ponto central de conversão
