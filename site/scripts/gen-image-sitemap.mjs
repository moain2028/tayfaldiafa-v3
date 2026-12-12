import fs from 'node:fs';
import path from 'node:path';

const DIST = path.resolve('dist');
const ORIGIN = 'https://tayfaldiafa.com';
const EXCLUDED = /^\/(links|404|privacy|diyafa\/azya)\/?$/;

const esc = (s) =>
  s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

function walkHtml(dir, base = '') {
  const routes = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('_')) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      routes.push(...walkHtml(full, `${base}/${entry.name}`));
    } else if (entry.name === 'index.html') {
      const route = base === '' ? '/' : `${base}/`;
      if (!EXCLUDED.test(route)) routes.push(route);
    }
  }
  return routes;
}

const routes = walkHtml(DIST).sort((a, b) => (a === '/' ? -1 : b === '/' ? 1 : a.localeCompare(b)));

const chunks = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
];

let totalImgs = 0;
let pagesWithImgs = 0;

for (const route of routes) {
  const htmlPath = path.join(DIST, route === '/' ? 'index.html' : path.join(route.slice(1), 'index.html'));
  if (!fs.existsSync(htmlPath)) continue;
  const html = fs.readFileSync(htmlPath, 'utf8');
  if (/name="robots"\s+content="[^"]*noindex/i.test(html)) continue;

  const pageTitleM = html.match(/<title>([^<]+)<\/title>/i);
  const pageTitle = (pageTitleM?.[1] || 'طيف الضيافة').trim();

  const seen = new Set();
  const entries = [];

  // Include page OG image if local and exists on disk
  const ogM = html.match(/<meta\s+property="og:image"\s+content="([^"]+)"/i);
  if (ogM && ogM[1].startsWith(ORIGIN)) {
    const ogRel = ogM[1].slice(ORIGIN.length).split('?')[0];
    const ogDisk = path.join(DIST, ogRel.replace(/^\//, ''));
    if (fs.existsSync(ogDisk) && !seen.has(ogRel)) {
      seen.add(ogRel);
      entries.push({ loc: `${ORIGIN}${ogRel}`, title: pageTitle });
    }
  }

  for (const m of html.matchAll(/<img[^>]+>/g)) {
    const tag = m[0];
    if (/aria-hidden="true"/i.test(tag)) continue;
    const srcM = tag.match(/src="([^"]+)"/);
    if (!srcM) continue;
    const src = srcM[1].split('?')[0];
    if (!src.startsWith('/_astro/') && !src.startsWith('/og.jpg')) continue;
    if (seen.has(src)) continue;
    const diskPath = path.join(DIST, src.slice(1));
    if (!fs.existsSync(diskPath)) continue;
    seen.add(src);
    const altM = tag.match(/alt="([^"]*)"/);
    const title = (altM?.[1] || '').trim() || pageTitle;
    entries.push({ loc: `${ORIGIN}${src}`, title });
  }

  if (entries.length === 0) continue;
  pagesWithImgs++;
  chunks.push('  <url>');
  chunks.push(`    <loc>${ORIGIN}${route}</loc>`);
  for (const e of entries) {
    chunks.push('    <image:image>');
    chunks.push(`      <image:loc>${esc(e.loc)}</image:loc>`);
    if (e.title) {
      chunks.push(`      <image:title>${esc(e.title)}</image:title>`);
    }
    chunks.push('    </image:image>');
    totalImgs++;
  }
  chunks.push('  </url>');
}

chunks.push('</urlset>');
fs.writeFileSync(path.join(DIST, 'sitemap-images.xml'), chunks.join('\n') + '\n', 'utf8');

// Also register sitemap-images.xml inside sitemap-index.xml so GSC picks up both automatically
const indexPath = path.join(DIST, 'sitemap-index.xml');
if (fs.existsSync(indexPath)) {
  let idxXml = fs.readFileSync(indexPath, 'utf8');
  const imgEntry = `<sitemap><loc>${ORIGIN}/sitemap-images.xml</loc></sitemap>`;
  if (!idxXml.includes('sitemap-images.xml')) {
    idxXml = idxXml.replace('</sitemapindex>', `${imgEntry}</sitemapindex>`);
    fs.writeFileSync(indexPath, idxXml, 'utf8');
  }
}

console.log(`[gen-image-sitemap] Generated dist/sitemap-images.xml with ${totalImgs} verified image URLs across ${pagesWithImgs} pages (and linked in sitemap-index.xml).`);
