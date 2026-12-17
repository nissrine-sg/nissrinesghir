import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const root = fileURLToPath(new URL('../', import.meta.url));
const base = 'https://nissrine-sg.github.io/nissrinesghir/';
const files = ['index', 'about', 'services', 'expertise', 'portfolio', 'case-orange-france', 'case-orange-maroc', 'case-aurelia', 'contact', 'booking', 'cgu', 'privacy', '404'];
const languages = { en: 1, es: 2, ar: 3 };
const source = readFileSync(join(root, 'assets/js/i18n-home.js'), 'utf8');
const rowsCode = source.slice(source.indexOf('const rows ='), source.indexOf('const columns ='));
const metaCode = source.slice(source.indexOf('const metaText ='), source.indexOf('const originalTitle ='));
const rows = vm.runInNewContext(`(() => { ${rowsCode} return rows; })()`);
const metaText = vm.runInNewContext(`(() => { ${metaCode} return metaText; })()`);
const dictionary = new Map(rows.map((row) => [row[0], row]));
const decode = (text) => text.replaceAll('&amp;', '&').replaceAll('&quot;', '"').replaceAll('&#39;', "'").replaceAll('&lt;', '<').replaceAll('&gt;', '>');
const esc = (text) => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const pageUrl = (file, lang) => lang === 'fr' ? (file === 'index' ? base : `${base}${file}.html`) : `${base}${file}.${lang}.html`;
const alternates = (file) => `<!-- locale-alternates -->\n${['fr', 'en', 'es', 'ar'].map((lang) => `<link rel="alternate" hreflang="${lang}" href="${pageUrl(file, lang)}">`).join('\n')}\n<link rel="alternate" hreflang="x-default" href="${pageUrl(file, 'fr')}">\n<!-- /locale-alternates -->`;
const replaceMeta = (html, name, value) => html.replace(new RegExp(`(<meta (?:name|property)="${name}" content=")[^"]*(">)`), (_, a, b) => a + esc(value) + b);
for (const file of files) {
  const path = join(root, `${file}.html`);
  let french = readFileSync(path, 'utf8');
  french = french.replaceAll('main.js?v=20261217-full-site', 'main.js?v=20261217-polish').replaceAll('main.js?v=20261217-locales', 'main.js?v=20261217-polish').replaceAll('i18n-home.js?v=20261217-full-site', 'i18n-home.js?v=20261217-locales').replaceAll('cursor-lines.js?v=20261210-original', 'cursor-lines.js?v=20261217-polish');
  french = french.replaceAll('theme-v5.css?v=20261217-full-site', 'theme-v5.css?v=20261217-polish');
  french = french.replace(/<!-- locale-alternates -->[\s\S]*?<!-- \/locale-alternates -->\s*/g, '');
  if (file !== '404') french = french.replace('</head>', `  ${alternates(file)}\n</head>`);
  writeFileSync(path, french);
  for (const [lang, column] of Object.entries(languages)) {
    let html = french.replace('<html lang="fr">', `<html lang="${lang}"${lang === 'ar' ? ' dir="rtl"' : ''}>`);
    html = html.replace(/>([^<>]+)</g, (whole, value) => {
      const key = decode(value.trim());
      const translated = dictionary.get(key)?.[column];
      return translated ? `>${value.replace(value.trim(), esc(translated))}<` : whole;
    });
    html = html.replace(/\b(placeholder|aria-label|title)="([^"]*)"/g, (whole, attr, value) => {
      const translated = dictionary.get(decode(value))?.[column];
      return translated ? `${attr}="${esc(translated)}"` : whole;
    });
    html = html.replace(/href="([\w-]+)\.html([#?][^"]*)?"/g, (_, target, rest = '') => `href="${target}.${lang}.html${rest}"`);
    const url = pageUrl(file, lang);
    html = html.replace(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${url}">`);
    html = replaceMeta(html, 'og:url', url);
    html = replaceMeta(html, 'og:locale', { en: 'en_US', es: 'es_ES', ar: 'ar_AR' }[lang]);
    const title = metaText[`${file}.html`]?.[0]?.[column - 1] || (html.match(/<title>([^<]+)<\/title>/)?.[1] || 'Nissrine Tech');
    const description = metaText[`${file}.html`]?.[1]?.[column - 1] || (html.match(/<meta name="description" content="([^"]*)">/)?.[1] || '');
    html = html.replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`);
    html = replaceMeta(html, 'description', description);
    html = replaceMeta(html, 'og:title', title);
    html = replaceMeta(html, 'og:description', description);
    html = replaceMeta(html, 'twitter:title', title);
    html = replaceMeta(html, 'twitter:description', description);
    html = html.replace(/(<script type="application\/ld\+json">)([^<]+)(<\/script>)/g, (_, open, content, close) => {
      const item = JSON.parse(content);
      if (item['@type'] === 'WebPage') {
        item['@id'] = `${url}#webpage`;
        item.url = url;
        item.name = title;
        item.description = description;
        item.inLanguage = lang;
      } else if (item['@type'] === 'WebSite') item.inLanguage = lang;
      return open + JSON.stringify(item).replaceAll('<', '\\u003c') + close;
    });
    writeFileSync(join(root, `${file}.${lang}.html`), html);
  }
}
const sitemapFiles = files.filter((file) => file !== '404');
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${sitemapFiles.flatMap((file) => ['fr', 'en', 'es', 'ar'].map((lang) => `  <url>\n    <loc>${pageUrl(file, lang)}</loc>\n${['fr', 'en', 'es', 'ar'].map((alternate) => `    <xhtml:link rel="alternate" hreflang="${alternate}" href="${pageUrl(file, alternate)}"/>`).join('\n')}\n    <xhtml:link rel="alternate" hreflang="x-default" href="${pageUrl(file, 'fr')}"/>\n  </url>`)).join('\n')}\n</urlset>\n`;
writeFileSync(join(root, 'sitemap.xml'), sitemap);
