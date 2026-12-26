// Runs after `vite build`: writes the finished HTML of / and /si, plus sitemap.xml and robots.txt.
import { readFileSync, writeFileSync } from 'node:fs'
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { AREAS, COMPANY, FACEBOOK, PHONE_LINK, PRICES, SERVICES, SITE } from './business.js'
import { content, homePath } from './content.js'
import Home from './Home.jsx'

const langs = Object.keys(content)
const url = (lang) => SITE + homePath(lang)
const escape = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

const business = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': `${SITE}/#business`,
  name: COMPANY,
  url: url('en'),
  image: `${SITE}/og.jpg`,
  logo: `${SITE}/apple-touch-icon.png`,
  telephone: PHONE_LINK.replace('tel:', ''),
  address: { '@type': 'PostalAddress', addressRegion: 'Kegalle District', addressCountry: 'LK' },
  areaServed: AREAS.map((name) => ({ '@type': 'City', name })),
  sameAs: [FACEBOOK],
  makesOffer: SERVICES.map((name) => ({
    '@type': 'Offer',
    itemOffered: { '@type': 'Service', name },
    ...(PRICES[name] && {
      priceSpecification: {
        '@type': 'UnitPriceSpecification',
        minPrice: PRICES[name].from,
        priceCurrency: 'LKR',
        unitText: PRICES[name].unit,
      },
    }),
  })),
}

const alternates = (tag) =>
  [...langs.map((lang) => [lang, url(lang)]), ['x-default', url('en')]]
    .map(([lang, href]) => `<${tag} rel="alternate" hreflang="${lang}" href="${href}" />`)
    .join('\n    ')

const head = (lang) => {
  const { title, description } = content[lang].seo
  return `<title>${escape(title)}</title>
    <meta name="description" content="${escape(description)}" />
    <link rel="canonical" href="${url(lang)}" />
    ${alternates('link')}
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Eco Bhoomi Landscaping" />
    <meta property="og:url" content="${url(lang)}" />
    <meta property="og:title" content="${escape(title)}" />
    <meta property="og:description" content="${escape(description)}" />
    <meta property="og:image" content="${SITE}/og.jpg" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:locale" content="${lang}_LK" />
    <meta name="twitter:card" content="summary_large_image" />
    <script type="application/ld+json">${JSON.stringify(business)}</script>`
}

function fill(html, slot, value) {
  if (!html.includes(slot)) throw new Error(`index.html no longer contains ${slot}`)
  return html.replace(slot, () => value)
}

const template = readFileSync('dist/index.html', 'utf8')
for (const lang of langs) {
  const app = renderToString(
    <StrictMode>
      <Home lang={lang} />
    </StrictMode>,
  )
  let html = fill(template, '<html lang="en">', `<html lang="${lang}">`)
  html = fill(html, '<title>Eco Bhoomi Landscaping</title>', head(lang))
  html = fill(html, '<div id="root"></div>', `<div id="root">${app}</div>`)
  writeFileSync(lang === 'en' ? 'dist/index.html' : `dist/${lang}.html`, html)
}

writeFileSync(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${langs.map((lang) => `  <url>\n    <loc>${url(lang)}</loc>\n    ${alternates('xhtml:link')}\n  </url>`).join('\n')}
</urlset>
`,
)
// /admin is not blocked here: Google has to open it to see its noindex tag.
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`)
console.log(`Prerendered ${langs.map(url).join(' and ')}`)
