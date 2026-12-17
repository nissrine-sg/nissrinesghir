import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const base = 'https://nissrine-sg.github.io/nissrinesghir/';
const pages = ['index', 'about', 'services', 'expertise', 'portfolio', 'case-orange-france', 'case-orange-maroc', 'case-aurelia', 'contact', 'booking', 'cgu', 'privacy', '404'];
const languages = ['fr', 'en', 'es', 'ar'];
let checked = 0;
for (const page of pages) for (const lang of languages) {
  const file = `${page}${lang === 'fr' ? '' : `.${lang}`}.html`;
  const html = readFileSync(join(root, file), 'utf8');
  const head = html.match(/<head>[\s\S]*?<\/head>/)?.[0] || '';
  const expected = lang === 'fr' ? (page === 'index' ? base : `${base}${file}`) : `${base}${file}`;
  if (!html.includes(`<html lang="${lang}"`)) throw Error(`${file}: language`);
  if (lang === 'ar' && !html.includes('dir="rtl"')) throw Error(`${file}: RTL`);
  if (page !== '404') {
    if (!head.includes(`<link rel="canonical" href="${expected}">`)) throw Error(`${file}: canonical`);
    for (const alternate of languages) {
      const target = alternate === 'fr' ? (page === 'index' ? base : `${base}${page}.html`) : `${base}${page}.${alternate}.html`;
      if (!head.includes(`hreflang="${alternate}" href="${target}"`)) throw Error(`${file}: hreflang ${alternate}`);
    }
  } else if (!head.includes('noindex, follow')) throw Error(`${file}: 404 indexing`);
  for (const tag of ['<title>', 'name="description"', 'property="og:image"', 'name="twitter:card"']) if (!head.includes(tag)) throw Error(`${file}: ${tag}`);
  for (const match of head.matchAll(/<script type="application\/ld\+json">([^<]+)<\/script>/g)) JSON.parse(match[1]);
  for (const match of html.matchAll(/(?:href|src)="(assets\/[^"?#]+|[\w-]+(?:\.(?:en|es|ar))?\.html)"/g)) {
    if (!existsSync(join(root, match[1]))) throw Error(`${file}: missing ${match[1]}`);
  }
  checked++;
}
const sitemap = readFileSync(join(root, 'sitemap.xml'), 'utf8');
for (const page of pages.filter((p) => p !== '404')) for (const lang of languages) {
  const url = lang === 'fr' ? (page === 'index' ? base : `${base}${page}.html`) : `${base}${page}.${lang}.html`;
  if (!sitemap.includes(`<loc>${url}</loc>`)) throw Error(`Sitemap missing ${url}`);
}
console.log(`${checked} HTML pages, metadata, alternates, assets and sitemap: OK`);
