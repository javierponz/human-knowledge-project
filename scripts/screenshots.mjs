#!/usr/bin/env node
// Desktop and mobile screenshots of key pages (default: the live site) into docs/screenshots/. Local Chrome only.
import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const base = process.argv[2] ?? 'https://human-knowledge-project.technoir.cloud';
const chrome = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const out = fileURLToPath(new URL('../docs/screenshots/', import.meta.url));
mkdirSync(out, { recursive: true });
const pages = { home: '/', framework: '/framework/', domain: '/domains/praxis/', capabilities: '/capabilities/', bibliography: '/bibliography/' };
const frame = fileURLToPath(new URL('./brand/frame.html', import.meta.url));
const shot = (url, file, w, h) =>
  execFileSync(chrome, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1', '--virtual-time-budget=5000', `--window-size=${w},${h}`, `--screenshot=${file}`, url], { stdio: 'ignore' });

for (const [name, path] of Object.entries(pages)) {
  shot(base + path, `${out}${name}-desktop.png`, 1440, 1800);
  // Headless Chrome keeps windows ≥ ~500px wide: render in a centred 390px iframe, then centre-crop with macOS sips.
  shot(`file://${frame}#${encodeURIComponent(base + path)}`, `${out}${name}-mobile.png`, 600, 1700);
  execFileSync('sips', ['-c', '1700', '390', `${out}${name}-mobile.png`], { stdio: 'ignore' });
  console.log(`✓ docs/screenshots/${name}-desktop.png, ${name}-mobile.png`);
}
