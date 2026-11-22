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
const sizes = { desktop: [1440, 1800], mobile: [390, 1700] };

for (const [name, path] of Object.entries(pages))
  for (const [size, [w, h]] of Object.entries(sizes)) {
    execFileSync(chrome, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1', '--virtual-time-budget=4000', `--window-size=${w},${h}`, `--screenshot=${out}${name}-${size}.png`, base + path], { stdio: 'ignore' });
    console.log(`✓ docs/screenshots/${name}-${size}.png`);
  }
