import { SEO_PAGES } from '../src/seo/pages'
import { faqPageJsonLd, renderSeoArticleHtml } from '../src/seo/seoArticleHtml'
import { SITE } from '../src/site'

export const HOST = SITE.canonicalHost.replace(/\/$/, '')

export const pages = SEO_PAGES.map((p) => ({
  path: p.path,
  locale: p.locale,
  title: p.title,
  description: p.description,
  h1: p.h1,
  paragraphs: p.paragraphs,
  howTo: p.howTo,
  faq: p.faq,
  featureBlocks: p.featureBlocks,
  tagGuide: p.tagGuide,
  tips: p.tips,
  privacyNote: p.privacyNote,
  guideLinks: p.guideLinks,
  guideSections: p.guideSections,
  tool: p.tool,
}))

export { renderSeoArticleHtml, faqPageJsonLd }