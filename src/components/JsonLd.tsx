import { FC } from 'react'
import { SeoPage } from '../seo/pages'

interface Props {
  page: SeoPage
}

/** FAQPage only in the SPA; WebApplication JSON-LD lives in index.html. */
export const JsonLd: FC<Props> = ({ page }) => {
  if (!page.faq.length) return null
  const data = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: page.faq.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
}