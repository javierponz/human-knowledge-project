// Guards the knowledge architecture: every relationship the map draws must point at real nodes and carry a reason.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DOMAINS, LINEAGE, LINKS, FIELDS, CAPABILITIES, AI_FLUENCY, FAMILIES } from '../data/framework.mjs';
import { SOURCES } from '../data/sources.mjs';
import { domainAngles, lineagePlacement, linkPath, polar, C } from './geometry.mjs';

const ids = new Set(DOMAINS.map((d) => d.id));

test('every link joins two distinct domains, names what they share, and is not duplicated', () => {
  const seen = new Set();
  for (const { a, b, shared } of LINKS) {
    assert.ok(ids.has(a) && ids.has(b) && a !== b, `${a}–${b}`);
    assert.ok(shared.length > 3, `${a}–${b} needs shared disciplines`);
    const key = [a, b].sort().join('|');
    assert.ok(!seen.has(key), `duplicate link ${key}`);
    seen.add(key);
  }
});

test('every domain is connected, has a lineage, a family and existing readings', () => {
  const lineage = new Set(LINEAGE.map((l) => l.id));
  const families = new Set(FAMILIES.map((f) => f.id));
  const sources = new Set(SOURCES.map((s) => s.id));
  for (const d of DOMAINS) {
    assert.ok(LINKS.some((l) => l.a === d.id || l.b === d.id), `${d.id} is isolated`);
    assert.ok(d.lineage.length && d.lineage.every((l) => lineage.has(l)), `${d.id} lineage`);
    assert.ok(families.has(d.family), `${d.id} family`);
    for (const r of d.readings) assert.ok(sources.has(r), `${d.id} cites unknown source ${r}`);
  }
  for (const l of LINEAGE) assert.ok(DOMAINS.some((d) => d.lineage.includes(l.id)), `${l.id} feeds no domain`);
});

test('families are contiguous arcs of the ring', () => {
  const order = DOMAINS.map((d) => d.family);
  const changes = order.filter((f, i) => f !== order[(i + 1) % order.length]).length;
  assert.equal(changes, FAMILIES.length, `ring order ${order.join(',')}`);
});

test('capabilities and fields point at real domains; every domain cultivates some capability', () => {
  for (const x of [...CAPABILITIES, ...FIELDS, AI_FLUENCY]) for (const d of x.domains) assert.ok(ids.has(d), `${x.name}: ${d}`);
  for (const d of DOMAINS) assert.ok(CAPABILITIES.some((c) => c.domains.includes(d.id)), `${d.id} cultivates no capability`);
  for (const f of FIELDS) assert.ok(f.domains.length >= 3, `${f.name} should span several domains`);
});

test('geometry: domains evenly spaced, first at the top, lineage outside the ring without collisions', () => {
  const a = domainAngles();
  assert.equal(a[DOMAINS[0].id], 0);
  assert.deepEqual(polar(0, 100), { x: C, y: C - 100 });
  const place = Object.values(lineagePlacement()).sort((p, q) => p.deg - q.deg);
  for (let i = 1; i < place.length; i++) assert.ok(place[i].deg - place[i - 1].deg >= 12, 'lineage labels overlap');
  assert.match(linkPath('logos', 'ratio'), /^M[\d.]+ [\d.]+ Q[\d.]+ [\d.]+ [\d.]+ [\d.]+$/);
});

test('the bibliography has unique ids and complete records', () => {
  const seen = new Set();
  for (const s of SOURCES) {
    assert.ok(!seen.has(s.id), `duplicate ${s.id}`);
    seen.add(s.id);
    for (const k of ['authors', 'title', 'publication', 'date', 'type', 'url', 'findings', 'limitations']) assert.ok(s[k], `${s.id}.${k}`);
    assert.match(s.url, /^https:\/\//, s.id);
  }
});
