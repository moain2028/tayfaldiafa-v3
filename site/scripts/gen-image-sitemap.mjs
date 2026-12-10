import fs from 'node:fs';
import path from 'node:path';

const DIST = path.resolve('dist');
const ORIGIN = 'https://tayfaldiafa.com';

const PAGES = [
  '/',
  '/diyafa/',
  '/mashroobat/',
  '/tajhizat/',
  '/munasabat/',
  '/portfolio/',
  '/about/',
  '/sharqiya/',
];

const esc = (s) =>
  s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

const chunks = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
];

let totalImgs = 0;

for (const route of PAGES) {
  const htmlPath = path.join(DIST, route === '/' ? 'index.html' : path.join(route.slice(1), 'index.html'));
  if (!fs.existsSync(htmlPath)) continue;
  const html = fs.readFileSync(htmlPath, 'utf8');
  const seen = new Set();
  const entries = [];

  for (const m of html.matchAll(/<img[^>]+>/g)) {
    const tag = m[0];
    const srcM = tag.match(/src="([^"]+)"/);
    if (!srcM) continue;
    const src = srcM[1].split('?')[0];
    if (!src.startsWith('/_astro/') && !src.startsWith('/og.jpg')) continue;
    if (seen.has(src)) continue;
    const diskPath = path.join(DIST, src.slice(1));
    if (!fs.existsSync(diskPath)) continue;
    seen.add(src);
    const altM = tag.match(/alt="([^"]*)"/);
    const title = (altM?.[1] || '').trim();
    entries.push({ loc: `${ORIGIN}${src}`, title });
  }

  if (route === '/') {
    if (fs.existsSync(path.join(DIST, 'og.jpg'))) {
      entries.unshift({
        loc: `${ORIGIN}/og.jpg`,
        title: 'طيف الضيافة — قهوجيين وصبابين وضيافة المناسبات في المنطقة الشرقية',
      });
    }
  }

  if (entries.length === 0) continue;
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
console.log(`[gen-image-sitemap] Generated dist/sitemap-images.xml with ${totalImgs} verified image URLs across ${PAGES.length} pages.`);
