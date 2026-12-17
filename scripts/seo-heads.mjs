import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = new URL('../', import.meta.url);
const base = 'https://nissrine-sg.github.io/nissrinesghir/';
const image = `${base}assets/img/nissrine-tech-logo-original.png`;
const pages = {
  'index.html': ['Nissrine Tech | Développement Full Stack, web et IA', 'Développement Full Stack, applications web et mobile, automatisation IA et logiciels sur mesure. Missions à Lyon, Toulouse, partout en France et à distance ; ouverte aux CDI.'],
  'about.html': ['Nissrine Sghir | Développeuse Full Stack et ingénieure logicielle', 'Découvrez le parcours de Nissrine Sghir : Java, Spring Boot, Angular, React, APIs, data et IA appliquée. Disponible pour des missions et ouverte aux CDI.'],
  'services.html': ['Services web, applications, SEO et IA | Nissrine Tech', 'Création web, applications, SEO technique, automatisation, IA, data, intégrations, UX et maintenance. Prestations adaptées aux besoins des entreprises en France.'],
  'expertise.html': ['Expertise Full Stack, APIs et qualité logicielle | Nissrine Tech', 'Architecture logicielle, Java Spring Boot, Angular, React, APIs, sécurité, CI/CD et observabilité : les compétences de Nissrine Sghir.'],
  'portfolio.html': ['Études de cas web, API et IA | Nissrine Sghir', 'Parcourez des études de cas chez Orange Innovation France, Orange Maroc et Aurelia Datalab AI : Full Stack, API, mobile, data et IA appliquée.'],
  'case-orange-france.html': ['Orange Innovation France | Étude de cas API et IoT', 'Étude de cas Orange Innovation France : APIs IoT/M2M, assistant IA et observabilité avec Kibana. Contexte, rôle et réalisations présentés avec transparence.'],
  'case-orange-maroc.html': ['Orange Maroc | Étude de cas web et mobile', 'Étude de cas Orange Maroc : digitalisation d’un parcours d’achat en boutique avec une expérience web et mobile.'],
  'case-aurelia.html': ['Aurelia Datalab AI | Étude de cas GED et IA', 'Étude de cas Aurelia Datalab AI : gestion documentaire, workflows et IA appliquée, présentés comme une expérience du parcours de Nissrine Sghir.'],
  'contact.html': ['Contact pour mission web, IA ou CDI | Nissrine Tech', 'Contactez Nissrine Sghir pour une mission Full Stack, web, mobile ou IA, ou une opportunité CDI. Basée à Lyon et Toulouse, disponible partout en France.'],
  'booking.html': ['Prendre rendez-vous | Nissrine Tech', 'Réservez un échange avec Nissrine Sghir pour parler de votre projet numérique, d’une mission ou d’une opportunité CDI.'],
  'cgu.html': ['Conditions générales d’utilisation | Nissrine Sghir', 'Consultez les conditions générales d’utilisation du site Nissrine Tech et les informations relatives à son contenu.'],
  'privacy.html': ['Politique de confidentialité | Nissrine Sghir', 'Découvrez comment Nissrine Tech traite les données du formulaire de contact et du service de réservation, et comment contrôler la mesure d’audience.'],
  '404.html': ['Page introuvable | Nissrine Tech', 'La page demandée est introuvable. Retrouvez le site et les services de Nissrine Tech.']
};
const esc = (s) => s.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
const json = (value) => JSON.stringify(value).replaceAll('<', '\\u003c');
for (const [file, [title, description]] of Object.entries(pages)) {
  const path = join(fileURLToPath(root), file);
  let html = readFileSync(path, 'utf8');
  const start = html.indexOf('<head>');
  const end = html.indexOf('</head>');
  if (start < 0 || end < 0) throw new Error(`Missing head: ${file}`);
  const oldHead = html.slice(start, end + 7);
  const styles = [...oldHead.matchAll(/<link\s+rel="stylesheet"[^>]*>/g)].map((m) => m[0]);
  const url = file === 'index.html' ? base : `${base}${file}`;
  const is404 = file === '404.html';
  const data = is404 ? [] : [{ '@context': 'https://schema.org', '@type': 'WebPage', '@id': `${url}#webpage`, url, name: title, description, inLanguage: 'fr', isPartOf: { '@id': `${base}#website` } }];
  if (file === 'index.html') data.push(
    { '@context': 'https://schema.org', '@type': 'WebSite', '@id': `${base}#website`, url: base, name: 'Nissrine Tech', inLanguage: 'fr', publisher: { '@id': `${base}#person` } },
    { '@context': 'https://schema.org', '@type': 'Person', '@id': `${base}#person`, name: 'Nissrine Sghir', url: base, image, jobTitle: 'Ingénieure logicielle Full Stack', knowsAbout: ['Développement Full Stack', 'Java', 'Spring Boot', 'Angular', 'React', 'Développement mobile', 'Automatisation', 'Intelligence artificielle appliquée'] }
  );
  const head = `<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width,initial-scale=1">\n  <title>${esc(title)}</title>\n  <meta name="description" content="${esc(description)}">\n  <meta name="robots" content="${is404 ? 'noindex, follow' : 'index, follow, max-image-preview:large'}">\n  ${is404 ? '' : `<link rel="canonical" href="${url}">`}\n  <link rel="icon" type="image/png" href="assets/img/nissrine-tech-logo-original.png">\n  <meta property="og:site_name" content="Nissrine Tech">\n  <meta property="og:type" content="website">\n  <meta property="og:locale" content="fr_FR">\n  <meta property="og:title" content="${esc(title)}">\n  <meta property="og:description" content="${esc(description)}">\n  <meta property="og:url" content="${url}">\n  <meta property="og:image" content="${image}">\n  <meta property="og:image:secure_url" content="${image}">\n  <meta property="og:image:type" content="image/png">\n  <meta property="og:image:width" content="800">\n  <meta property="og:image:height" content="800">\n  <meta property="og:image:alt" content="Logo Nissrine Tech">\n  <meta name="twitter:card" content="summary">\n  <meta name="twitter:title" content="${esc(title)}">\n  <meta name="twitter:description" content="${esc(description)}">\n  <meta name="twitter:image" content="${image}">\n  ${data.map((item) => `<script type="application/ld+json">${json(item)}</script>`).join('\n  ')}\n  ${styles.join('\n  ')}\n</head>`;
  html = html.slice(0, start) + head.replaceAll(/\n  \n/g, '\n') + html.slice(end + 7);
  writeFileSync(path, html);
}
