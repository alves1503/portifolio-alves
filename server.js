require('dotenv').config();

const fs = require('node:fs');
const path = require('node:path');
const express = require('express');
const chatRoutes = require('./src/routes/chatRoutes');
const widgetController = require('./src/controllers/widgetController');

const app = express();
const port = Number(process.env.PORT) || 3000;
const indexTemplate = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
const lastModified = fs.statSync(path.join(__dirname, 'index.html')).mtime.toISOString().slice(0, 10);

/** URL pública do site (SITE_URL no .env); sem ela, usa o host da requisição. */
function siteUrl(req) {
  const configured = process.env.SITE_URL?.trim().replace(/\/+$/, '');
  if (configured) return configured;
  const proto = (req.headers['x-forwarded-proto'] || req.protocol || 'http').split(',')[0].trim();
  const host = (req.headers['x-forwarded-host'] || req.headers.host || `localhost:${port}`).split(',')[0].trim();
  return `${proto}://${host}`;
}

app.disable('x-powered-by');
app.set('trust proxy', true);
app.use(express.json({ limit: '12kb', type: 'application/json' }));
app.get('/health', (req, res) => res.status(200).json({ status: 'ok' }));
app.use('/assets', express.static(path.join(__dirname, 'assets'), { dotfiles: 'deny', maxAge: '7d' }));
app.get('/favicon.png', (req, res) => res.sendFile(path.join(__dirname, 'favicon.png'), { maxAge: '7d' }));

app.get('/', (req, res) => {
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'no-cache');
  res.send(indexTemplate.replaceAll('__SITE_URL__', siteUrl(req)));
});

app.get('/robots.txt', (req, res) => {
  res.type('text/plain').send(`User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${siteUrl(req)}/sitemap.xml\n`);
});

app.get('/sitemap.xml', (req, res) => {
  const base = siteUrl(req);
  res.type('application/xml').send(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>${base}/</loc>
    <lastmod>${lastModified}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
    <image:image><image:loc>${base}/assets/image/foto.jpeg</image:loc></image:image>
  </url>
</urlset>
`);
});

app.get('/api/widget', widgetController.render);
app.use('/api/chat', chatRoutes);
app.use((req, res) => res.status(404).json({ error: 'Recurso não encontrado.' }));

app.listen(port, '0.0.0.0', () => {
  console.log(`Portfólio disponível em http://localhost:${port}`);
});
