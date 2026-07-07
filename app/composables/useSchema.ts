import { useAppConfig, useHead } from '#imports'

type Faq = { question: string; answer: string }
type Breadcrumb = { name: string; url: string }
type FeatureItem = { name: string; description?: string; url?: string }

const inject = (jsonLd: Record<string, unknown> | Record<string, unknown>[]) => {
  useHead({
    script: [
      {
        type: 'application/ld+json',
        innerHTML: JSON.stringify(jsonLd),
      },
    ],
  })
}

export const useSchema = () => {
  const { brand } = useAppConfig()
  const SITE = (brand.url ?? '').replace(/\/$/, '')
  const ORG = {
    '@type': 'Organization',
    '@id': `${SITE}/#organization`,
    name: brand.name,
    url: SITE,
    logo: `${SITE}/logo.png`,
  }

  const absUrl = (path: string) => (path.startsWith('http') ? path : `${SITE}${path.startsWith('/') ? path : `/${path}`}`)

  const breadcrumb = (items: Breadcrumb[]) => {
    inject({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: items.map((item, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: item.name,
        item: absUrl(item.url),
      })),
    })
  }

  const faq = (items: Faq[]) => {
    inject({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: items.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer },
      })),
    })
  }

  const softwareApplication = (params: {
    name: string
    description: string
    url: string
    featureList?: string[]
    screenshot?: string
  }) => {
    inject({
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: params.name,
      description: params.description,
      url: absUrl(params.url),
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      ...(params.featureList && { featureList: params.featureList }),
      ...(params.screenshot && { screenshot: absUrl(params.screenshot) }),
      offers: {
        '@type': 'Offer',
        price: '237.00',
        priceCurrency: 'BRL',
        availability: 'https://schema.org/InStock',
      },
      provider: ORG,
    })
  }

  const service = (params: {
    name: string
    description: string
    url: string
    audience?: string
    serviceType?: string
  }) => {
    const data: Record<string, unknown> = {
      '@context': 'https://schema.org',
      '@type': 'Service',
      '@id': `${absUrl(params.url)}#service`,
      name: params.name,
      description: params.description,
      url: absUrl(params.url),
      serviceType: params.serviceType ?? 'Software as a Service',
      areaServed: { '@type': 'Country', name: 'Brasil' },
      provider: ORG,
    }
    if (params.audience) {
      data.audience = { '@type': 'Audience', audienceType: params.audience }
    }
    inject(data)
  }

  const collectionPage = (params: {
    name: string
    description: string
    url: string
    items: FeatureItem[]
  }) => {
    inject({
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: params.name,
      description: params.description,
      url: absUrl(params.url),
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: params.items.map((it, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: it.name,
          ...(it.description && { description: it.description }),
          ...(it.url && { url: absUrl(it.url) }),
        })),
      },
    })
  }

  const article = (params: {
    headline: string
    description: string
    url: string
    image?: string
    datePublished: string
    dateModified?: string
    authorName?: string
  }) => {
    inject({
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: params.headline,
      description: params.description,
      url: absUrl(params.url),
      ...(params.image && { image: absUrl(params.image) }),
      datePublished: params.datePublished,
      dateModified: params.dateModified ?? params.datePublished,
      author: params.authorName
        ? { '@type': 'Person', name: params.authorName }
        : ORG,
      publisher: ORG,
    })
  }

  const definedTerm = (params: {
    name: string
    description: string
    url: string
    inDefinedTermSet?: string
    termCode?: string
  }) => {
    inject({
      '@context': 'https://schema.org',
      '@type': 'DefinedTerm',
      '@id': absUrl(params.url),
      name: params.name,
      description: params.description,
      url: absUrl(params.url),
      ...(params.termCode && { termCode: params.termCode }),
      ...(params.inDefinedTermSet && {
        inDefinedTermSet: {
          '@type': 'DefinedTermSet',
          name: `Glossário ${brand.name}`,
          url: absUrl(params.inDefinedTermSet),
        },
      }),
    })
  }

  return { breadcrumb, faq, softwareApplication, service, collectionPage, article, definedTerm }
}
