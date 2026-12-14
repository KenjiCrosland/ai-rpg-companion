/**
 * THE PASTE PARSER'S FIXES (the maker's paste order, Part B; plans/HANDOFF-maker-paste-order-2026-12-13.md, section 3).
 * What the parser reads from each site's layout of our own SRD monsters (paste-layouts.mjs), that the blocks it read
 * correctly before read the same, and the two balance check changes (renamed spells, damage with no average).
 * Behaviour on what was read; no test reads wording we wrote.
 */
import fs from 'node:fs';
import path from 'node:path';
import { parseStatblockText } from '../statblock-text-parser.mjs';
import { namesFromHtml } from '../paste-names.mjs';
import { pasteCorpus, fingerprintOf } from './paste-corpus.mjs';
import { HOMEBREW, homebrewHtml } from '../paste-layouts.mjs';
import { fromLegacyModel } from '@/tools/statblock-generator/format-2024/generate.mjs';
import { balanceCheck } from '@/tools/statblock-generator/format-2024/balance-check.mjs';
import { spellDamage, SRD_NAME_OF_PRINT_NAME } from '@/tools/statblock-generator/format-2024/spell-damage.mjs';
import { withAverages } from '@/tools/statblock-generator/reskin/damage-read.mjs';
import SRD_SPELLS from '@/data/srd-spells.json';

const ROOT = path.join(__dirname, '../../../..');
const BEFORE = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures/paste-parse-before-2026-12-13.json'), 'utf8'));
const MOVES = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures/paste-parse-moves-2026-12-13.json'), 'utf8')).moved;
const STATS = ['STR', 'DEX', 'CON', 'INT', 'WIS', 'CHA'];
const parser = new DOMParser(); // jest's own browser-like environment
const sheetOf = (r) => (r.model?.sections ? r.model : r.model ? fromLegacyModel(r.model) : null);
const countsOf = (x) => Object.entries(x?.sections ?? {}).map(([k, v]) => [k, (v ?? []).filter((e) => !/^Legendary Action Uses/.test(e.name ?? '')).length])
  .filter(([, n]) => n).sort().map(([k, n]) => `${k}:${n}`).join(' ');
const dpr = (m, ed) => balanceCheck(JSON.parse(JSON.stringify(m)), { edition: ed }).stats.find((s) => s.key === 'dpr').value;

let quiet;
let CORPUS;
beforeAll(() => {
  quiet = [jest.spyOn(console, 'log').mockImplementation(() => {}), jest.spyOn(console, 'warn').mockImplementation(() => {})];
  CORPUS = pasteCorpus(ROOT);
});
afterAll(() => quiet.forEach((s) => s.mockRestore()));

describe('every layout reads to its target (the "after" table of the Part B report)', () => {
  // [blocks, name right, AC/HP/CR/scores right, rows right], measured 13 December 2026
  const TARGET = {
    'D&D Beyond 2024': [329, 329, 329, 324],
    'D&D Beyond 2014': [327, 327, 327, 322],
    'printed 2014 tab table': [327, 327, 327, 321],
    d20srd: [327, 327, 327, 321],
    Roll20: [327, 327, 327, 321],
    'Homebrewery 2014': [327, 327, 327, 318],
    'Homebrewery 2024': [329, 329, 329, 324],
    'Homebrewery blockquote': [327, 327, 327, 318],
  };
  for (const [kind, target] of Object.entries(TARGET)) {
    test(kind, () => {
      const t = [0, 0, 0, 0];
      for (const c of CORPUS.filter((x) => x.kind === kind)) {
        const m = sheetOf(parseStatblockText(c.text)); const s = c.source;
        t[0] += 1;
        if (m.name === s.name) t[1] += 1;
        if (Number(m.ac) === Number(s.ac) && Number(m.hp) === Number(s.hp) && Number(m.cr) === Number(s.cr) && STATS.every((k) => Number(m.stats?.[k]) === Number(s.stats?.[k]))) t[2] += 1;
        if (countsOf(m) === countsOf(s)) t[3] += 1;
      }
      expect(t).toEqual(target);
    });
  }
});

describe('blocks read correctly before read the same', () => {
  test('the three original sources: only the blocks Part B names moved', () => {
    const moved = CORPUS.filter((c) => ['source A', 'source B', 'printed 2014'].includes(c.kind))
      .filter((c) => fingerprintOf(parseStatblockText(c.text)) !== BEFORE[c.id]).map((c) => c.id);
    expect(moved.sort()).toEqual([...MOVES].sort());
  });
});

describe('fix 1: a 2014 spell list stays in its Spellcasting row', () => {
  test.each([['Lich', 96], ['Mage', 61], ['Archmage', 72]])('%s, as printed, reads %i damage a round as our data does', (name, figure) => {
    for (const kind of ['printed 2014', 'D&D Beyond 2014', 'printed 2014 tab table']) {
      const c = CORPUS.find((x) => x.kind === kind && x.source.name === name);
      expect([kind, dpr(parseStatblockText(c.text).model, '2014')]).toEqual([kind, figure]);
    }
  });
  test('"Cantrip." as a legendary action is a row, not a spell list', () => {
    const c = CORPUS.find((x) => x.id === 'print14:Lich');
    const m = parseStatblockText(c.text).model;
    expect(m.legendary_actions.map((e) => e.name)).toContain('Cantrip');
  });
});

describe('fix 6: names declared by the formatting', () => {
  test('with the formatted copy, every hand-typed block has the rows a GM counts; with none, it reads as the patterns do', () => {
    for (const h of HOMEBREW) {
      const names = namesFromHtml(homebrewHtml(h), parser);
      const withNames = sheetOf(parseStatblockText(h.text, { names }));
      expect([h.name, countsOf(withNames)]).toEqual([h.name, countsOf({ sections: Object.fromEntries(Object.entries(h.rows).map(([k, n]) => [k, Array(n).fill({})])) })]);
      expect(fingerprintOf(parseStatblockText(h.text, { names: [] }))).toBe(fingerprintOf(parseStatblockText(h.text)));
    }
  });
  test('a declared name that opens no line is reported as unread; a label at the top of the block is not', () => {
    const h = HOMEBREW[0];
    const r = parseStatblockText(h.text, { names: ['False light', 'Moonbeam Kiss', 'AC'] });
    expect(r.unread).toEqual(['Moonbeam Kiss']);
    expect(r.read.Traits).toBeGreaterThanOrEqual(1);
  });
  test('only bold that opens a paragraph is a name', () => {
    const html = '<p><strong>Bite.</strong> It bites.</p><p>It <strong>really</strong> bites.</p><p><b><i>Claw:</i></b> It claws.</p><div><p><strong>Tail</strong> It swings.</p></div>';
    expect(namesFromHtml(html, parser)).toEqual(['Bite', 'Claw', 'Tail']);
  });
  test('a bold run that runs on past the name declares only the name, and the attack is still priced', () => {
    expect(namesFromHtml('<p><strong>Vicious Greatsword. Melee Attack Roll:</strong> +5, reach 5 ft. Hit: 10 (2d6 + 3) Slashing damage.</p>', parser)).toEqual(['Vicious Greatsword']);
    // an invented block written that way (the Bog Lantern with a greatsword)
    const h = HOMEBREW[0];
    const swing = 'Vicious Greatsword. Melee Attack Roll: +5, reach 5 ft. Hit: 10 (2d6 + 3) Slashing damage.';
    const text = h.text.replace(/^Scorching Glow\..*$/m, swing);
    const html = homebrewHtml({ ...h, text }).replace(/<p><strong><em>Vicious Greatsword\.<\/em><\/strong> Melee Attack Roll:/, '<p><strong>Vicious Greatsword. Melee Attack Roll:</strong>');
    expect(html).toContain('<strong>Vicious Greatsword. Melee Attack Roll:</strong>');
    const named = parseStatblockText(text, { names: namesFromHtml(html, parser) });
    const plain = parseStatblockText(text);
    expect(named.unread).toEqual([]);
    const withNames = dpr(sheetOf(named), named.edition);
    expect(withNames).toBeGreaterThan(0);
    expect(withNames).toBe(dpr(sheetOf(plain), plain.edition));
  });
  test('a bolded section heading is not reported as an ability left unread', () => {
    const h = HOMEBREW[0];
    const r = parseStatblockText(h.text, { names: ['Traits', 'Actions', 'False light'] });
    expect(r.unread).toEqual([]);
  });
});

describe('fix 5: the SRD\'s renamed spells', () => {
  test('every printed name points at a spell in the SRD list', () => {
    const names = new Set(SRD_SPELLS.spells.map((s) => s.name));
    for (const srdName of Object.values(SRD_NAME_OF_PRINT_NAME)) expect(names.has(srdName)).toBe(true);
  });
  test('a printed name prices as the SRD spell, with either apostrophe', () => {
    expect(spellDamage('Melf’s Acid Arrow', '2024', 10)).toEqual(spellDamage('Acid Arrow', '2024', 10));
    expect(spellDamage("Melf's Acid Arrow", '2014', 10)?.avg).toBeGreaterThan(0);
  });
});

describe('fix 8: damage written as dice with no average', () => {
  test.each([
    ['Hit: (2d8 + 4) bludgeoning damage.', 'Hit: 13 (2d8 + 4) bludgeoning damage.'],
    ['Hit: 1d4+4 piercing damage plus 1d6 force damage', 'Hit: 6 (1d4 + 4) piercing damage plus 3 (1d6) force damage'],
    ['Hit: 21 (3d10+5) Necrotic damage.', 'Hit: 21 (3d10 + 5) Necrotic damage.'],
  ])('%s', (text, priced) => { expect(withAverages(text)).toBe(priced); });
  test('a printed average wins, and dice that are not damage are left alone', () => {
    for (const t of ['Hit: 99 (2d8 + 4) bludgeoning damage.', 'regains 1d6 hit points', 'a new body in 1d10 days']) expect(withAverages(t)).toBe(t);
  });
  test('the Roll20 Ogre, with no averages, reads the damage our data reads', () => {
    const c = CORPUS.find((x) => x.id === 'Roll20:Ogre');
    expect(dpr(parseStatblockText(c.text).model, '2014')).toBe(dpr(c.source, '2014'));
  });
});

describe('fix 4: a name in capitals', () => {
  test('an SRD monster takes the SRD\'s spelling; another name each word capitalised', () => {
    const c = CORPUS.find((x) => x.id === 'D&D Beyond 2024:Adult Red Dragon');
    expect(parseStatblockText(c.text).model.name).toBe('Adult Red Dragon');
    expect(parseStatblockText(c.text.replace('ADULT RED DRAGON', 'BOG LANTERN QUEEN')).model.name).toBe('Bog Lantern Queen');
  });
});
