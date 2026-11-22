#!/usr/bin/env node
// Online check (not part of `npm run check`, which never touches the network): every bibliography URL answers,
// and prints each page's <title> so a human can confirm it is the right work.
import { SOURCES } from '../src/data/sources.mjs';

const UA = 'Mozilla/5.0 (compatible; source-verifier)';
const results = await Promise.all(
  SOURCES.map(async (s) => {
    try {
      const res = await fetch(s.url, { redirect: 'follow', headers: { 'user-agent': UA }, signal: AbortSignal.timeout(20000) });
      const body = res.ok ? await res.text() : '';
      const title = (body.match(/<title[^>]*>([^<]*)/i)?.[1] ?? '').replace(/\s+/g, ' ').trim().slice(0, 90);
      return { id: s.id, status: res.status, title };
    } catch (e) {
      return { id: s.id, status: 'ERR', title: e.cause?.code ?? e.name };
    }
  }),
);
for (const r of results) console.log(`${r.status === 200 ? '✓' : '✗'} ${String(r.status).padEnd(4)} ${r.id.padEnd(24)} ${r.title}`);
const bad = results.filter((r) => r.status !== 200);
// Publishers that block automated clients (403) are listed so they can be checked by hand in a browser.
console.log(bad.length ? `\n${bad.length} to check by hand: ${bad.map((r) => r.id).join(', ')}` : '\nAll sources answer 200.');
