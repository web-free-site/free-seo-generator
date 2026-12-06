import { SITE } from '../site'

export interface SeoFeatureBlock {
  title: string
  text: string
}

export interface SeoTagGuide {
  title: string
  text: string
}

export interface SeoGuideLink {
  href: string
  label: string
  note?: string
}

export interface SeoGuideSection {
  heading: string
  paragraphs?: string[]
  list?: SeoFeatureBlock[]
}

export interface SeoPage {
  path: string
  locale: 'en' | 'fr'
  title: string
  description: string
  h1: string
  keywords: string
  paragraphs: string[]
  howTo: string[]
  faq: { q: string; a: string }[]
  featureBlocks?: SeoFeatureBlock[]
  tagGuide?: SeoTagGuide[]
  tips?: string[]
  privacyNote?: string
  guideLinks?: SeoGuideLink[]
  guideSections?: SeoGuideSection[]
  tool?: 'hub' | 'meta' | 'robots' | 'sitemap' | 'schema' | 'hreflang' | 'og' | 'twitter'
}

const sharedFaq = [
  {
    q: 'Is Free SEO Generator really free?',
    a: 'Yes. There is no account and no paid API. Generators run entirely in your browser.',
  },
  {
    q: 'Do you store my URLs or meta tags?',
    a: 'No. Data stays on your device unless you copy or download the output yourself.',
  },
]

export const SEO_PAGES: SeoPage[] = [
  {
    path: '/',
    locale: 'en',
    title: 'Free SEO Generator — Meta Tags, Open Graph & JSON-LD Schema Online',
    description:
      'All-in-one free SEO tag generator: meta tags with SERP preview, robots.txt, XML sitemap from a URL list, JSON-LD schema, and hreflang tags. Client-side, no sign-up.',
    h1: 'Free SEO Generator — Meta Tags, Open Graph & JSON-LD Schema Online',
    keywords: 'free seo generator, meta tag generator, robots.txt generator, xml sitemap, json-ld, hreflang',
    paragraphs: [
      'Free SEO Generator is a free, browser-based toolkit for the technical SEO markup you add when you ship or update a site. Instead of juggling separate tabs and templates, you get focused generators for meta tags, crawler rules, sitemaps, structured data, and multilingual alternates — all on one site with no sign-up.',
      'The tools are built for developers, site owners, and marketers who want copy-ready output fast. Each generator runs entirely in your browser: your page titles, URLs, FAQ text, and business details stay on your device while you work. There is no paid API and no account wall.',
      'You can open a dedicated page for the task you need (meta tags with a live SERP preview, robots.txt with AI crawler presets, XML sitemap from a URL list, Schema.org JSON-LD, or hreflang link tags) or start from this hub and jump to the right tool from the cards above.',
    ],
    featureBlocks: [
      {
        title: 'Meta tag generator with SERP preview',
        text: 'Create the HTML for title, meta description, canonical URL, robots, keywords, Open Graph, and Twitter/X card tags. A live preview shows how your title and description may look in Google-style results. Character counters help you stay near common length guidelines.',
      },
      {
        title: 'Robots.txt generator',
        text: 'Build a robots.txt file with presets for AI training crawlers, per–user-agent allow/disallow rules, optional disallow paths, and Sitemap: lines that point search engines to your XML sitemap.',
      },
      {
        title: 'XML sitemap generator',
        text: 'Paste one HTTPS URL per line for a single hostname and download a valid sitemap.xml. The tool checks host consistency, escapes XML safely, and supports optional changefreq and priority values within the usual sitemap size limits.',
      },
      {
        title: 'JSON-LD schema generator',
        text: 'Produce Schema.org JSON-LD inside a ready-to-paste script tag. Form fields change by type: LocalBusiness, Organization, WebSite, Article, and FAQPage (question and answer rows).',
      },
      {
        title: 'Hreflang generator',
        text: 'Generate link rel="alternate" hreflang tags for each language or region version of a page, including x-default for visitors who do not match a targeted locale.',
      },
      {
        title: 'Open Graph and Twitter card pages',
        text: 'Dedicated routes filter the same meta engine to Open Graph-only or Twitter-only tags when you only need social preview markup.',
      },
    ],
    howTo: [
      'From the home page, pick a tool card or use the top navigation to open the generator you need (meta tags, robots.txt, XML sitemap, JSON-LD, or hreflang).',
      'Enter accurate details that match your real page or site — title, description, canonical URL, business address, FAQ pairs, or your URL list. The SERP preview updates as you type on the meta tag tool.',
      'Review validation messages where shown (for example sitemap host rules or required schema fields) and adjust inputs until the output looks correct.',
      'Copy the generated HTML, robots.txt, sitemap.xml, JSON-LD script, or hreflang link block using the copy button, or download files where a download action is available.',
      'Paste the markup into your template, CMS custom head field, or site root file, then publish and verify in your platform’s sharing debugger or structured-data testing tool when you can.',
    ],
    tagGuide: [
      {
        title: 'Title and meta description',
        text: 'The title element and meta name="description" help search engines understand the topic of a page and may influence the blue link and snippet shown in results. They should match visible content and each URL should have unique values.',
      },
      {
        title: 'Canonical URL',
        text: 'link rel="canonical" (or the canonical meta pattern your stack uses) tells search engines which URL is the preferred version when duplicates exist, such as tracking parameters or HTTP versus HTTPS variants.',
      },
      {
        title: 'Open Graph and Twitter/X cards',
        text: 'Open Graph (og:*) and Twitter card (twitter:*) meta tags control how a URL appears when shared on social platforms and chat apps — headline, summary, and preview image independent of the search snippet.',
      },
      {
        title: 'robots.txt',
        text: 'A plain-text file at the site root gives polite crawlers hints about which paths they may fetch. It is not a security boundary, but it is the standard place to disallow staging areas and to advertise your sitemap location.',
      },
      {
        title: 'XML sitemap',
        text: 'An XML sitemap lists URLs you want discovered and can include optional metadata. Search engines may still crawl pages not listed, but a sitemap speeds up discovery for large or newly launched sites.',
      },
      {
        title: 'JSON-LD structured data',
        text: 'JSON-LD describes entities on the page (an article, business, website, or FAQ) in a script tag. Use types and text that reflect what visitors actually see; FAQPage markup should mirror on-page questions and answers.',
      },
      {
        title: 'Hreflang alternates',
        text: 'Hreflang link tags map equivalent pages across languages or regions so search engines can show the right URL to the right audience. Each localized URL should reference the others reciprocally, with x-default as a fallback when needed.',
      },
    ],
    tips: [
      'Write titles and descriptions for people first; avoid stuffing keywords that do not appear on the page.',
      'Keep one primary canonical URL per piece of content and align it with your HTTPS production domain.',
      'Use Open Graph images around 1200×630 pixels when possible for sharp large previews on social networks.',
      'Reference your XML sitemap inside robots.txt with a Sitemap: directive on the same hostname.',
      'Add FAQPage JSON-LD only when the same questions and answers are visible in the HTML — mismatches can confuse quality checks.',
      'For multilingual sites, combine hreflang tags in the HTML head with consistent URL pairs across every localized version.',
      'Re-check output after CMS or theme updates, because plugins sometimes strip or duplicate head tags.',
    ],
    privacyNote:
      'Generators on Free SEO Generator execute locally in your web browser. The text you type and the URLs you paste are used to build output on your device; they are not sent to our servers for processing or storage. If you copy or download a file, that action stays under your control. Like many free sites, this page may load analytics and advertising scripts that follow their own privacy policies; see our Privacy page for details.',
    guideLinks: [
      {
        href: '/how-to-write-a-meta-description',
        label: 'How to write a meta description',
        note: 'Step-by-step guidance for snippets that match your page.',
      },
      {
        href: '/how-to-write-a-meta-description-that-gets-clicks',
        label: 'How to write a meta description that gets clicks',
        note: 'Length limits, examples, and SERP preview tips.',
      },
      {
        href: '/how-to-add-open-graph-tags-for-social-sharing',
        label: 'How to add Open Graph tags for social sharing',
        note: 'Rich previews for WhatsApp, Facebook, and LinkedIn.',
      },
      {
        href: '/how-to-add-json-ld-schema-to-a-page',
        label: 'How to add JSON-LD schema to a page',
        note: 'Paste structured data safely and keep it aligned with visible content.',
      },
      {
        href: 'https://web-free.site/',
        label: 'web-free.site',
        note: 'Browse more free browser-based utilities from the same network.',
      },
    ],
    faq: [
      {
        q: 'Is Free SEO Generator really free?',
        a: 'Yes. There is no subscription, no credit card, and no sign-up. All generators run in your browser at no charge.',
      },
      {
        q: 'Do you store my URLs, meta tags, or business details?',
        a: 'No. Input stays on your device while the tool runs. We do not receive your page content to build the output unless you choose to share it elsewhere yourself.',
      },
      {
        q: 'What files and tags can I create with this site?',
        a: 'You can generate HTML meta tags (including Open Graph and Twitter cards), a robots.txt file, an XML sitemap from a URL list, JSON-LD for several Schema.org types, and hreflang alternate link tags.',
      },
      {
        q: 'Does the tool need an internet connection after the page loads?',
        a: 'The generators themselves work client-side once the app is loaded. You need a connection to open the site and any third-party scripts on the page, but your SEO data is not uploaded for conversion.',
      },
      {
        q: 'How do I add the generated meta tags or JSON-LD to my website?',
        a: 'Paste meta and link tags into the head section of your HTML template or CMS “custom head” field. Paste JSON-LD as a script tag of type application/ld+json, usually in the head or before the closing body tag. Our on-site guides walk through meta descriptions and JSON-LD in more detail.',
      },
    ],
    tool: 'hub',
  },
  {
    path: '/meta-tag-generator',
    locale: 'en',
    title: 'Free Meta Tag Generator — SERP & Open Graph preview',
    description:
      'Generate HTML meta tags, Open Graph, and Twitter cards with a live Google SERP preview. Free, browser-based, no sign-up.',
    h1: 'Meta tag generator with SERP preview',
    keywords: 'meta tag generator, serp preview, open graph generator, twitter card tags',
    paragraphs: [
      'Build a complete head tag block: title, description, canonical, robots, Open Graph, and Twitter/X cards. The SERP preview shows how your snippet may look in Google results.',
      'Output is adapted from the MIT MetaCraft generator engine, formatted for pasting into static HTML, WordPress, or any CMS custom head field.',
      'Character counters highlight when titles or descriptions exceed common SEO length guidelines.',
    ],
    howTo: [
      'Enter your page title, meta description, and canonical URL.',
      'Add an OG image URL and Twitter handle if you use social cards.',
      'Copy the HTML output into your page <head> section.',
    ],
    faq: [
      ...sharedFaq,
      { q: 'What is a good meta title length?', a: 'Aim for about 50–60 visible characters; longer titles may truncate in search results.' },
    ],
    tool: 'meta',
  },
  {
    path: '/robots-txt-generator',
    locale: 'en',
    title: 'Free robots.txt Generator — AI crawlers & sitemap line',
    description:
      'Create robots.txt with AI crawler presets, custom disallow paths, and Sitemap directives. Based on OpenRobots (MIT).',
    h1: 'Robots.txt generator',
    keywords: 'robots.txt generator, block gptbot, ai crawler robots',
    paragraphs: [
      'robots.txt tells crawlers what they may fetch. This generator uses OpenRobots presets to block or allow known AI agents, plus standard rules for your whole site.',
      'Add one or more Sitemap: URLs so search engines discover your XML sitemap quickly.',
      'Review the file before upload — robots.txt is authoritative for polite crawlers that respect it.',
    ],
    howTo: [
      'Choose a preset (allow all, block training bots, etc.) or toggle individual AI user-agents.',
      'Optionally list extra Disallow paths and your sitemap URL.',
      'Download robots.txt and place it at your site root.',
    ],
    faq: [
      ...sharedFaq,
      { q: 'Does robots.txt block bad bots?', a: 'Only well-behaved bots honor robots.txt. Combine with server rules for sensitive areas.' },
    ],
    tool: 'robots',
  },
  {
    path: '/xml-sitemap-generator',
    locale: 'en',
    title: 'Free XML Sitemap Generator — URL list to sitemap.xml',
    description:
      'Paste a list of page URLs and download a valid XML sitemap. Same-host URLs only. MIT browser-sitemap-generator logic.',
    h1: 'XML sitemap generator from URL list',
    keywords: 'xml sitemap generator, sitemap.xml creator, free sitemap tool',
    paragraphs: [
      'Search engines use XML sitemaps to discover URLs. Paste one absolute HTTPS URL per line; the tool validates host consistency and escapes XML entities.',
      'Optional changefreq and priority fields help you match your CMS defaults. Up to 50,000 URLs per file (sitemap protocol limit).',
      'Reference your sitemap in robots.txt with a Sitemap: directive.',
    ],
    howTo: [
      'Paste full URLs (one per line) for a single hostname.',
      'Set changefreq or priority if needed.',
      'Download sitemap.xml and upload to your site root.',
    ],
    faq: [
      ...sharedFaq,
      { q: 'Can I mix multiple domains?', a: 'Each sitemap file should list URLs on one hostname. Create separate files per domain.' },
    ],
    tool: 'sitemap',
  },
  {
    path: '/schema-json-ld-generator',
    locale: 'en',
    title: 'Free JSON-LD Schema Generator — LocalBusiness, Article, FAQ',
    description:
      'Build Schema.org JSON-LD for LocalBusiness, Organization, WebSite, Article, and FAQPage. MIT Local Schema Generator core.',
    h1: 'Schema.org JSON-LD generator',
    keywords: 'json-ld generator, schema.org, structured data generator',
    paragraphs: [
      'Structured data helps search engines understand your content. Generate JSON-LD plus a ready-to-paste script tag.',
      'The form adapts fields by schema type — address fields for local businesses, headline and author for articles, Q&A pairs for FAQPage.',
      'Validate output in Google Rich Results Test before publishing.',
    ],
    howTo: [
      'Select a schema type and fill required fields.',
      'Fix any validation messages shown inline.',
      'Copy the script tag into your HTML template.',
    ],
    faq: [
      ...sharedFaq,
      { q: 'JSON-LD or microdata?', a: 'JSON-LD in a script tag is the most common approach for new sites because it keeps markup separate from visible HTML.' },
    ],
    tool: 'schema',
  },
  {
    path: '/hreflang-generator',
    locale: 'en',
    title: 'Free Hreflang Tag Generator — alternate language links',
    description:
      'Generate <link rel="alternate" hreflang> tags for multilingual SEO, including x-default. MIT hreflang pattern.',
    h1: 'Hreflang generator',
    keywords: 'hreflang generator, alternate language tags, multilingual seo',
    paragraphs: [
      'Hreflang tags tell search engines which URL serves each language or region. Add one row per locale with a valid BCP 47 language code and absolute URL.',
      'Include x-default for users whose language you do not target explicitly.',
      'Place tags in the <head> of every localized page, reciprocally linked.',
    ],
    howTo: [
      'Add language code and full URL for each alternate version.',
      'Set x-default to your fallback URL (often English).',
      'Copy the link tags into each localized page head.',
    ],
    faq: [
      ...sharedFaq,
      { q: 'Do hreflang tags replace a sitemap?', a: 'No. Use both: hreflang in HTML and hreflang annotations in an international XML sitemap when possible.' },
    ],
    tool: 'hreflang',
  },
  {
    path: '/open-graph-tag-generator',
    locale: 'en',
    title: 'Free Open Graph Tag Generator — Facebook & LinkedIn cards',
    description:
      'Generate Open Graph meta tags (og:title, og:image, og:description) for link previews on Facebook, LinkedIn, and Slack.',
    h1: 'Open Graph tag generator',
    keywords: 'open graph generator, og tags, facebook link preview',
    paragraphs: [
      'Open Graph tags control how your URL appears when shared on social networks. This page focuses on og:* properties from the same MetaCraft engine as our full meta tag tool.',
      'Use 1200×630 images when possible for crisp large previews.',
    ],
    howTo: ['Enter title, description, URL, and image.', 'Copy the Open Graph section from the output.', 'Test with your platform sharing debugger.'],
    faq: [...sharedFaq],
    tool: 'og',
  },
  {
    path: '/twitter-card-generator',
    locale: 'en',
    title: 'Free Twitter Card Generator — X summary large image',
    description: 'Create twitter:card meta tags for X (Twitter) link previews. Works with summary and summary_large_image cards.',
    h1: 'Twitter / X card meta tag generator',
    keywords: 'twitter card generator, x card meta tags',
    paragraphs: [
      'Twitter cards use meta name="twitter:*" tags. Pair them with Open Graph tags for consistent previews across platforms.',
      'Set twitter:site and twitter:creator when you have brand and author handles.',
    ],
    howTo: ['Choose card type and fill title, description, and image.', 'Copy twitter meta tags into your head.', 'Validate with the X Card Validator if available.'],
    faq: [...sharedFaq],
    tool: 'twitter',
  },
  {
    path: '/fr/generateur-seo-gratuit',
    locale: 'fr',
    title: 'Générateur SEO gratuit — Balises meta, robots.txt, sitemap',
    description:
      'Générateur SEO tout-en-un : balises meta, robots.txt, sitemap XML, JSON-LD et hreflang. Gratuit, dans le navigateur, sans inscription.',
    h1: 'Générateur SEO gratuit pour développeurs et marketeurs',
    keywords: 'générateur seo gratuit, balises meta, robots.txt',
    paragraphs: [
      'Créez vos balises SEO sans compte : meta titres et descriptions, Open Graph, robots.txt, sitemaps XML, données structurées JSON-LD et balises hreflang.',
      'Chaque outil dispose d’une page dédiée. Les données restent sur votre appareil.',
      'Basculez entre l’anglais et le français via le sélecteur de langue.',
    ],
    howTo: [
      'Choisissez un outil dans le menu.',
      'Renseignez les champs de la page.',
      'Copiez le HTML ou XML généré dans votre site.',
    ],
    faq: [
      {
        q: 'Le générateur est-il vraiment gratuit ?',
        a: 'Oui, sans abonnement. Tout s’exécute dans votre navigateur.',
      },
      {
        q: 'Stockez-vous mes données ?',
        a: 'Non. Rien n’est envoyé à nos serveurs.',
      },
    ],
    tool: 'hub',
  },
  {
    path: '/privacy',
    locale: 'en',
    title: 'Privacy — Free SEO Generator',
    description: 'Privacy policy for Free SEO Generator.',
    h1: 'Privacy',
    keywords: 'privacy',
    paragraphs: ['Generators run client-side. Ad networks may set cookies when enabled.'],
    howTo: [],
    faq: [],
  },
  {
    path: '/terms',
    locale: 'en',
    title: 'Terms — Free SEO Generator',
    description: 'Terms of use.',
    h1: 'Terms of use',
    keywords: 'terms',
    paragraphs: ['Provided as-is; you are responsible for SEO accuracy on your site.'],
    howTo: [],
    faq: [],
  },
  {
    path: '/about',
    locale: 'en',
    title: 'About — Free SEO Generator',
    description: 'About this tool and open-source credits.',
    h1: 'About',
    keywords: 'about',
    paragraphs: ['Built by Gentil M. using MIT open-source SEO generator libraries.'],
    howTo: [],
    faq: [],
  },
  {
    path: '/contact',
    locale: 'en',
    title: 'Contact — Free SEO Generator',
    description: 'Contact email.',
    h1: 'Contact',
    keywords: 'contact',
    paragraphs: [`Email ${SITE.contactEmail}`],
    howTo: [],
    faq: [],
  },
]

export function canonicalFor(path: string): string {
  const p = path === '/' ? '' : path.replace(/\/$/, '')
  return `${SITE.canonicalHost}${p || '/'}`
}

export function pageForPath(pathname: string): SeoPage {
  const path = pathname.replace(/\/$/, '') || '/'
  return (
    SEO_PAGES.find((p) => p.path === path) ??
    (path === '/fr' ? SEO_PAGES.find((p) => p.path === '/fr/generateur-seo-gratuit') : undefined) ??
    SEO_PAGES[0]
  )
}
