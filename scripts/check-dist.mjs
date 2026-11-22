#!/usr/bin/env node
// After the build: every internal link and anchor resolves, every page has one h1, a title, a description,
// canonical and Open Graph tags, lang, and images carry alt text. Runs last in `npm run check`.
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const dist = new URL('../dist', import.meta.url).pathname;
const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
const html = walk(dist).filter((f) => f.endsWith('.html'));
const route = (file) => '/' + relative(dist, file).replace(/index\.html$/, '').replace(/\.html$/, '');
const pages = new Map(html.map((f) => [route(f), readFileSync(f, 'utf8')]));
const idsOf = new Map([...pages].map(([r, doc]) => [r, new Set([...doc.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]))]));
const errors = [];
const resolves = (p) => pages.has(p) || (existsSync(join(dist, decodeURIComponent(p))) && statSync(join(dist, decodeURIComponent(p))).isFile());

let links = 0;
for (const [r, doc] of pages) {
  for (const [, attr, raw] of doc.matchAll(/\s(href|src)="([^"]+)"/g)) {
    if (/^(https?:|mailto:|data:|\/\/)/.test(raw)) continue;
    const [pathPart, hash] = raw.split('#');
    const path = (pathPart === '' ? r : pathPart.startsWith('/') ? pathPart : new URL(pathPart, `https://x${r}`).pathname).split('?')[0];
    links++;
    if (!resolves(path)) { errors.push(`${r}: broken ${attr} ${raw}`); continue; }
    if (hash && pages.has(path) && !idsOf.get(path).has(decodeURIComponent(hash))) errors.push(`${r}: missing anchor ${raw}`);
  }
  // ids referenced by aria-labelledby must exist on the page
  for (const [, ref] of doc.matchAll(/aria-labelledby="([^"]+)"/g)) for (const id of ref.split(' ')) if (!idsOf.get(r).has(id)) errors.push(`${r}: aria-labelledby → missing #${id}`);
  const h1 = (doc.match(/<h1[\s>]/g) ?? []).length;
  if (h1 !== 1) errors.push(`${r}: ${h1} <h1> elements`);
  for (const re of [/<html lang="en"/, /<title>[^<]{10,}<\/title>/, /<meta name="description" content="[^"]{50,}"/, /<link rel="canonical" href="https:\/\/human-knowledge-project\.technoir\.cloud\//, /<meta property="og:image" content="https:\/\/[^"]+\/og\.png"/, /<meta property="og:title"/, /<meta name="viewport"/])
    if (!re.test(doc)) errors.push(`${r}: missing ${re.source.slice(0, 40)}`);
  for (const [img] of doc.matchAll(/<img\b[^>]*>/g)) if (!/\salt="/.test(img)) errors.push(`${r}: <img> without alt`);
  const dup = [...doc.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]).filter((id, i, a) => a.indexOf(id) !== i);
  if (dup.length) errors.push(`${r}: duplicate ids ${[...new Set(dup)].join(', ')}`);
}
for (const f of ['favicon.svg', 'og.png', 'apple-touch-icon.png', 'robots.txt', 'sitemap.xml', '404.html']) if (!existsSync(join(dist, f))) errors.push(`dist/${f} missing`);

if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log(`✓ ${pages.size} pages: ${links} internal links and anchors resolve; one h1, SEO and Open Graph metadata on every page`);
