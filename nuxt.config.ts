import tailwindcss from '@tailwindcss/vite'

// TROQUE pelo seu domínio (sem barra no final)
const SITE_URL = 'https://www.suamarca.com.br'
const OG_IMAGE = `${SITE_URL}/og-image.png`

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  runtimeConfig: {
    // Senha da /calculadora — configure via env NUXT_CALCULADORA_PASSWORD
    calculadoraPassword: '',
    // Integração com o CRM que recebe os leads do formulário.
    // Todos os valores se configuram via env NUXT_CUBO_CRM_* (veja .env.example).
    cuboCrm: {
      apiKey: '',
      apiUrl: '',
      pipeId: 0,
      stageId: 0,
      cfOrigem: 0,
      cfClientes: 0,
      cfNovosClientes: 0,
      cfUtmCampaign: 0,
      cfUtmMedium: 0,
      cfUtmSource: 0,
      cfUtmTerm: 0,
    },
  },

  routeRules: {
    '/': { prerender: true },
    '/calculadora': { prerender: true },
  },

  modules: [
    '@nuxt/eslint',
    '@nuxt/fonts',
    '@nuxt/image',
    '@nuxtjs/seo',
    '@vee-validate/nuxt',
    '@vueuse/nuxt',
    'shadcn-nuxt',
  ],

  shadcn: {
    prefix: '',
    componentDir: './app/components/ui',
  },

  components: [
    { path: '~/components/layout', pathPrefix: false },
    { path: '~/components/sections', pathPrefix: false },
    { path: '~/components/mockups', pathPrefix: false },
    { path: '~/components/seo', pathPrefix: false },
    { path: '~/components/effects', pathPrefix: false },
    { path: '~/components/ui', pathPrefix: false },
    { path: '~/components' },
  ],

  fonts: {
    families: [
      { name: 'Sora', provider: 'google', weights: [300, 400, 500, 600, 700, 800] },
    ],
    // font-display: swap é o padrão do @nuxt/fonts (fontless) em todo @font-face
    // gerado — verificado no CSS do build. A chave `defaults.display` não existe
    // nesta versão do módulo (só em fontes manuais com `src`).
    defaults: {
      fallbacks: {
        'sans-serif': ['Arial', 'Helvetica Neue'],
      },
    },
  },

  image: {
    quality: 80,
    format: ['webp', 'avif'],
  },

  site: {
    url: SITE_URL,
    name: 'Sua Marca',
    defaultLocale: 'pt-BR',
    indexable: true,
  },

  sitemap: {
    autoLastmod: true,
    discoverImages: false,
  },

  robots: {
    disallow: ['/api/'],
    sitemap: `${SITE_URL}/sitemap.xml`,
    groups: [
      { userAgent: ['GPTBot', 'ChatGPT-User', 'OAI-SearchBot', 'ClaudeBot', 'Claude-Web', 'anthropic-ai', 'PerplexityBot', 'Google-Extended', 'Applebot-Extended', 'CCBot'], allow: ['/'], disallow: ['/api/'] },
    ],
  },

  app: {
    head: {
      htmlAttrs: { lang: 'pt-BR' },
      // TROQUE 'Sua Marca' pelo nome da sua plataforma em todos os campos abaixo
      title: 'Sua Marca — Chat, IA, CRM, automações e campanhas',
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png', sizes: '180x180' },
      ],
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
        { name: 'description', content: 'Chat ao vivo, disparos em massa, automações comerciais e CRM numa única ferramenta.' },
        { property: 'og:site_name', content: 'Sua Marca' },
        { property: 'og:title', content: 'Sua Marca — Chat, IA, CRM, automações e campanhas' },
        { property: 'og:description', content: 'Chat ao vivo, disparos em massa, automações comerciais e CRM numa única ferramenta.' },
        { property: 'og:type', content: 'website' },
        { property: 'og:url', content: SITE_URL },
        { property: 'og:image', content: OG_IMAGE },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },
        { property: 'og:locale', content: 'pt_BR' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: 'Sua Marca — Chat, IA, CRM, automações e campanhas' },
        { name: 'twitter:description', content: 'Chat ao vivo, disparos em massa, automações comerciais e CRM numa única ferramenta.' },
        { name: 'twitter:image', content: OG_IMAGE },
        { name: 'theme-color', content: '#171717' },
        { name: 'author', content: 'Sua Marca' },
        { name: 'publisher', content: 'Sua Marca' },
      ],
      // JSON-LD mínimo (schema.org). Preencha com os dados reais da sua empresa:
      // name, logo, sameAs (redes sociais), contactPoint etc.
      // Referência: https://schema.org/Organization
      script: [
        {
          type: 'application/ld+json',
          innerHTML: JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'Organization',
                '@id': `${SITE_URL}/#organization`,
                name: 'Sua Marca',
                url: SITE_URL,
                inLanguage: 'pt-BR',
                areaServed: { '@type': 'Country', name: 'Brasil' },
              },
              {
                '@type': 'WebSite',
                '@id': `${SITE_URL}/#website`,
                url: SITE_URL,
                name: 'Sua Marca',
                inLanguage: 'pt-BR',
                publisher: { '@id': `${SITE_URL}/#organization` },
              },
            ],
          }),
        },
      ],
    },
  },

  css: ['~/assets/css/tailwind.css'],

  vite: {
    plugins: [tailwindcss()],
    optimizeDeps: {
      include: ['lenis'],
    },
  },

  nitro: {
    prerender: {
      routes: ['/'],
      crawlLinks: true,
      failOnError: false,
    },
  },
})
