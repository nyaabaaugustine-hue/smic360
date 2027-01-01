// Extract visible English text from the rendered site into src/locales/en.json.
// Run against a local production server: node scripts/extract-text.mjs
// Optional: SITE_URL=http://127.0.0.1:4031 node scripts/extract-text.mjs

import { writeFile, mkdir } from 'node:fs/promises';

const base = (process.env.SITE_URL || 'http://127.0.0.1:4031').replace(/\/$/, '');

const SKIP_WORDS = new Set([
  'SMIC360', 'SMIC360 Limited', 'Facebook', 'Instagram', 'LinkedIn', 'WhatsApp',
  'Abena', 'Christiana', 'Alberta', 'Samuel', 'EN', 'FR', 'ES', 'DE', 'FAQ',
  'Gmail', 'Google', 'Microsoft', 'Excel', 'PDF', 'USD', 'GHS', 'CEO', 'MBA',
  'UGBS', 'BFA', 'SDGs', 'SDG', 'Christie\'s Homestay', 'Oleaga\'s Nest',
  'Phoenix Enclave', 'The Phoenix Enclave',
]);

function decodeEntities(s) {
  return s
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;/g, "'")
    .replace(/&#x27;/gi, "'")
    .replace(/&#x2F;/gi, '/')
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)));
}

function normalize(s) {
  return decodeEntities(s).replace(/\s+/g, ' ').trim();
}

function acceptable(s) {
  if (s.length < 2 || s.length > 600) return false;
  if (!/[A-Za-z]{2}/.test(s)) return false;
  if (/^(https?:|mailto:|tel:|www\.)/i.test(s)) return false;
  if (/^[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}$/.test(s)) return false;
  if (/^[+\d\s().,-]+$/.test(s)) return false;
  if (SKIP_WORDS.has(s)) return false;
  return true;
}

function textFromHtml(html) {
  // Keep only the body, then remove non-visible elements and comments.
  const bodyMatch = html.match(/<body[^>]*>([\s\S]*)<\/body>/i);
  let body = bodyMatch ? bodyMatch[1] : html;
  body = body
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, ' ')
    .replace(/<svg[\s\S]*?<\/svg>/gi, ' ');
  // Attribute values that users see in forms and controls.
  const attrTexts = [];
  for (const m of body.matchAll(/\b(?:placeholder|aria-label|title)="([^"]+)"/gi)) {
    const t = normalize(m[1]);
    if (acceptable(t)) attrTexts.push(t);
  }
  const texts = [];
  for (const part of body.split(/<[^>]+>/)) {
    const t = normalize(part);
    if (acceptable(t)) texts.push(t);
  }
  return [...texts, ...attrTexts];
}

async function fetchText(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res.text();
}

function pathsFromSitemap(xml) {
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)]
    .map((m) => {
      try {
        return new URL(m[1]).pathname;
      } catch {
        return null;
      }
    })
    .filter(Boolean);
}

function internalLinks(html, currentPath) {
  const out = new Set();
  for (const m of html.matchAll(/href="(\/[^"#?]*)/g)) {
    const p = m[1];
    if (p.startsWith('/_next/') || p.startsWith('/api/')) continue;
    if (/\.(?:png|jpe?g|webp|avif|svg|ico|css|js|xml|txt|php)$/i.test(p)) continue;
    if (p === currentPath) continue;
    out.add(p.endsWith('/') ? p : `${p}/`);
  }
  return [...out];
}

const sitemapXml = await fetchText(`${base}/sitemap.xml`);
const queue = [...new Set(pathsFromSitemap(sitemapXml))];
queue.push('/business-login/', '/our-team/', '/coming-soon/');
const seen = new Set();
const strings = new Set();

while (queue.length) {
  const path = queue.shift();
  if (seen.has(path)) continue;
  seen.add(path);
  let html;
  try {
    html = await fetchText(`${base}${path}`);
  } catch (err) {
    console.warn('skip', path, String(err.message || err));
    continue;
  }
  for (const t of textFromHtml(html)) strings.add(t);
  if (seen.size <= 60) {
    for (const link of internalLinks(html, path)) {
      if (!seen.has(link)) queue.push(link);
    }
  }
}

const sorted = [...strings].sort((a, b) => a.localeCompare(b));
await mkdir('src/locales', { recursive: true });
await writeFile('src/locales/en.json', `${JSON.stringify(sorted, null, 2)}\n`, 'utf8');
console.log(`Extracted ${sorted.length} strings from ${seen.size} pages into src/locales/en.json`);
