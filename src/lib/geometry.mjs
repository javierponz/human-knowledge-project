// Pure geometry for the knowledge constellation (src/components/Constellation.astro). No DOM: tested in Node.
import { DOMAINS, LINEAGE, LINKS } from '../data/framework.mjs';

export const SIZE = 1000;
export const C = SIZE / 2;
export const R_DOMAIN = 300;
export const R_LINEAGE = 448;

const rad = (deg) => (deg * Math.PI) / 180;
const round = (n) => Math.round(n * 10) / 10;

/** Point at `deg` degrees (0 = top, clockwise) and radius r. */
export function polar(deg, r) {
  return { x: round(C + r * Math.sin(rad(deg))), y: round(C - r * Math.cos(rad(deg))) };
}

/** Ring angle of each domain, in data order, evenly spaced from the top. */
export function domainAngles(domains = DOMAINS) {
  const step = 360 / domains.length;
  return Object.fromEntries(domains.map((d, i) => [d.id, i * step]));
}

/** A link between two domains bows towards the centre; the more distant on the ring, the deeper the curve. */
export function linkPath(a, b, angles = domainAngles()) {
  const p = polar(angles[a], R_DOMAIN - 46);
  const q = polar(angles[b], R_DOMAIN - 46);
  let gap = Math.abs(angles[a] - angles[b]) % 360;
  if (gap > 180) gap = 360 - gap;
  const pull = 1 - gap / 180; // neighbours: shallow curve; opposites: through the centre
  const mx = (p.x + q.x) / 2;
  const my = (p.y + q.y) / 2;
  const cx = round(C + (mx - C) * pull * 0.9);
  const cy = round(C + (my - C) * pull * 0.9);
  return `M${p.x} ${p.y} Q${cx} ${cy} ${q.x} ${q.y}`;
}

/** Each historical art sits outside the domain it chiefly became (the first domain listing it first). */
export function lineagePlacement(domains = DOMAINS, lineage = LINEAGE) {
  const angles = domainAngles(domains);
  const home = (id) => (domains.find((d) => d.lineage[0] === id) ?? domains.find((d) => d.lineage.includes(id))).id;
  const byHome = {};
  for (const l of lineage) (byHome[home(l.id)] ??= []).push(l.id);
  const out = {};
  for (const [h, ids] of Object.entries(byHome)) {
    ids.forEach((id, i) => {
      const deg = angles[h] + (i - (ids.length - 1) / 2) * 17;
      out[id] = { home: h, deg, ...polar(deg, R_LINEAGE) };
    });
  }
  return out;
}

/** Curve from a historical art to a domain it feeds (shallow, outside the inner chords). */
export function lineagePath(lineageId, domainId, place = lineagePlacement(), angles = domainAngles()) {
  const l = place[lineageId];
  const d = polar(angles[domainId], R_DOMAIN + 52);
  const mid = (l.deg + angles[domainId]) / 2 + (Math.abs(l.deg - angles[domainId]) > 180 ? 180 : 0);
  const ctrl = polar(mid, (R_LINEAGE + R_DOMAIN) / 2 + 30);
  return `M${l.x} ${l.y} Q${ctrl.x} ${ctrl.y} ${d.x} ${d.y}`;
}

export const allLinks = () => LINKS;
