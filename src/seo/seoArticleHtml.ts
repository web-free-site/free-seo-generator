import type { SeoPage } from './pages'

function esc(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

/** Static HTML mirror of SeoContent for build-time prerender (no React). */
export function renderSeoArticleHtml(page: SeoPage): string {
  const parts: string[] = []

  for (const p of page.paragraphs) {
    parts.push(`<p>${p}</p>`)
  }

  if (page.featureBlocks?.length) {
    parts.push('<h2>What you can generate</h2><ul>')
    for (const f of page.featureBlocks) {
      parts.push(`<li><strong>${esc(f.title)}</strong> — ${f.text}</li>`)
    }
    parts.push('</ul>')
  }

  if (page.howTo.length) {
    parts.push('<h2>How to use Free SEO Generator</h2><ol>')
    for (const step of page.howTo) {
      parts.push(`<li>${step}</li>`)
    }
    parts.push('</ol>')
  }

  if (page.tagGuide?.length) {
    parts.push('<h2>What each tag and file is for</h2>')
    for (const block of page.tagGuide) {
      parts.push(`<h3>${esc(block.title)}</h3><p>${block.text}</p>`)
    }
  }

  if (page.tips?.length) {
    parts.push('<h2>SEO tips and best practices</h2><ul>')
    for (const tip of page.tips) {
      parts.push(`<li>${tip}</li>`)
    }
    parts.push('</ul>')
  }

  if (page.privacyNote) {
    parts.push(`<h2>Privacy and how your data is handled</h2><p>${page.privacyNote}</p>`)
  }

  if (page.guideLinks?.length) {
    parts.push('<h2>Guides and more free tools</h2><ul>')
    for (const link of page.guideLinks) {
      const href = esc(link.href)
      const label = esc(link.label)
      parts.push(`<li><a href="${href}">${label}</a>${link.note ? ` — ${link.note}` : ''}</li>`)
    }
    parts.push('</ul>')
  }

  if (page.guideSections?.length) {
    for (const section of page.guideSections) {
      parts.push(`<h2>${esc(section.heading)}</h2>`)
      for (const p of section.paragraphs ?? []) {
        parts.push(`<p>${p}</p>`)
      }
      if (section.list?.length) {
        parts.push('<ul>')
        for (const item of section.list) {
          parts.push(`<li><strong>${esc(item.title)}</strong> — ${item.text}</li>`)
        }
        parts.push('</ul>')
      }
    }
  }

  if (page.faq.length) {
    parts.push('<h2>Frequently asked questions</h2><dl class="faq">')
    for (const f of page.faq) {
      parts.push(`<div><dt>${esc(f.q)}</dt><dd>${f.a}</dd></div>`)
    }
    parts.push('</dl>')
  }

  return parts.join('')
}

export function faqPageJsonLd(page: SeoPage): string | null {
  if (!page.faq.length) return null
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: page.faq.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  })
}