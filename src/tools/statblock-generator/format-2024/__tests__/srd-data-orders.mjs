/**
 * THE 2014 AND 2024 DATA ORDERS, FOR TESTS THAT PIN SRD FIGURES FROM BEFORE THEM (15 December 2026; the 2024 order is
 * plans/HANDOFF-srd2024-data-order-2026-12-15.md; the 2014 one
 * plans/HANDOFF-srd2014-data-order-2026-12-15.md). The file was corrected from the official SRD 5.1 PDF and its ten
 * non-SRD monsters taken out. A pinned map or expected-values file from before is read through these, which apply exactly
 * that change (fixtures/srd2014-data-order-2026-12-15.json) and nothing else, so every other figure is still held.
 */
import fs from 'node:fs';
import path from 'node:path';

const ORDER = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures/srd2014-data-order-2026-12-15.json'), 'utf8'));
export const SRD2014_REMOVED = ORDER.removed;

/** a pinned SRD 5.1 name → damage-per-round map, as the data order left it */
export function dprAfterDataOrder2014(map) {
  const out = { ...map };
  for (const n of ORDER.removed) delete out[n];
  return { ...out, ...ORDER.dpr };
}

/** a pinned expected-values file, its 2014 half as the data order left it: the widths, and the three CRs it moved */
export function evAfterDataOrder2014(ev) {
  const out = JSON.parse(JSON.stringify(ev));
  const after = ORDER.expected_values_2014;
  out['2014'].widths = after.widths;
  for (const [cr, v] of Object.entries(after.by_cr)) out['2014'].by_cr[cr] = { ...out['2014'].by_cr[cr], source: v.source, n: v.n, typical: v.typical };
  return out;
}

const ORDER_2024 = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures/srd2024-data-order-2026-12-15.json'), 'utf8'));
/** a pinned SRD 5.2.1 name → damage-per-round map, as the 2024 data order left it (four sheets, the Octopus new) */
export const dprAfterDataOrder2024 = (map) => ({ ...map, ...ORDER_2024.dpr });
