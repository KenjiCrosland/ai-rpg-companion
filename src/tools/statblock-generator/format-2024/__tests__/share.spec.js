/**
 * @jest-environment node
 *
 * SHARING A CHECK (plans/HANDOFF-checker-front-and-share-order-2026-12-27.md, part 4). Node, for the web streams the
 * link's compression uses (the page uses the browser's own).
 */
import fs from 'node:fs';
import path from 'node:path';
import { resultText, encodeShare, decodeShare, sanitizeSheet, shareableSheet, LIMITS } from '../share.mjs';
import { balanceCheck } from '../balance-check.mjs';
import { parseStatblockText } from '@/tools/statblock-converter/statblock-text-parser.mjs';
import { sheetFromSrd, srdRows } from '@/tools/statblock-maker/templates/srd-pick.mjs';

let quiet;
beforeAll(() => { quiet = [jest.spyOn(console, 'log').mockImplementation(() => {}), jest.spyOn(console, 'warn').mockImplementation(() => {})]; });
afterAll(() => quiet.forEach((s) => s.mockRestore()));

const b64 = (t) => Uint8Array.from(Buffer.from(t.replace(/-/g, '+').replace(/_/g, '/'), 'base64'));
const inflate = async (t) => new Uint8Array(await new Response(new Blob([b64(t)]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer());
const deflateB64 = async (json) => Buffer.from(new Uint8Array(await new Response(new Blob([new TextEncoder().encode(json)]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer())).toString('base64url');
const numbers = (s, ed) => Object.fromEntries(balanceCheck(JSON.parse(JSON.stringify(s)), { edition: ed }).stats.map((x) => [x.key, x.value]));
const FIX = path.join(__dirname, 'fixtures/homebrew');
const paste = (f) => parseStatblockText(fs.readFileSync(path.join(FIX, f), 'utf8'));

describe('the link', () => {
  test.each(['2024', '2014'])('%s: every published monster, encoded and decoded, reads the same five numbers', async (ed) => {
    const differ = [];
    for (const { name } of srdRows(ed)) {
      const s = sheetFromSrd(name, ed);
      const back = await decodeShare(await encodeShare(s));
      if (JSON.stringify(numbers(back, ed)) !== JSON.stringify(numbers(s, ed))) differ.push(name);
    }
    expect(differ).toEqual([]);
  }, 120000);
  test('the four homebrew fixtures read the same after a round trip', async () => {
    for (const f of ['tranquil-monk.md', 'yellow-emu.md', 'overly-prepared-wizard.md', 'archfey.md']) {
      const r = paste(f);
      const back = await decodeShare(await encodeShare(r.model));
      expect([f, numbers(back, r.edition)]).toEqual([f, numbers(r.model, r.edition)]);
    }
  });
  test('a link leaves out what a GM typed into the generator, the other edition, the origin and row ids', async () => {
    const s = { ...sheetFromSrd('Owlbear', '2024'), generation: { userConcept: 'my secret campaign villain' }, other_edition: { name: 'x' }, origin: { kind: 'srd' } };
    s.sections.Actions[0].fields = { kind: 'attack' };
    // what goes out, read without the receiving side's own allow-list
    const sent = JSON.parse(new TextDecoder().decode(await inflate((await encodeShare(s)).slice(4))));
    expect(['generation', 'other_edition', 'origin', 'row_seq'].filter((k) => k in sent)).toEqual([]);
    expect(JSON.stringify(sent)).not.toMatch(/secret campaign/);
    const back = await decodeShare(await encodeShare(s));
    expect(Object.values(back.sections).flat().some((r) => 'id' in r || 'fields' in r)).toBe(false);
    expect(JSON.stringify(back)).not.toMatch(/secret campaign/);
  });
  test('the link is the version and the data, base64url, after "m="', async () => {
    expect(await encodeShare(sheetFromSrd('Owlbear', '2024'))).toMatch(/^m=1\.[A-Za-z0-9_-]+$/);
  });
});

describe('a link is untrusted input', () => {
  test('a valid link longer than 20,000 characters is refused, and one that inflates past the cap', async () => {
    let seed = 7; const rnd = () => { seed = (seed * 48271) % 2147483647; return seed; };
    const noise = (n) => Array.from({ length: n }, () => String.fromCharCode(33 + (rnd() % 90))).join('');
    const long = await encodeShare({ name: 'Noise', sections: { Actions: Array.from({ length: 12 }, (_, i) => ({ name: `R${i}`, text: noise(3000) })) } });
    expect(long.length).toBeGreaterThan(LIMITS.hash);
    expect(await decodeShare(long)).toBeNull();
    // a hand-written link: small, but it inflates past the cap
    const bomb = `m=1.${await deflateB64(JSON.stringify({ name: 'x'.repeat(LIMITS.inflated + 10), sections: {} }))}`;
    expect(bomb.length).toBeLessThan(LIMITS.hash);
    expect(await decodeShare(bomb)).toBeNull();
  });
  test('anything that is not a link of this version, or not a sheet, reads as nothing', async () => {
    for (const h of ['', '#x=1', '#m=2.abc', '#m=1.!!!', '#m=1.AAAA', `#m=1.${'A'.repeat(LIMITS.hash)}`]) expect(await decodeShare(h)).toBeNull();
    expect(sanitizeSheet([1, 2])).toBeNull();
    expect(sanitizeSheet({ name: 'x' })).toBeNull();
  });
  test('a sheet is built back from the allow-list: unknown keys dropped, strings bounded, rows capped', () => {
    // only the ability scores and the saves are maps, and only of numbers: any other field written as an object is dropped
    const raw = { name: 'X', __proto__: { polluted: true }, evil: '<script>', hp: 50, ac: 'not a number but a string', size: { a: 'b' }, type: { a: 1 },
      stats: { STR: 12, DEX: 'ten', nested: { a: 1 } }, sections: {
      Actions: Array.from({ length: 200 }, (_, i) => ({ name: `R${i}`, text: 'x'.repeat(10000), onclick: 'alert(1)', declared: { damage: 1e9 } })),
      Lair: [{ name: 'not a section we keep', text: '' }],
    } };
    const s = sanitizeSheet(raw);
    expect(Object.keys(s).sort()).toEqual(['ac', 'format', 'hp', 'name', 'sections', 'stats']);
    expect(s.stats).toEqual({ STR: 12 });
    expect(s.sections.Actions).toHaveLength(LIMITS.rows);
    expect(s.sections.Actions[0].text).toHaveLength(LIMITS.rowText);
    expect(Object.keys(s.sections.Actions[0]).sort()).toEqual(['name', 'text']);
    expect(Object.keys(s.sections)).toEqual(['Actions']);
    expect({}.polluted).toBeUndefined();
  });
  test('a "counts as" survives only as a whole number of 0 to 9,999', () => {
    const s = shareableSheet({ name: 'X', sections: { Actions: [{ name: 'A', text: 't', declared: { damage: 12, area: true, often: 'once', x: 1 } }, { name: 'B', text: 't', declared: { damage: -3 } }] } });
    expect(s.sections.Actions.map((r) => r.declared ?? null)).toEqual([{ damage: 12, area: true, often: 'once' }, null]);
  });
});

describe('copy result', () => {
  test('the three lines, in the check\'s own numbers (the archfey, a 2014 sheet: "roughly like")', () => {
    const r = paste('archfey.md');
    const check = balanceCheck(JSON.parse(JSON.stringify(r.model)), { edition: r.edition });
    const text = resultText(r.model, check, 'https://cros.land/dnd-5e-stat-block-maker/');
    const [l1, l2, l3] = text.split('\n');
    expect(l1).toMatch(/^Archfey, CR 10 \(2014 rules\)\. Plays roughly like CR \d+ \(defense roughly CR \d+, offense roughly CR \d+\)\.$/);
    expect(l2).toBe(`Hit points 117 (typical ${Math.round(check.stats[0].band.typical)}) · AC 16 (typical 16) · Attack +7 (typical +9) · Save DC 18 (typical 16) · Damage 95 a round (typical 63)`);
    expect(l3).toBe("Checked with Kenji's Stat Block Maker: https://cros.land/dnd-5e-stat-block-maker/");
  });
  test('a stat the sheet does not have is left out, and a 2024 sheet at its CR says so', () => {
    const s = sheetFromSrd('Owlbear', '2024');
    const text = resultText(s, balanceCheck(s, { edition: '2024' }), 'u');
    expect(text.split('\n')[0]).toMatch(/^Owlbear, CR 3 \(2024 rules\)\. Plays like its CR/);
    expect(text).not.toMatch(/Save DC/);
  });
});
