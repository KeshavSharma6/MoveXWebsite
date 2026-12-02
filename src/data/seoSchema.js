import { faqs } from './faqs.js'
import { studioConfig } from './studioConfig.js'
import { SITE_URL } from './routesMeta.js'

export function buildOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'MoveXLabs',
    alternateName: ['movexlabs', 'MoveX Labs', 'MoveX', 'movex', 'Move X Labs'],
    url: SITE_URL,
    logo: `${SITE_URL}/logo.webp`,
    email: studioConfig.email,
    description:
      'Independent mobile app development studio and React Native studio designing, engineering, and shipping native iOS & Android apps and finishing stuck Cursor, Lovable, and Bolt AI prototypes in 4–8 weeks.',
    areaServed: 'Worldwide',
    knowsAbout: [
      'Mobile App Studio',
      'Mobile App Development Studio',
      'iOS App Development Studio',
      'Android App Development Studio',
      'Cross-Platform App Development',
      'React Native Development',
      'Expo EAS',
      'Vibe-Code AI Prototype Completion'
    ],
    sameAs: [
      studioConfig.xUrl,
      studioConfig.githubUrl,
      studioConfig.linkedinUrl
    ]
  }
}

export function buildWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'MoveXLabs',
    alternateName: ['movexlabs', 'MoveX Labs', 'MoveX', 'movex'],
    url: SITE_URL
  }
}

export function buildFaqPageSchema(items = faqs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a
      }
    }))
  }
}
