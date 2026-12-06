import fs from 'node:fs'
import path from 'node:path'

const HOST = 'https://free-seo-generator.web-free.site'
const PUBLISHED = '2026-12-06'

const GUIDE_LINKS = [
  { href: '/how-to-write-a-meta-description', label: 'How to write a meta description' },
  { href: '/how-to-add-json-ld-schema-to-a-page', label: 'How to add JSON-LD schema to a page' },
  {
    href: '/how-to-write-a-meta-description-that-gets-clicks',
    label: 'How to write a meta description that gets clicks',
  },
  {
    href: '/how-to-add-open-graph-tags-for-social-sharing',
    label: 'How to add Open Graph tags for social sharing',
  },
]

const TEMPLATE_SOURCE = path.join('public', 'how-to-write-a-meta-description', 'index.html')
const moreToolsMatch = fs.readFileSync(TEMPLATE_SOURCE, 'utf8').match(
  /<div class="wf-mt-cat"><h3>Documents &amp; writing/,
)
if (!moreToolsMatch) throw new Error('Could not read more-tools grid from template')

const MORE_TOOLS_TAIL = fs
  .readFileSync(TEMPLATE_SOURCE, 'utf8')
  .slice(moreToolsMatch.index)
  .replace(/<\/ul><\/div>\s*<\/div>\s*<\/aside>[\s\S]*/, '</ul></div>')
  .replace(/^<div class="wf-mt-cat"><h3>Documents/, '<div class="wf-mt-cat"><h3>Documents')

function guidesGridHtml() {
  const items = GUIDE_LINKS.map((g) => `<li><a href="${g.href}">${g.label}</a></li>`).join('')
  return `<div class="wf-mt-cat wf-mt-guides"><h3>Guides on this site</h3><ul>${items}</ul></div>`
}

function footerAside() {
  return `<aside id="wf-more-tools" class="wf-more-tools" aria-labelledby="wf-mt-title">
  <style>
    .wf-more-tools{box-sizing:border-box;width:100%;margin:2.5rem 0 0;padding:1.5rem 1rem 5rem;border-top:1px solid rgba(0,0,0,.12);background:rgba(248,249,251,.97);color:#1a1a1a;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;font-size:15px;line-height:1.5}
    .wf-more-tools *{box-sizing:border-box}
    .wf-more-tools h2{margin:0 0 .35rem;font-size:1.15rem;font-weight:700}
    .wf-more-tools .wf-mt-lead{margin:0 0 1rem;color:#333}
    .wf-more-tools .wf-mt-lead a{color:#0b57d0}
    .wf-more-tools .wf-mt-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:1rem 1.25rem}
    .wf-more-tools h3{margin:0 0 .4rem;font-size:.8rem;text-transform:uppercase;letter-spacing:.04em;color:#444}
    .wf-more-tools ul{margin:0;padding:0;list-style:none}
    .wf-more-tools li{margin:0 0 .25rem}
    .wf-more-tools a{color:#0b57d0;text-decoration:underline}
    .wf-more-tools a:hover{text-decoration:none}
    @media (prefers-color-scheme:dark){
      .wf-more-tools{background:rgba(22,24,28,.96);color:#f2f2f2;border-top-color:rgba(255,255,255,.14)}
      .wf-more-tools .wf-mt-lead,.wf-more-tools h3{color:#c8c8c8}
      .wf-more-tools a{color:#8ab4f8}
    }
  </style>
  <h2 id="wf-mt-title">More free tools</h2>
  <p class="wf-mt-lead">These utilities run in your browser. Browse the full list on <a href="https://web-free.site/?ref=seo-generator">web-free.site</a>.</p>
  <div class="wf-mt-grid">
    ${guidesGridHtml()}
    ${MORE_TOOLS_TAIL}
  </div>
</aside>

  <!-- Cloudflare Web Analytics --><script defer src='https://static.cloudflareinsights.com/beacon.min.js' data-cf-beacon='{"token": "3e2f5f96ab32442ebb6e6f650615b58a"}'></script><!-- End Cloudflare Web Analytics -->
<script src="/wf-ads.js" defer></script>`
}

function escAttr(s) {
  return s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
}

function jsonLdScript(obj) {
  return `<script type="application/ld+json">${JSON.stringify(obj)}</script>`
}

function renderGuide(g) {
  const canonical = `${HOST}${g.path}`
  const howToLd = jsonLdScript({
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: g.h1,
    description: g.description,
    inLanguage: 'en',
    step: g.howToSteps.map((step, i) => ({
      '@type': 'HowToStep',
      position: i + 1,
      name: step.name,
      text: step.text,
    })),
  })
  const articleLd = jsonLdScript({
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: g.title,
    description: g.description,
    inLanguage: 'en',
    datePublished: PUBLISHED,
    dateModified: PUBLISHED,
    mainEntityOfPage: canonical,
    author: { '@type': 'Organization', name: 'web-free.site', url: 'https://web-free.site/' },
    publisher: { '@type': 'Organization', name: 'web-free.site', url: 'https://web-free.site/' },
    about: 'Free SEO Generator',
  })
  const faqLd = g.faq?.length
    ? jsonLdScript({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: g.faq.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      })
    : ''

  const stepsHtml = g.howToSteps
    .map((s) => `<li><strong>${s.name}.</strong> ${s.text}</li>`)
    .join('')

  const faqHtml = g.faq?.length
    ? `<h2>Frequently asked questions</h2>${g.faq.map((f) => `<h3>${f.q}</h3><p>${f.a}</p>`).join('')}`
    : ''

  const siblingLinks = GUIDE_LINKS.filter((l) => l.href !== g.path)
    .map((l) => `<a href="${l.href}">${l.label}</a>`)
    .join(', ')

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escAttr(g.title)}</title>
<meta name="description" content="${escAttr(g.description)}">
<link rel="canonical" href="${canonical}">
<meta property="og:type" content="article">
<meta property="og:title" content="${escAttr(g.title)}">
<meta property="og:description" content="${escAttr(g.description)}">
<meta property="og:url" content="${canonical}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${escAttr(g.title)}">
<meta name="twitter:description" content="${escAttr(g.description)}">
<meta name="robots" content="index,follow">
${howToLd}
${articleLd}
${faqLd}
<style>
  :root { color-scheme: light dark; }
  body.wf-guide{margin:0;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;line-height:1.6;background:#fff;color:#1a1a1a}
  .wf-guide-header,.wf-guide-main{max-width:46rem;margin:0 auto;padding:1rem 1.15rem}
  .wf-guide-header{display:flex;flex-wrap:wrap;gap:.75rem 1.25rem;align-items:baseline;border-bottom:1px solid #e3e3e3}
  .wf-guide-header a{color:inherit;text-decoration:none;font-weight:700}
  .wf-guide-header nav a{font-weight:500;text-decoration:underline;margin-right:.8rem}
  .wf-guide-main h1{margin:.4rem 0 1rem;font-size:1.85rem;line-height:1.25}
  .wf-guide-main h2{margin:1.6rem 0 .5rem;font-size:1.2rem}
  .wf-guide-main h3{margin:1.2rem 0 .4rem;font-size:1.05rem}
  .wf-guide-main p,.wf-guide-main li{margin:0 0 .75rem}
  .wf-guide-main ol{padding-left:1.25rem}
  .wf-guide-main pre{margin:0 0 1rem;padding:.75rem 1rem;background:#f4f4f4;border-radius:6px;overflow-x:auto;font-size:.9rem}
  .wf-guide-main a{color:#0b57d0}
  .wf-guide-main .wf-cta{margin:1.5rem 0}
  @media (prefers-color-scheme:dark){
    body.wf-guide{background:#111;color:#f3f3f3}
    .wf-guide-header{border-bottom-color:#333}
    .wf-guide-main a{color:#8ab4f8}
    .wf-guide-main pre{background:#1e1e1e}
  }
</style>
<script src="https://ref.web-free.site/r.js" defer></script>
<meta property="og:image" content="${HOST}/og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:image" content="${HOST}/og.png">
<!-- Google tag (gtag.js) --><script async src="https://www.googletagmanager.com/gtag/js?id=G-8DG5MK8YPM"></script><script>window.dataLayer = window.dataLayer || [];function gtag(){dataLayer.push(arguments);}gtag('js', new Date());gtag('config', 'G-8DG5MK8YPM');</script>
</head>
<body class="wf-guide">
  <header class="wf-guide-header">
    <a href="/">Free SEO Generator</a>
    <nav aria-label="Page">
      <a href="/">Open the tool</a>
      <a href="https://web-free.site/">All free tools</a>
    </nav>
  </header>
  <main class="wf-guide-main">
    <article>
      <h1>${g.h1}</h1>
      ${g.bodyHtml}
      <h2>Steps</h2>
      <ol>${stepsHtml}</ol>
      ${faqHtml}
      <p class="wf-cta">${g.ctaHtml}</p>
      <p>More guides: ${siblingLinks}. Return to the <a href="/">Free SEO Generator</a> home.</p>
    </article>
  </main>
  
<p class="web-free-legal-links"><a href="https://web-free.site/terms/">Terms</a> · <a href="https://web-free.site/privacy/">Privacy</a></p>
${footerAside()}
</body>
</html>
`
}

const guides = [
  {
    path: '/how-to-write-a-meta-description-that-gets-clicks',
    title: 'How to write a meta description that gets clicks',
    description:
      'Practical meta description length limits, before-and-after examples, and how to generate the HTML tag with a SERP preview in your browser.',
    h1: 'How to write a meta description that gets clicks',
    howToSteps: [
      {
        name: 'Aim for roughly 120–160 characters',
        text: 'Google often shows about two lines of description text on desktop, and less on mobile. Staying near 150 characters keeps your main promise visible before truncation. Use a character counter or SERP preview while you draft.',
      },
      {
        name: 'Describe one URL, not your whole brand',
        text: 'Match the specific page: product, article, or tool. Say what the visitor gets and who it helps. Avoid repeating the title word for word.',
      },
      {
        name: 'Lead with the outcome, then a credible detail',
        text: 'State the benefit first (save time, learn a skill, compare options). Add one concrete detail—format, price range, or “runs in your browser”—that sets expectations.',
      },
      {
        name: 'Preview, generate the tag, and publish',
        text: 'Paste title and description into Free SEO Generator’s meta tag tool, check the snippet preview, copy the meta name="description" tag, and place it in the page head with a unique value per URL.',
      },
    ],
    faq: [
      {
        q: 'Do meta descriptions affect rankings?',
        a: 'They are not a direct ranking factor in major search engines, but a clear snippet can raise click-through rate from results, which indirectly helps traffic.',
      },
      {
        q: 'What if Google rewrites my description?',
        a: 'Search engines may pull another sentence from your page when they think it fits the query better. Still provide a strong default description for every important URL.',
      },
      {
        q: 'Can I use the same description on many pages?',
        a: 'No. Duplicate descriptions make snippets look generic and waste space in results. Write a unique description for each indexable URL.',
      },
    ],
    bodyHtml: `<p>The meta description is the short summary that may appear under your title in search results. It does not replace good content on the page, but when it is specific and readable, more people choose your link instead of the one above or below it. This guide focuses on length limits, examples you can adapt, and turning your final sentence into the correct HTML tag.</p>
<p>If you are new to the basics, read <a href="/how-to-write-a-meta-description">how to write a meta description</a> first. Here we go deeper on click-oriented wording and character limits.</p>
<h2>Length limits that still work in practice</h2>
<p>There is no fixed pixel width published by Google for descriptions, but most SEO teams target about <strong>120–160 characters</strong> (sometimes up to ~155 on desktop). Shorter is fine if the sentence is complete; going far beyond 160 risks an ellipsis in the snippet. Mobile result cards often show fewer characters, so put the most important words near the start.</p>
<p>Your HTML limit is separate: the <code>content</code> attribute can hold more text, but only the portion that fits the result card will show. Write for the visible snippet, not the maximum storage size.</p>
<h2>Before-and-after examples</h2>
<p><strong>Weak (keyword list, vague):</strong> “SEO tools, meta tags, sitemap, schema, hreflang, free online generator best SEO 2026.”</p>
<p><strong>Stronger (outcome + detail, ~155 characters):</strong> “Build meta tags, robots.txt, sitemaps, and JSON-LD in your browser—no sign-up. Copy ready-to-paste HTML from Free SEO Generator.”</p>
<p><strong>Weak product page:</strong> “Buy shoes. Shoes for men. Shoes for women. Free shipping shoes.”</p>
<p><strong>Stronger:</strong> “Lightweight trail runners with wide toe box, sizes 6–13. Free returns within 30 days. See fit guide and in-stock colors.”</p>
<p><strong>Weak blog post:</strong> “This article explains meta descriptions.”</p>
<p><strong>Stronger:</strong> “Learn how to write meta descriptions that earn clicks: length targets, real examples, and how to preview your snippet before you publish.”</p>
<h2>Patterns that tend to earn clicks</h2>
<p>Use active voice and a single promise per page. Mention format or friction (“PDF checklist”, “no account”, “step-by-step”) when it is true. Do not misstate price, ratings, or availability—misleading snippets harm trust and can conflict with search quality systems. Pair a strong description with an accurate <code>&lt;title&gt;</code>; the two lines work together in the result.</p>
<h2>From draft text to HTML</h2>
<pre>&lt;meta name="description" content="Your finalized sentence here."&gt;</pre>
<p>Place the tag in the <code>&lt;head&gt;</code> of the document. One description per URL. For structured data about the same page, see <a href="/how-to-add-json-ld-schema-to-a-page">how to add JSON-LD schema to a page</a>.</p>`,
    ctaHtml:
      'Draft and preview your snippet with the <a href="/meta-tag-generator">meta tag generator</a> on <a href="/">Free SEO Generator</a>.',
  },
  {
    path: '/how-to-add-open-graph-tags-for-social-sharing',
    title: 'How to add Open Graph tags so links look good when shared',
    description:
      'Add Open Graph meta tags (og:title, og:image, og:description, og:url) so WhatsApp, Facebook, and LinkedIn show rich link previews when you share a URL.',
    h1: 'How to add Open Graph tags for social sharing',
    howToSteps: [
      {
        name: 'Add core Open Graph tags in the head',
        text: 'At minimum include og:title, og:description, og:url, og:type, and og:image with absolute HTTPS URLs. Each shared page should have its own values.',
      },
      {
        name: 'Use a large, crawlable preview image',
        text: 'Prefer 1200×630 px (or similar 1.91:1 ratio) JPG or PNG on a public URL. Very small or blocked images fall back to a plain text card.',
      },
      {
        name: 'Align with visible page content',
        text: 'og:title and og:description can match or slightly shorten the on-page title and intro. Do not promise something the landing page does not show.',
      },
      {
        name: 'Test and refresh caches',
        text: 'After publishing, open the URL in Facebook Sharing Debugger or LinkedIn Post Inspector, or paste the link in WhatsApp to yourself. Platforms cache previews; use their “scrape again” tools when you change tags.',
      },
    ],
    faq: [
      {
        q: 'Does WhatsApp use Open Graph tags?',
        a: 'Yes. WhatsApp, Facebook, iMessage link previews, Slack, and many other apps read Open Graph properties when building a link card.',
      },
      {
        q: 'Is og:title different from the HTML title?',
        a: 'It can be the same. Some sites use a shorter og:title for social cards while keeping a longer SEO title tag. Both should stay accurate.',
      },
      {
        q: 'Do I still need Twitter card tags?',
        a: 'Many platforms read Open Graph first. Twitter/X also supports twitter:card tags; pairing both gives consistent previews. Use our Twitter card generator if you target X specifically.',
      },
    ],
    bodyHtml: `<p>When someone pastes your URL into WhatsApp, Facebook, LinkedIn, or Slack, the app does not load your whole page—it fetches a handful of <strong>Open Graph</strong> (<code>og:*</code>) meta tags and builds a preview: title, short text, and image. Without them, shares look incomplete and fewer people click through.</p>
<p>Open Graph does not replace your normal title and meta description for search, but it controls social and chat previews. Free SEO Generator can output the tags from the same fields as the meta tag tool, or you can use the dedicated <a href="/open-graph-tag-generator">Open Graph tag generator</a>.</p>
<h2>Essential Open Graph properties</h2>
<p>Put these inside <code>&lt;head&gt;</code> on every page you expect people to share:</p>
<pre>&lt;meta property="og:title" content="Page title for the card"&gt;
&lt;meta property="og:description" content="One or two sentences that invite a click."&gt;
&lt;meta property="og:url" content="https://example.com/your-page"&gt;
&lt;meta property="og:type" content="website"&gt;
&lt;meta property="og:image" content="https://example.com/images/share-1200x630.jpg"&gt;</pre>
<p><strong>og:url</strong> should be the canonical share URL (HTTPS, no session IDs if you can avoid them). <strong>og:type</strong> is often <code>website</code> for home pages and <code>article</code> for posts. Add <code>og:image:width</code> and <code>og:image:height</code> when you know the dimensions; some crawlers use them to reserve space.</p>
<h2>How Facebook, LinkedIn, and WhatsApp use the same tags</h2>
<p>Meta’s crawlers (Facebook and WhatsApp) and LinkedIn’s bot all read Open Graph. They cache results aggressively. If you fix a typo in og:description, run the platform debugger to force a new scrape; otherwise friends may still see the old card for hours.</p>
<p>LinkedIn favors professional wording and clear images without excessive text baked in. WhatsApp previews are small on phones—short titles and high-contrast images read better. Facebook link posts show a large image when og:image is big enough; otherwise you get a small thumbnail.</p>
<h2>Image and text tips</h2>
<p>Use absolute image URLs on the same host or a CDN you control. Avoid redirects that require cookies. Keep important text out of the image center (cropping happens on different apps). For articles, set <code>og:type</code> to <code>article</code> and add <code>article:published_time</code> if your CMS supports it.</p>
<p>For search-oriented snippets and length limits, see <a href="/how-to-write-a-meta-description-that-gets-clicks">how to write a meta description that gets clicks</a>. For machine-readable page summaries in Google, add <a href="/how-to-add-json-ld-schema-to-a-page">JSON-LD schema</a> that matches visible content.</p>
<h2>Minimal checklist before you share</h2>
<ul><li>All og URLs use HTTPS and load without login.</li><li>og:image returns 200 and is at least about 600 px wide.</li><li>Title and description match what visitors see after the click.</li><li>Each important URL has unique tags—not a site-wide copy-paste.</li></ul>`,
    ctaHtml:
      'Generate Open Graph markup with the <a href="/open-graph-tag-generator">Open Graph tag generator</a> or the full <a href="/meta-tag-generator">meta tag generator</a> on <a href="/">Free SEO Generator</a>.',
  },
]

for (const g of guides) {
  const dir = path.join('public', g.path.replace(/^\//, ''))
  fs.mkdirSync(dir, { recursive: true })
  fs.writeFileSync(path.join(dir, 'index.html'), renderGuide(g))
  console.log('Wrote', g.path)
}

export { GUIDE_LINKS, guidesGridHtml }