#!/usr/bin/env node
// Re-render public/og.png (1200×630) and public/apple-touch-icon.png (180×180) with local headless Chrome.
// Run after changing scripts/brand/og.html or public/favicon.svg; commit the PNGs (builds never render).
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const chrome = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const root = fileURLToPath(new URL('..', import.meta.url));
const shot = (file, out, w, h) =>
  execFileSync(chrome, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1', `--window-size=${w},${h}`, `--screenshot=${root}${out}`, `file://${root}${file}`], { stdio: 'ignore' });

shot('scripts/brand/og.html', 'public/og.png', 1200, 630);
shot('scripts/brand/icon.html', 'public/apple-touch-icon.png', 180, 180);
console.log('✓ public/og.png, public/apple-touch-icon.png');
