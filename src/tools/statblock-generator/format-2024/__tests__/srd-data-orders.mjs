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

/**
 * THE HOMEBREW ORDER (27 December 2026; plans/HANDOFF-balance-check-homebrew-order-2026-12-27.md): new reads of
 * bonus-action damage, every spellcasting row, a row in the other edition's wording, a save the Save form does not fit
 * and a legendary "makes one attack". A map pinned before it is read through this after the data orders, which applies
 * exactly the figures that order moved (fixtures/homebrew-order-moves-2026-12-27.json) and nothing else. The
 * published-monster guard (published-check-guard.spec.js) names each move with its before and after.
 */
const HOMEBREW = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures/homebrew-order-moves-2026-12-27.json'), 'utf8'));
// THE UPCAST ORDER (27 December; plans/HANDOFF-check-upcast-and-audit-followups-order-2026-12-27.md): a spell priced at the
// level it is cast at. Its moves are applied after the homebrew order's, by the same helpers: the orders since, in turn.
const UPCAST = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures/upcast-order-moves-2026-12-27.json'), 'utf8'));
// THE D&D BEYOND HOMEBREW ORDER (27 December): the Hydra's "as many Bite attacks as it has heads"
const DDB = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures/ddb-order-moves-2026-12-27.json'), 'utf8'));
// THE SMALL-FAULTS ORDER (27 December): 2014 Contagion deals no damage
const FAULTS = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures/faults-order-moves-2026-12-27.json'), 'utf8'));
// THE MULTIATTACK ROUTINE ORDER (28 December): a Multiattack the form's reader cannot read is priced part by part
const ROUTINE = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures/routine-order-moves-2026-12-28.json'), 'utf8'));
// THE MULTIATTACK GAPS ORDER (28 December): "only one of which can be X", a later "Alternatively", the Lamia's Claws corrected
const GAPS = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures/gaps-order-moves-2026-12-28.json'), 'utf8'));
// THE LEGENDARY ATTACKS AND ROLL20 ORDER (28 December): a legendary action that makes an attack with a choice is priced
const LEGENDARY = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures/legendary-order-moves-2026-12-28.json'), 'utf8'));
// THE USES-A-ROW ORDER (28 December): "and uses Fling, Lightning Strike, or Swallow"; a legendary "uses Lightning Strike"
const USES = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures/uses-order-moves-2026-12-28.json'), 'utf8'));
const LATER_ORDERS = [HOMEBREW, UPCAST, DDB, FAULTS, ROUTINE, GAPS, LEGENDARY, USES];
const keep = (moves, map) => Object.fromEntries(Object.entries(moves).filter(([n]) => n in map));
export const dprAfterHomebrewOrder = (edition, map) => LATER_ORDERS.reduce((m, o) => ({ ...m, ...keep(edition === '2014' ? o.dpr2014 : o.dpr2024, m) }), map);
/** a pinned map of recorded sheets, as the homebrew and upcast orders left it */
export const recordedAfterHomebrewOrder = (map) => LATER_ORDERS.reduce((m, o) => ({ ...m, ...keep(o.recorded, m) }), map);
/**
 * a pinned expected-values file as the homebrew order left it: the damage band and the save DC band's measurement (more
 * DCs read; the band itself is the ruled ±2), and the damage typicals it moved. Nothing else.
 */
export function evAfterHomebrewOrder(ev) {
  const out = JSON.parse(JSON.stringify(ev));
  for (const o of LATER_ORDERS) for (const [ed, v] of Object.entries(o.expected_values ?? {})) {
    out[ed].widths = { ...out[ed].widths, ...v.widths };
    for (const [cr, dpr] of Object.entries(v.dpr)) out[ed].by_cr[cr] = { ...out[ed].by_cr[cr], typical: { ...out[ed].by_cr[cr].typical, dpr } };
  }
  return out;
}
