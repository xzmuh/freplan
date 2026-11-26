// Depois do build: uma página HTML por endereço (/produtos, /sobre, /contato) já com o título, a descrição e o
// endereço oficial dela no <head>. Assim o Google e o WhatsApp leem o título certo sem rodar o JavaScript.
import { readFileSync, writeFileSync } from 'node:fs'
import { routeSeo } from '../src/seo.js'

const SITE = 'https://www.freplan.com.br'
const base = readFileSync('dist/index.html', 'utf8')
const esc = (t) => t.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

for (const [rota, seo] of Object.entries(routeSeo)) {
  const url = SITE + (rota === '/' ? '/' : rota)
  let h = base
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(seo.title)}</title>`)
    .replace(/(<meta name="description"\s+content=")[^"]*(")/, `$1${esc(seo.description)}$2`)
    .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${esc(seo.title)}$2`)
    .replace(/(<meta property="og:description"\s+content=")[^"]*(")/, `$1${esc(seo.description)}$2`)
    .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${esc(seo.title)}$2`)
    .replace(/(<meta name="twitter:description"\s+content=")[^"]*(")/, `$1${esc(seo.description)}$2`)
    .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`)
  for (const parte of [seo.title, url]) if (!h.includes(esc(parte))) throw new Error(`não consegui pôr "${parte}" em ${rota}`)
  // /produtos → dist/produtos.html (cleanUrls da Vercel serve sem o .html)
  const destino = rota === '/' ? 'dist/index.html' : `dist${rota}.html`
  writeFileSync(destino, h)
  console.log('ok', destino, '-', seo.title)
}

// mapa do site com as 4 páginas
const hoje = new Date().toISOString().slice(0, 10)
const urls = Object.keys(routeSeo).map((r) => `  <url>\n    <loc>${SITE}${r === '/' ? '/' : r}</loc>\n    <lastmod>${hoje}</lastmod>\n  </url>`).join('\n')
writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)
console.log('ok dist/sitemap.xml')
