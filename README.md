# Site White-Label — Home + Calculadora

Site comercial pronto para você colocar a sua marca e começar a captar leads.
Duas páginas, ambas estáticas e otimizadas para SEO e performance:

- **`/`** — home com apresentação da plataforma (chat ao vivo, IA, CRM, automações e campanhas) e formulário de captação de leads integrado ao CRM.
- **`/calculadora`** — calculadora de custos da plataforma, protegida por senha, ferramenta de apoio à venda.

> **Atalho com Claude Code**: abra a pasta do projeto no [Claude Code](https://claude.com/claude-code)
> e peça: *"configure este site com a minha marca"*. Ele coleta seus dados (nome, logo,
> cores, contatos), aplica tudo e orienta o deploy — o roteiro completo está no `CLAUDE.md`.

## Stack

- [Nuxt 4](https://nuxt.com) com geração estática (`nuxt generate`)
- Tailwind CSS v4 + shadcn-vue
- motion-v (animações) e whatamesh (mesh gradient)
- Deploy recomendado: [Vercel](https://vercel.com)

## Começando

### 1. Clone e instale

```bash
git clone <url-do-seu-fork>
cd <pasta-do-projeto>
pnpm install
```

### 2. Coloque a sua marca

Edite **`app/app.config.ts`** — é o único arquivo obrigatório de personalização:

- `name` — nome público da sua plataforma
- `tagline` — slogan curto (rodapé e meta tags)
- `url` — domínio público do site
- `whatsappDisplay` / `whatsappLink` — WhatsApp comercial
- `email` — e-mail de contato
- `linkedin`, `instagram`, `youtube` — redes sociais (deixe `''` para ocultar)

### 3. Troque os ícones

Substitua em `public/`:

- `favicon.ico`
- `apple-touch-icon.png` (180×180)
- `og-image.png` (1200×630) — imagem de compartilhamento em redes sociais

### 4. Ajuste o domínio e as meta tags

Em **`nuxt.config.ts`**:

- Troque a constante `SITE_URL` pelo seu domínio (marcada com `// TROQUE`).
- Atualize `site.name`, `title`, `description` e demais metas com o nome da sua marca.
- Preencha o bloco JSON-LD (schema.org) com os dados reais da sua empresa.

### 5. Configure as variáveis de ambiente

Copie `.env.example` para `.env` e preencha com os dados da **sua conta no CRM**
(chave de API, IDs de funil, etapa e campos personalizados) e a senha da calculadora.
Todas as variáveis estão comentadas no próprio arquivo.

Na Vercel, cadastre as mesmas variáveis em *Settings → Environment Variables*.

### 6. Rode localmente

```bash
pnpm dev        # dev server em http://localhost:3000
pnpm generate   # build estático de produção
pnpm preview    # preview do build
pnpm lint       # lint
pnpm typecheck  # checagem de tipos
```

### 7. Deploy na Vercel

1. Importe o repositório na Vercel (o framework Nuxt é detectado automaticamente).
2. Cadastre as variáveis de ambiente do passo 5.
3. Aponte o seu domínio para o projeto.

O arquivo `vercel.json` já inclui headers de segurança e cache para assets estáticos.

## Personalização de cores

Os tokens de cor ficam em **`app/assets/css/tailwind.css`** (variáveis CSS no padrão
shadcn). Por padrão a paleta é **100% grayscale** (primary = grafite), pensada para
funcionar com qualquer marca. Para adotar a cor da sua marca, ajuste os tokens
`--primary`, `--primary-foreground` e relacionados — o restante do site acompanha.
O mesh gradient dos heros (variáveis `--gradient-color-1..4` em `app/pages/index.vue`
e `app/pages/calculadora.vue`) também aceita as variações da sua cor. Atenção ao
contraste: se a sua cor for clara, use texto escuro sobre ela e nunca a cor pura
como texto sobre fundo branco (regras detalhadas no `CLAUDE.md`).

## Logo

O logo é o componente **`app/components/layout/BrandLogo.vue`** — por padrão renderiza
o nome da marca (definido em `app.config.ts`) como texto estilizado. Se preferir uma
imagem, edite o componente e troque o texto por um `<img>` apontando para o seu
arquivo em `public/`.

## Estrutura relevante

```
app/
  app.config.ts          → dados da sua marca (edite aqui)
  assets/css/tailwind.css → tokens de cor e design system
  components/            → seções da home, mockups e UI
  pages/                 → index.vue e calculadora.vue
server/api/
  lead.post.ts           → cria o lead no CRM (usa as envs NUXT_CUBO_CRM_*)
  calc-auth.post.ts      → valida a senha da calculadora
```
