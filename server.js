require('dotenv').config();

const fs = require('node:fs');
const path = require('node:path');
const express = require('express');
const chatRoutes = require('./src/routes/chatRoutes');
const widgetController = require('./src/controllers/widgetController');

const app = express();
const port = Number(process.env.PORT) || 3000;
const indexTemplate = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');

/* --------------------------------------------------------------------
   SEO
   -------------------------------------------------------------------- */

// Deploys de preview da Vercel não devem ser indexados (só a produção)
const isPreviewDeploy = Boolean(process.env.VERCEL_ENV) && process.env.VERCEL_ENV !== 'production';

/** Data da última alteração do conteúdo (sitemap). Alguns ambientes de deploy zeram a data dos arquivos. */
const lastModified = (() => {
  const mtime = fs.statSync(path.join(__dirname, 'index.html')).mtime;
  return (mtime.getFullYear() >= 2024 ? mtime : new Date()).toISOString().slice(0, 10);
})();

/**
 * URL pública do site, usada em canonical, Open Graph, robots e sitemap.
 * Ordem: SITE_URL > domínio de produção da Vercel > host da requisição.
 */
function siteUrl(req) {
  const configured = process.env.SITE_URL?.trim().replace(/\/+$/, '');
  if (configured) return configured;
  const vercelDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelDomain) return `https://${vercelDomain}`;
  const proto = (req.headers['x-forwarded-proto'] || req.protocol || 'http').split(',')[0].trim();
  const host = (req.headers['x-forwarded-host'] || req.headers.host || `localhost:${port}`).split(',')[0].trim();
  return `${proto}://${host}`;
}

const escapeHtml = (value) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Metas de verificação do Google Search Console e do Bing Webmaster Tools (opcionais, via env)
const verificationTags = [
  ['google-site-verification', process.env.GOOGLE_SITE_VERIFICATION],
  ['msvalidate.01', process.env.BING_SITE_VERIFICATION]
]
  .filter(([, value]) => value?.trim())
  .map(([name, value]) => `<meta name="${name}" content="${escapeHtml(value.trim())}" />`)
  .join('\n    ');

// Imagens de conteúdo (com alt) da página, para o Google Imagens: lidas do próprio index.html
const pageImages = [
  ...new Set(
    [...indexTemplate.matchAll(/<img\b[^>]*>/g)]
      .map(([tag]) => ({
        src: /\bsrc="(?:\.\/)?(assets\/image\/[^"]+)"/.exec(tag)?.[1],
        alt: /\balt="([^"]*)"/.exec(tag)?.[1]
      }))
      .filter((image) => image.src && image.alt)
      .map((image) => image.src)
  )
];

/* --------------------------------------------------------------------
   APP
   -------------------------------------------------------------------- */
app.disable('x-powered-by');
app.set('trust proxy', true);
app.use(express.json({ limit: '12kb', type: 'application/json' }));

// API e health check não são páginas: ficam fora do índice. Preview: nada é indexado.
app.use((req, res, next) => {
  if (isPreviewDeploy || req.path.startsWith('/api/') || req.path === '/health') {
    res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  }
  next();
});

app.get('/health', (req, res) => res.status(200).json({ status: 'ok' }));
app.use('/assets', express.static(path.join(__dirname, 'assets'), { dotfiles: 'deny', maxAge: '7d' }));
app.get('/favicon.png', (req, res) => res.sendFile(path.join(__dirname, 'favicon.png'), { maxAge: '7d' }));
// Navegadores e crawlers pedem /favicon.ico por padrão
app.get('/favicon.ico', (req, res) => res.redirect(301, '/assets/icons/favicon-48.png'));

app.get('/', (req, res) => {
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'no-cache');
  res.send(
    indexTemplate.replaceAll('__SITE_URL__', siteUrl(req)).replace('<!--__SEO_VERIFICATION__-->', verificationTags)
  );
});

// O conteúdo mora em "/": evita páginas duplicadas
app.get('/index.html', (req, res) => res.redirect(301, '/'));

app.get('/robots.txt', (req, res) => {
  res.type('text/plain');
  if (isPreviewDeploy) return res.send('User-agent: *\nDisallow: /\n');
  res.send(`User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${siteUrl(req)}/sitemap.xml\n`);
});

app.get('/sitemap.xml', (req, res) => {
  const base = siteUrl(req);
  const images = pageImages
    .map((src) => `    <image:image><image:loc>${escapeHtml(`${base}/${src}`)}</image:loc></image:image>`)
    .join('\n');
  res.type('application/xml').send(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>${escapeHtml(base)}/</loc>
    <lastmod>${lastModified}</lastmod>
${images}
  </url>
</urlset>
`);
});

app.get('/site.webmanifest', (req, res) => {
  res.type('application/manifest+json').send(
    JSON.stringify({
      name: 'Henrique Alves — Desenvolvedor Full-Stack',
      short_name: 'Henrique Alves',
      description: 'Portfólio de Henrique Alves, desenvolvedor full-stack: Java, Node.js, Python e IA.',
      lang: 'pt-BR',
      start_url: '/',
      display: 'browser',
      background_color: '#ffffff',
      theme_color: '#ffffff',
      icons: [
        { src: '/assets/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
        { src: '/assets/icons/icon-512.png', sizes: '512x512', type: 'image/png' }
      ]
    })
  );
});

// Resumo em Markdown para buscadores com IA (ChatGPT, Perplexity, etc.): a mesma base do al.ai
app.get('/llms.txt', (req, res) => {
  const knowledgeDir = path.join(__dirname, 'data', 'knowledge');
  const sections = ['perfil.md', 'experiencia.md', 'projetos.md', 'formacao.md']
    .filter((file) => fs.existsSync(path.join(knowledgeDir, file)))
    .map((file) => fs.readFileSync(path.join(knowledgeDir, file), 'utf8').trim().replace(/^(#+) /gm, '#$1 '));
  res
    .type('text/markdown; charset=utf-8')
    .send(
      `# Henrique Alves — Desenvolvedor Full-Stack\n\n> Portfólio: ${siteUrl(req)}/\n\n${sections.join('\n\n')}\n`
    );
});

app.get('/api/widget', widgetController.render);
app.use('/api/chat', chatRoutes);
app.use((req, res) => res.status(404).json({ error: 'Recurso não encontrado.' }));

app.listen(port, '0.0.0.0', () => {
  console.log(`Portfólio disponível em http://localhost:${port}`);
});
