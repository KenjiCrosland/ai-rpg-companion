/**
 * Every SRD monster of both editions, opened as the maker opens it, and the five numbers the balance check reads on it.
 * One definition for the guard spec and for `scripts/snapshot-published-check.mjs`.
 */
import { balanceCheck } from '../balance-check.mjs';
import { sheetFromSrd, srdRows } from '../../../statblock-maker/templates/srd-pick.mjs';

export function publishedNumbers() {
  const out = {};
  for (const ed of ['2024', '2014']) {
    out[ed] = {};
    for (const { name } of srdRows(ed)) {
      const b = balanceCheck(sheetFromSrd(name, ed), { edition: ed });
      out[ed][name] = Object.fromEntries(b.stats.map((s) => [s.key, s.value]));
    }
  }
  return out;
}
