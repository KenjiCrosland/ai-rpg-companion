/**
 * THE PASTE PARSER'S FIXES (the maker's paste order, Part B; plans/HANDOFF-maker-paste-order-2026-12-13.md, section 3).
 * What the parser reads from each site's layout of our own SRD monsters (paste-layouts.mjs), that the blocks it read
 * correctly before read the same, and the two balance check changes (renamed spells, damage with no average).
 * Behaviour on what was read; no test reads wording we wrote.
 */
import fs from 'node:fs';
import path from 'node:path';
import { parseStatblockText, PRINT_LABELS } from '../statblock-text-parser.mjs';
import { PRINT_2014_RAW } from '@/tools/statblock-generator/reskin/print-2014.mjs';
import SRD52 from '@/data/srd52-monsters.json';
import { namesFromHtml } from '../paste-names.mjs';
import { pasteCorpus, fingerprintOf } from './paste-corpus.mjs';
import { HOMEBREW, homebrewHtml, fiveEtools2014, pdf2024, ddb2024, printed2014 } from '../paste-layouts.mjs';
import { fromLegacyModel } from '@/tools/statblock-generator/format-2024/generate.mjs';
import { balanceCheck } from '@/tools/statblock-generator/format-2024/balance-check.mjs';
import { spellDamage, SRD_NAME_OF_PRINT_NAME } from '@/tools/statblock-generator/format-2024/spell-damage.mjs';
import { withAverages } from '@/tools/statblock-generator/reskin/damage-read.mjs';
import SRD_SPELLS from '@/data/srd-spells.json';

const ROOT = path.join(__dirname, '../../../..');
const BEFORE = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures/paste-parse-before-2026-12-13.json'), 'utf8'));
const MOVES = [...new Set([
  ...JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures/paste-parse-moves-2026-12-13.json'), 'utf8')).moved,
  ...JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures/paste-parse-moves-2026-12-14.json'), 'utf8')).moved, // the 5e.tools and PDF order
  // the 2014 data order (15 December): the SRD 5.1 file corrected from the PDF; every block listed moved because its
  // data changed (the fields are named beside each in the fixture), with the parser untouched
  ...JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures/paste-parse-moves-2026-12-15.json'), 'utf8')).moved,
  // the legendary attacks and Roll20 order (28 December): the SRD 5.1 file's Psychic Drain carries "(Costs 2 Actions)" in its
  // name, as the SRD prints it, not at the start of its text; the parser untouched for this block
  'print14:Aboleth',
  // Kenji's ruling of 28 December, "or" is a small word in a name: the Kraken's "Tentacle Attack or Fling" is read as a row
  'print14:Kraken',
  // a CR the paste did not give is blank, not "null (…)" (28 December): source B prints no CR, so its fingerprints move
  ...JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures/paste-parse-moves-2026-12-28.json'), 'utf8')).moved,
])];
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
  // [blocks, name right, AC/HP/CR/scores right, rows right], measured 13 December 2026; the 2014 rows remeasured 15
  // December after the 2014 data order (317 SRD 5.1 monsters, ten non-SRD ones out; each 2014 layout now misses fewer
  // rows than before: the two "Bite." swarms read, and the reactions every layout now writes are read)
  const TARGET = {
    // 2024 re-measured 15 December (the 2024 data order): the Octopus added and read; the PDF layout's column wrap now
    // starts a line with a name-like phrase in the Archmage's longer spell list and the Green and Sea Hags' new Coven
    // Magic, and no longer in the Priest's (294 → 292)
    'D&D Beyond 2024': [330, 330, 330, 325],
    // each 2014 layout +1 on Kenji's ruling of 28 December ("or" is a small word in a name): the Kraken's legendary
    // "Tentacle Attack or Fling" is a row of its own, not text of the row above
    'D&D Beyond 2014': [317, 317, 317, 316],
    'printed 2014 tab table': [317, 317, 317, 315],
    d20srd: [317, 317, 317, 315],
    Roll20: [317, 317, 317, 315],
    // Homebrewery +2 each (27 December, the homebrew order's part C): the paste's own "***Name.***" marks name its rows,
    // so the Dryad's "Speak with Beasts and Plants", the Kraken's "Tentacle Attack or Fling" and the Flesh Golem's
    // "Aversion to Fire" are rows of their own instead of text of the row above
    'Homebrewery 2014': [317, 317, 317, 314],
    'Homebrewery 2024': [330, 330, 330, 327],
    'Homebrewery blockquote': [317, 317, 317, 314],
    // the 5e.tools and PDF order (14 December): 5e.tools reads as D&D Beyond 2024 and printed 2014 do; the PDFs' residue
    // is a column wrap that starts a line with a name-like phrase (the report lists them)
    '5e.tools 2024': [330, 330, 330, 325],
    '5e.tools 2014': [317, 317, 317, 316],
    'PDF 2024': [330, 330, 330, 292],
    // 306 → 308 with the Multiattack gaps order (28 December): our SRD 5.1 file's Lamia and Stone Giant no longer carry the
    // next row's text, so the PDF's own rows match them
    'PDF 2014': [317, 317, 317, 309],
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
  // 96, 61, 72 until the upcast order (27 December): a spell slot spent on a lower spell casts it at the slot's level
  test.each([['Lich', 117], ['Mage', 66], ['Archmage', 99]])('%s, as printed, reads %i damage a round as our data does', (name, figure) => {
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

// ---------------------------------------------------------------- the 5e.tools and PDF order (14 December 2026)
const ogre = SRD52.find((m) => m.name === 'Ogre');
const lich = SRD52.find((m) => m.name === 'Lich');
const rowsIn = (r) => Object.values(sheetOf(r).sections ?? {}).flat().filter((e) => !/^Legendary Action Uses/.test(e.name ?? '')).map((e) => e.name);
const sameRows = (r, m) => countsOf(sheetOf(r)) === countsOf(m);

describe('5e.tools: the page\'s foot and what follows the stat block are not abilities', () => {
  test('T1: "Habitat:", "Treasure:" and "Source:" under the rows end them', () => {
    const text = `${pdf2024(ogre, { split: false })}\nHabitat: Hill, Mountain\nTreasure: Any\nSource: SRD, page 1.`;
    const r = parseStatblockText(text);
    expect(rowsIn(r)).toEqual(ogre.sections.Actions.map((e) => e.name));
  });
  test('T2: "Lair Actions", "Regional Effects" and a "Variant:" inset end the rows, and each is named as not read', () => {
    const tail = ['Lair Actions', 'On initiative count 20 the lich shakes the crypt.', 'Bone Storm. Each creature in the lair takes 7 (2d6) Necrotic damage.',
      'Regional Effects', 'Candles gutter within 1 mile.', 'Variant: Older Lichs', 'An older lich may know one more spell.'];
    const r = parseStatblockText(`${ddb2024(lich)}\n${tail.join('\n')}`);
    expect(sameRows(r, lich)).toBe(true);
    expect(rowsIn(r)).not.toContain('Bone Storm');
    expect(r.unread).toEqual(['Lair Actions', 'Regional Effects', 'Variant: Older Lichs']);
  });
  test('T3: a 2014 monster under 5e.tools\' 2024-style top is read as 2014 whenever its rows show it', () => {
    // a monster with no attack or save written out (the Frog: two traits) has nothing in its text to tell the editions
    // apart; it keeps the edition the top shows (3 of 317, named in the report; the Gold Dragon Wyrmling had no rows at
    // all until the 2014 data order of 15 December)
    const told = (t) => /\bto hit\b|(?:Weapon|Spell) Attack:|must (?:make|succeed on) a DC \d+/.test(t);
    const texts = PRINT_2014_RAW.map((x, i) => [x.name, fiveEtools2014(x, i)]);
    expect(texts.filter(([, t]) => !told(t)).map(([n]) => n).sort()).toEqual(['Frog', 'Sea Horse', 'Shrieker']);
    expect(texts.filter(([, t]) => told(t) && parseStatblockText(t).edition !== '2014').map(([n]) => n)).toEqual([]);
  });
});

describe('a PDF copy', () => {
  test('P1: three scores to a line, labels split ("D ex") or whole, read all six', () => {
    for (const split of [true, false]) {
      const r = parseStatblockText(pdf2024(ogre, { split }));
      expect(r.missing).not.toContain('ability scores');
      expect(sheetOf(r).stats).toEqual(ogre.stats);
    }
  });
  test('P2: a print label at a line\'s start continues the ability, also when the line break splits the label', () => {
    const lines = ['Actions', 'Gaze. Wisdom Saving', 'Throw: DC 15, one creature the basilisk can see within 30 feet.',
      'Failure: The target has the Frightened condition until the end of its next turn.', 'Success: The target is immune to this Gaze for 24 hours.',
      'Claw. Melee Attack Roll: +5, reach 5 ft.', 'Hit: 7 (1d8 + 3) Slashing damage.'];
    const r = parseStatblockText([...pdf2024(ogre, { split: false }).split('\nActions\n')[0].split('\n'), ...lines].join('\n'));
    expect(rowsIn(r)).toEqual(['Gaze', 'Claw']);
  });
  test('P3: a word hyphenated at a line\'s end is joined, its hyphen kept only for a compound', () => {
    const lines = ['Actions', 'Mind Lash. Wisdom Saving Throw: DC 14, one creature with-', 'in 30 feet. Failure: 10 (3d6) Psychic damage, and it can\'t take Re-',
      'actions until the end of its next turn.', 'Shape-', 'Shift. The creature shape-shifts into a Medium animal or back into its true form.'];
    const r = parseStatblockText([...pdf2024(ogre, { split: false }).split('\nActions\n')[0].split('\n'), ...lines].join('\n'));
    const rows = Object.values(sheetOf(r).sections).flat();
    expect(rows.map((e) => e.name)).toEqual(['Mind Lash', 'Shape-Shift']);
    expect(rows[0].text).toMatch(/within 30 feet\. Failure: .* take Reactions until/);
  });
});

describe('a dash at a line\'s end that is not a wrap (the audit of 14 December, 2.1)', () => {
  const ogre14 = PRINT_2014_RAW.find((x) => x.name === 'Ogre');
  for (const line of ['Languages—', 'Skills—']) {
    test(`"${line}" above the Challenge line keeps the CR`, () => {
      const plain = parseStatblockText(printed2014(ogre14));
      const text = printed2014(ogre14).replace(/^(?:Languages|Skills) .*$/m, '').replace(/^Challenge /m, `${line}\nChallenge `);
      const r = parseStatblockText(text);
      expect(r.missing).not.toContain('CR');
      expect(r.model.challenge_rating).toBe(plain.model.challenge_rating);
    });
  }
  test('a number hyphenated at a line\'s end stays one word ("15-" / "foot cone")', () => {
    const lines = ['Actions', 'Blinding Breath (Recharge 6). The creature exhales a 15-', 'foot Cone of dust. Constitution Saving Throw: DC 11, each creature in the Cone.'];
    const r = parseStatblockText([...pdf2024(ogre, { split: false }).split('\nActions\n')[0].split('\n'), ...lines].join('\n'));
    expect(Object.values(sheetOf(r).sections).flat()[0].text).toMatch(/a 15-foot Cone/);
  });
});

describe('the three closed lists hold to the data (section 3 of the order)', () => {
  const text24 = SRD52.flatMap((m) => Object.values(m.sections ?? {}).flat().map((e) => e.text)).join('\n');
  const text14 = PRINT_2014_RAW.flatMap((x) => ['abilities', 'actions', 'reactions', 'legendary_actions'].flatMap((k) => (x[k] ?? []).map((e) => e.description ?? ''))).join('\n');
  const bare = (n) => String(n).replace(/\s*\(.*\)$/, '').replace(/\.$/, '').toLowerCase();
  const names = new Set([
    ...SRD52.flatMap((m) => Object.values(m.sections ?? {}).flat().map((e) => bare(e.name))),
    ...PRINT_2014_RAW.flatMap((x) => ['abilities', 'actions', 'reactions', 'legendary_actions'].flatMap((k) => (x[k] ?? []).map((e) => bare(e.name))))]);
  test('every print label occurs in our SRD ability text', () => {
    const absent = PRINT_LABELS.filter((l) => !new RegExp(`\\b${l.replace(/ /g, '\\s+')}\\b`).test(`${text24}\n${text14}`));
    expect(absent).toEqual([]);
  });
  test('no print label is the name of an ability in either SRD', () => {
    expect(PRINT_LABELS.filter((l) => names.has(l.toLowerCase()))).toEqual([]);
  });
});

// ---------------------------------------------------------------- the messy-block order (14 December 2026)
// plans/HANDOFF-maker-paste-messy-block-order-2026-12-14.md: a real homebrew block showed each of these; the blocks here
// are invented in its shapes.
const MESSY_TOP = [
  'Ironbark Sentinel',
  'Large Construct (Guardian, Warforged, Tree), Lawful Neutral',
  'AC 16    Initiative +7 (17)',
  'HP 52 (8d10 + 8)',
  'Speed 30 ft.',
  'STR\t16\t+3\t+3', 'DEX\t10\t+0\t+0', 'CON\t12\t+1\t+1', 'INT\t6\t−2\t−2', 'WIS\t10\t+0\t+0', 'CHA\t6\t−2\t−2',
  'Senses Passive Perception 10',
  'Languages —',
  'CR 3 (XP 700; PB +2)',
];

describe('the messy-block order', () => {
  test('1: Initiative on the AC line is read as pasted, not from Dexterity', () => {
    const r = parseStatblockText([...MESSY_TOP, 'Actions', 'Slam. Melee Attack Roll: +5, reach 5 ft. Hit: 7 (1d8 + 3) Bludgeoning damage.'].join('\n'));
    expect([r.model.initiative_bonus, r.model.initiative_score]).toEqual([7, 17]);
  });
  // our data's initiative is print's since the initiative order (14 December): source A, which our data was first built
  // from, dropped the doubled PB on 30 monsters; source B's own copy differs from print on 5 (the Bone Devil +14 for +7, …)
  test('1: every 2024 layout that prints initiative is read as printed', () => {
    const TARGET = { 'D&D Beyond 2024': 330, 'Homebrewery 2024': 330, '5e.tools 2024': 330, 'PDF 2024': 330, 'source A': 299, 'source B': 224 }; // 330: the Octopus (15 December)
    for (const [kind, want] of Object.entries(TARGET)) {
      const got = CORPUS.filter((c) => c.kind === kind && c.source?.initiative_bonus != null)
        .filter((c) => { const m = parseStatblockText(c.text).model; return Number(m.initiative_bonus) === Number(c.source.initiative_bonus) && Number(m.initiative_score) === Number(c.source.initiative_score); }).length;
      expect([kind, got]).toEqual([kind, want]);
    }
  });
  test('2: a type with commas inside its brackets stays whole, and the alignment is what follows it', () => {
    const m = parseStatblockText([...MESSY_TOP, 'Actions', 'Slam. Melee Attack Roll: +5, reach 5 ft. Hit: 7 (1d8 + 3) Bludgeoning damage.'].join('\n')).model;
    expect([m.type, m.alignment]).toEqual(['Construct (Guardian, Warforged, Tree)', 'Lawful Neutral']);
  });
  test('3: text that becomes part of no ability is returned, by section; the abilities around it are read', () => {
    const r = parseStatblockText([...MESSY_TOP,
      'Traits', 'Rooted sentinel', 'While it stands on soil, the sentinel can\'t be moved against its will.',
      'Barkskin. The sentinel has Resistance to Piercing damage.',
      'Actions', 'Slam. Melee Attack Roll: +5, reach 5 ft. Hit: 7 (1d8 + 3) Bludgeoning damage.',
      'Bonus Actions', 'Grasping roots', 'One creature within 10 feet has the Restrained condition until the start of the sentinel\'s next turn.'].join('\n'));
    expect(r.unplaced.map((u) => u.section)).toEqual(['Traits', 'Bonus Actions']);
    expect(r.unplaced[0].text).toMatch(/^Rooted sentinel\nWhile it stands/);
    expect(rowsIn(r)).toEqual(['Barkskin', 'Slam']);
  });
  test('3: the clean layouts place nearly everything (the count per layout, measured 14 December; the 2014 layouts 15 December)', () => {
    // the 2014 layouts left text unplaced on 3 blocks (4 in the PDF) before the 2014 data order; two of them were the
    // swarms whose action was stored as "Bite." with its own full stop
    // Homebrewery 2024 1 → 0 (27 December): its one block with unplaced text now reads its rows from the paste's marks
    // the 2014 layouts each one fewer (28 December, "or" in a name): the Kraken's "Tentacle Attack or Fling" is placed
    const TARGET = { 'D&D Beyond 2024': 1, 'Homebrewery 2024': 0, '5e.tools 2024': 1, 'PDF 2024': 1, 'source A': 1, 'printed 2014': 0, 'D&D Beyond 2014': 0, Roll20: 0, 'PDF 2014': 1 };
    for (const [kind, want] of Object.entries(TARGET)) {
      expect([kind, CORPUS.filter((c) => c.kind === kind && parseStatblockText(c.text).unplaced.length).length]).toEqual([kind, want]);
    }
  });
  test('4: "Mythic Actions" ends the abilities and is named as not read', () => {
    const r = parseStatblockText([...MESSY_TOP, 'Actions', 'Slam. Melee Attack Roll: +5, reach 5 ft. Hit: 7 (1d8 + 3) Bludgeoning damage.',
      'Mythic Actions', 'Second Wind. The sentinel regains 20 Hit Points.'].join('\n'));
    expect(rowsIn(r)).toEqual(['Slam']);
    expect(r.unread).toEqual(['Mythic Actions']);
  });
  test('5: a name in ornamental letters is saved in ordinary ones; accents and other scripts are kept', () => {
    const rest = [...MESSY_TOP.slice(1), 'Actions', 'Slam. Melee Attack Roll: +5, reach 5 ft. Hit: 7 (1d8 + 3) Bludgeoning damage.'];
    const name = (n) => parseStatblockText([n, ...rest].join('\n')).model.name;
    expect(name('𝕴𝖗𝖔𝖓𝖇𝖆𝖗𝖐 𝕾𝖊𝖓𝖙𝖎𝖓𝖊𝖑')).toBe('Ironbark Sentinel');
    expect(name('Éowyn the Brave')).toBe('Éowyn the Brave');
    expect(name('ᛉᛖᛈᚺᛁᚱ')).toBe('ᛉᛖᛈᚺᛁᚱ');
  });
});

