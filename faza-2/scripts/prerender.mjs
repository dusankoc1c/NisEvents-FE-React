// Pokreće se posle `vite build`. Pravi statičan dist/about/index.html sa
// pravim <head> sadržajem (title/description/canonical/OG/JSON-LD) za rutu
// /about, umesto da bot tamo dobije identičan <head> kao na početnoj.
// Home ruta (dist/index.html) već ima tačan sadržaj jer je prepisan
// direktno u izvornom index.html.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const here = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.join(here, '..', 'dist');
const baseHtml = readFileSync(path.join(distDir, 'index.html'), 'utf8');

function replaceOnce(html, pattern, replacement) {
  if (!pattern.test(html)) {
    throw new Error('Prerender: pattern not found: ' + pattern);
  }
  return html.replace(pattern, replacement);
}

function buildAboutHtml() {
  let html = baseHtml;

  html = replaceOnce(
    html,
    /<title>.*?<\/title>/,
    '<title>O nama i Kontakt | NišEvents — Dešavanja u Nišu</title>'
  );
  html = replaceOnce(
    html,
    /<meta name="description" content=".*?" \/>/,
    '<meta name="description" content="Saznaj više o NišEvents platformi — jedinom mestu gde možeš pronaći sva dešavanja u Nišu. Koncerti, festivali, živa muzika, noćni život. Kontaktiraj nas." />'
  );
  html = replaceOnce(
    html,
    /<link rel="canonical" href=".*?" \/>/,
    '<link rel="canonical" href="https://nisevents.com/about" />'
  );
  html = replaceOnce(
    html,
    /<meta property="og:title" content=".*?" \/>/,
    '<meta property="og:title" content="O nama i Kontakt | NišEvents" />'
  );
  html = replaceOnce(
    html,
    /<meta property="og:description" content=".*?" \/>/,
    '<meta property="og:description" content="Saznaj više o NišEvents platformi i kontaktiraj nas." />'
  );
  html = replaceOnce(
    html,
    /<meta property="og:url" content=".*?" \/>/,
    '<meta property="og:url" content="https://nisevents.com/about" />'
  );
  html = replaceOnce(
    html,
    /<meta name="twitter:title" content=".*?" \/>/,
    '<meta name="twitter:title" content="O nama i Kontakt | NišEvents" />'
  );
  html = replaceOnce(
    html,
    /<meta name="twitter:description" content=".*?" \/>/,
    '<meta name="twitter:description" content="Saznaj više o NišEvents platformi i kontaktiraj nas." />'
  );

  const aboutJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: 'O nama i Kontakt — NišEvents',
    url: 'https://nisevents.com/about',
    description: 'Kontakt stranica NišEvents platforme za dešavanja u Nišu',
    publisher: {
      '@type': 'Organization',
      name: 'NišEvents',
      url: 'https://nisevents.com/',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Niš',
        addressRegion: 'Nišavski okrug',
        addressCountry: 'RS'
      }
    }
  };

  html = html.replace(
    /<script type="application\/ld\+json">[\s\S]*?<\/script>\s*<script type="application\/ld\+json">[\s\S]*?<\/script>/,
    '<script type="application/ld+json">' + JSON.stringify(aboutJsonLd) + '</script>'
  );

  return html;
}

mkdirSync(path.join(distDir, 'about'), { recursive: true });
writeFileSync(path.join(distDir, 'about', 'index.html'), buildAboutHtml());

console.log('Prerendered: /about');
