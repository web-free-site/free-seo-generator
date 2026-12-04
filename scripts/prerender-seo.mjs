import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
const esbuild = require('esbuild')

const dist = path.resolve('dist')
const baseHtml = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')

let buildPrerenderApi
async function loadPrerenderApi() {
  if (buildPrerenderApi) return buildPrerenderApi
  const result = await esbuild.build({
    entryPoints: [path.resolve('scripts/prerender-api.ts')],
    bundle: true,
    platform: 'node',
    format: 'esm',
    write: false,
    absWorkingDir: path.resolve('.'),
  })
  const tmp = path.join(dist, '.prerender-api.mjs')
  fs.writeFileSync(tmp, result.outputFiles[0].text)
  buildPrerenderApi = await import(pathToFileURL(tmp).href)
  return buildPrerenderApi
}

function buildPage(page, host, { renderSeoArticleHtml, faqPageJsonLd }) {
  const url = host + (page.path === '/' ? '/' : page.path)
  let html = baseHtml
  html = html.replace(/<html lang="[^"]*"/, `<html lang="${page.locale}"`)
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${page.title}</title>`)
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${page.description}" />`,
  )
  if (html.includes('rel="canonical"')) {
    html = html.replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${url}" />`)
  } else {
    html = html.replace('</head>', `    <link rel="canonical" href="${url}" />\n  </head>`)
  }
  html = html.replace(/<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/, `<meta property="og:url" content="${url}" />`)
  html = html.replace(/<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/, `<meta property="og:title" content="${page.title}" />`)
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:description" content="${page.description}" />`,
  )

  const articleHtml = renderSeoArticleHtml(page)
  const seoBlock = `<section id="seo-prerender" class="seo-prerender" aria-label="SEO guide"><h1>${page.h1}</h1>${articleHtml}</section>`
  html = html.replace('<div id="root"></div>', `<div id="root"></div>${seoBlock}`)

  const faqLd = faqPageJsonLd(page)
  if (faqLd) {
    const faqScript = `<script type="application/ld+json">${faqLd}</script>`
    html = html.replace('</head>', `    ${faqScript}\n  </head>`)
  }

  return html
}

const api = await loadPrerenderApi()
const { HOST, pages, renderSeoArticleHtml, faqPageJsonLd } = api

for (const page of pages) {
  const dir = path.join(dist, page.path.replace(/^\//, ''))
  fs.mkdirSync(dir, { recursive: true })
  fs.writeFileSync(path.join(dir, 'index.html'), buildPage(page, HOST, { renderSeoArticleHtml, faqPageJsonLd }))
}

console.log('Prerendered', pages.length, 'route shells')