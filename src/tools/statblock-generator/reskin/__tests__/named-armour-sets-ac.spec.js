/**
 * B3 — A NAMED ARMOUR SETS AC (29 Nov). "Ogre, wearing full plate looted from a knight" shipped
 * AC 13, the chassis's figure: nothing read the armour.
 *
 * The real sheet reads armour through `typedFactsIn` — `isHeader` asks it whether a clause states a
 * fact, and the declared-field loop in `generateReskin` asks it which — then sets AC with `armorAc`,
 * the SRD table in checker.mjs. The first two tests call `typedFactsIn`; the third builds a sheet
 * with `generateReskin` and reads its AC.
 */
import { typedFactsIn, generateReskin } from '../generate.mjs';
import { armorAc } from '../checker.mjs';

const armourIn = (t) => typedFactsIn(t).filter((f) => f.field === 'armour').map((f) => f.value);

describe('B3 — the reader', () => {
  it.each([
    ['Ogre — wearing full plate looted from a knight', 'plate'],
    ['a knight in chain mail', 'chain mail'],
    ['a paladin clad in half plate', 'half plate'],
  ])('%s names %s', (t, key) => {
    expect(armourIn(t)).toEqual([key]);
  });

  it.each([
    'a beetle of plated hide',
    'a bat with leathery wings',
    'it takes the Hide action',
    'a ghoul that collects plate armor from its victims',
    'A hobgoblin warlord in lacquered plate',
  ])('%s names no armour', (t) => {
    expect(armourIn(t)).toEqual([]);
  });

  it('the table gives plate 18 whatever the Dexterity, and leather adds it all', () => {
    expect(armorAc('plate', 3)).toBe(18);
    expect(armorAc('leather', 3)).toBe(14);
    expect(armorAc('half plate', 4)).toBe(17);
  });
});

const keysOf = (p, field) => {
  const i = p.indexOf(`"${field}": {`);
  if (i < 0) return [];
  return [...p.slice(i + field.length + 5, p.indexOf('}', i)).matchAll(/"([^"]+)":\s*"</g)].map((m) => m[1]);
};

describe('B3 — on the sheet', () => {
  jest.setTimeout(60000);
  const build = async (concept) => {
    let cached = null;
    return generateReskin({
      mechanics: [], archetype: 'brute', concept, userConcept: concept, cr: 4,
      path: { path: 'homebrew', print_body: null, relation: null, class: null },
    }, async (p0) => {
      const p = typeof p0 === 'string' ? p0 : JSON.stringify(p0);
      if (/"hold_shape": \{"shape"/.test(p)) {
        return JSON.stringify({ shoots: { yes: false, because: '' }, is_a_swarm: { yes: false, because: '' },
          hold_shape: { shape: 'none', because: '' }, casts: { yes: false, because: '', implied_by_kind: false } });
      }
      if (p.startsWith('You are inventing the SIGNATURE ability')) {
        return JSON.stringify({ action: { idea: 'It swings a looted greatclub.', section: 'action', trigger: 'on_action', effect: 'damage', family: 'brute' } });
      }
      if (p.startsWith("A monster's signature ability has been described in plain words")) {
        return JSON.stringify({ template: null, declined_because: 'no_fit', closest: null, missing: 'a swing' });
      }
      if (p.startsWith('You are writing ONE ability')) {
        return JSON.stringify({ attacks: [], saves: [], traits: [], strikes: [], riders: [], auras: [], reactions: [], crossRef: null, unplaced: [] });
      }
      const rk = keysOf(p, 'renames');
      if (rk.length || !cached) {
        cached = JSON.stringify({ name: 'Plated Brute', type: 'Giant', size: 'Large', alignment: 'Chaotic Evil',
          senses: '', languages: 'Giant', renames: Object.fromEntries(rk.map((k, i) => [k, `Named Row${i}`])),
          damage_types: {}, conditions: {}, melee_rider: 'none', projectile: 'none', wildcard: '' });
      }
      return cached;
    });
  };

  it('"wearing full plate" puts AC 18 on the sheet, and the ledger agrees', async () => {
    const m = await build('a brute, wearing full plate looted from a knight');
    expect(m.ac).toBe(18);
    const entry = (m.generation?.ledger ?? []).find((e) => e.kind === 'fact' && e.field === 'armour');
    expect(entry).toMatchObject({ typed: 'plate', status: 'answered' });
  });

  it('the same words as the HEAD of the concept, as s12 types them, set it too', async () => {
    // s12's only clause is its head — "Ogre — wearing full plate looted from a knight" — so this is
    // the case the round is for, not the comma-split one above
    // the clause was filed descriptive before B3 and is a header now, because it states a fact
    const m = await build('Ogre — wearing full plate looted from a knight');
    const clause = (m.generation?.clauses ?? []).find((c) => /wearing full plate/.test(c.text));
    expect(clause?.kind).toBe('header');
    expect(m.ac).toBe(18);
  });

  it('"in lacquered plate" leaves the AC where the engine put it', async () => {
    const m = await build('a brute, in lacquered plate');
    expect(m.ac).not.toBe(18);
  });
});
