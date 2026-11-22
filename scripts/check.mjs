#!/usr/bin/env node
// Pre-build checks: colour tokens meet WCAG AA for the text pairs we use, and gold (ornament) is never text.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const css = readFileSync(new URL('../src/styles/global.css', import.meta.url), 'utf8');
const tok = Object.fromEntries([...css.matchAll(/--([\w-]+):\s*(#[0-9a-f]{6})/gi)].map((m) => [m[1], m[2]]));
const lum = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

const errors = [];
const texts = ['ink', 'ink-soft', 'muted', 'gold-ink', 'blue', 'burgundy'];
for (const bg of ['ivory', 'paper']) for (const fg of texts) {
  const r = ratio(tok[fg], tok[bg]);
  if (r < 4.5) errors.push(`--${fg} on --${bg}: ${r.toFixed(2)}:1 (< 4.5)`);
}
if (ratio(tok.paper, tok.ink) < 4.5) errors.push('--paper on --ink below 4.5:1');

// Gold is decoration only: no `color: var(--gold)` in components (the dark principle block is the one exception,
// gold on ink, checked here).
if (ratio(tok.gold, tok.ink) < 4.5) errors.push('--gold on --ink below 4.5:1');
const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
for (const f of walk(new URL('../src', import.meta.url).pathname).filter((f) => /\.(astro|css)$/.test(f))) {
  const src = readFileSync(f, 'utf8');
  for (const m of src.matchAll(/(?<![-\w])color:\s*var\(--gold\)/g)) {
    const line = src.slice(0, m.index).split('\n').length;
    const ctx = src.split('\n')[line - 1];
    if (!/principle|\.num/.test(ctx)) errors.push(`${f}:${line} uses --gold as text colour; use --gold-ink`);
  }
  // Hard-coded colours belong in tokens (the theme-color meta tag cannot read CSS variables).
  if (!f.endsWith('global.css')) for (const m of src.matchAll(/(color|fill|stroke|background)[^;\n]{0,20}#[0-9a-f]{3,6}\b/gi)) if (!/content="#/.test(m[0])) errors.push(`${f}: hard-coded colour "${m[0]}"; use a token`);
}

if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log(`✓ contrast: ${texts.length * 2 + 2} text pairs ≥ 4.5:1; gold never used as body text`);
