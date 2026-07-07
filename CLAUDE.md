# CLAUDE.md — Site White-Label (Home + Calculadora)

## O que é este projeto
Site comercial white-label de uma plataforma de chat, IA, CRM, automações e campanhas.
O dono deste clone é um PARCEIRO que revende a plataforma com a própria marca.
Seu papel mais provável: ajudar o parceiro a personalizar o site e publicá-lo.

## Se o parceiro pedir para "configurar com a minha marca"
Siga este roteiro (pergunte o que faltar antes de editar):

1. **Colete os dados**: nome da marca, slogan curto, domínio do site, WhatsApp
   comercial (número exibido + link wa.me), e-mail de contato, redes sociais
   (opcionais) e a cor primária da marca (hex), se ele quiser sair do grayscale.
2. **`app/app.config.ts`** — preencha o bloco `brand` com os dados coletados.
   É a única fonte de nome/contatos; nunca hardcode marca em componentes.
3. **Logo** — `app/components/layout/BrandLogo.vue` renderiza o nome como texto.
   Se o parceiro tiver arquivo de logo, salve em `public/images/` e troque o
   conteúdo do componente por `<img>` mantendo as alturas (h-7 sm:h-8) e as duas
   variantes (`dark` para fundo claro, `light` para fundo escuro).
4. **Cores da marca (opcional)** — tokens em `app/assets/css/tailwind.css`:
   - Preencha `--primary` (e o `.dark`/`.section-dark` correspondente) com a cor da marca.
   - REGRA DE CONTRASTE: cor clara (ex.: amarelo, lima) → `--primary-foreground`
     escuro e NUNCA use a cor pura como texto sobre branco — para texto/ícones
     use `--primary-ink` numa versão escurecida da cor (contraste ≥ 4.5:1).
     Cor escura → `--primary-foreground` branco e `--primary-ink` pode ser a própria cor.
   - Mesh dos heros: variáveis `--gradient-color-1..4` e fallbacks nos `<style>` de
     `app/pages/index.vue` e `app/pages/calculadora.vue` (+ o `bg-[#e5e5e5]` do wrapper).
     Use 4 variações claras da cor da marca, mantendo texto escuro legível por cima.
   - `theme-color` no `nuxt.config.ts`.
5. **Ícones** — peça ao parceiro `favicon.ico`, `apple-touch-icon.png` (180×180) e
   `og-image.png` (1200×630) e substitua em `public/`.
6. **`nuxt.config.ts`** — troque `SITE_URL` (marcado com `// TROQUE`), `site.name`,
   `title`, `description`, metas OG/Twitter e o bloco JSON-LD com os dados reais.
7. **Envs** — copie `.env.example` para `.env` e preencha com os dados da conta do
   parceiro no CRM (API key, funil, etapa, campos) e a senha da calculadora.
   O lead do formulário da home é criado via `server/api/lead.post.ts`.
8. **Verifique** — `pnpm generate` precisa passar sem erro; confira visualmente
   com `pnpm preview` (home e /calculadora) antes de dar a tarefa por encerrada.
9. **Deploy (Vercel)** — importe o repo na Vercel (Nuxt detectado automaticamente),
   cadastre as mesmas envs em Settings → Environment Variables e aponte o domínio.
   `vercel.json` já traz headers de segurança e cache.

## Páginas (somente duas)
- `/` — home com seções de produto e formulário de captação de leads
- `/calculadora` — calculadora de custos da plataforma, protegida por senha (via `/api/calc-auth`)

## Stack
- Nuxt 4 (SSG via `nuxt generate`)
- Tailwind CSS v4 (tokens em `app/assets/css/tailwind.css`)
- shadcn-vue (via shadcn-nuxt)
- motion-v (animações)
- whatamesh (mesh gradient dos heros)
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
- Paleta de fábrica: 100% grayscale — primary = grafite. Vermelho só para erro real;
  verde só como semântica de status/WhatsApp dentro de mockups.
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
- O produto CRM subjacente é acessado só via API (`server/api/lead.post.ts`,
  envs `NUXT_CUBO_CRM_*` — veja `.env.example`)
